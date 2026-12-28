//! Who may talk to the server (design 089 E7). Whoever gets through can delete every share, so
//! these checks run before every handler:
//!
//! 1. **Host**: only an address, `localhost`, a name without a dot, a private suffix or a name
//!    from `FNF_ALLOWED_HOSTS`. A web page somewhere else cannot point its own domain at the
//!    server and act as "same origin" (DNS rebinding).
//! 2. **Password** (always): HTTP Basic, compared in constant time. From the fifth wrong one in
//!    a row the address has to wait ([`Throttle`]) – longer every time, at most a minute.
//! 3. **Same origin**: commands, events, images and downloads only for our own pages – a foreign
//!    page can neither send commands nor embed an image. Opening the app itself from anywhere
//!    (a bookmark, Unraid's WebUI button) is fine.
//!
//! The checks are pure functions over the headers; [`guard`] is the layer around the router.

use crate::config::{AllowedHosts, valid_host_name};
use crate::server::Server;
use axum::extract::{Request, State};
use axum::http::{HeaderMap, HeaderValue, Method, StatusCode, header};
use axum::middleware::Next;
use axum::response::{IntoResponse, Response};
use base64::Engine;
use std::collections::HashMap;
use std::net::{IpAddr, Ipv4Addr, Ipv6Addr};
use std::sync::{Arc, Mutex};
use std::time::{Duration, Instant};

/// Every command carries it: a foreign page cannot add a header without asking first (CORS
/// preflight), and we never answer that question.
pub const REQUEST_HEADER: &str = "x-fnf-request";
/// Wrong passwords in a row that cost nothing.
const FREE_ATTEMPTS: u32 = 4;
const LONGEST_WAIT: Duration = Duration::from_secs(60);
/// Addresses remembered with wrong passwords.
const MAX_ADDRESSES: usize = 1024;

/// The address a connection came from (put into every request by the accept loop).
#[derive(Debug, Clone, Copy)]
pub struct Peer(pub IpAddr);

struct Failures {
    count: u32,
    until: Instant,
}

/// Slows down guessing: per address, whatever password is tried while it waits – the right one
/// as well, or the answer would tell. Behind a reverse proxy everybody is one address.
#[derive(Default)]
pub struct Throttle {
    failed: Mutex<HashMap<IpAddr, Failures>>,
}

/// One household has a whole /64: it counts as one address.
fn address(ip: IpAddr) -> IpAddr {
    match ip.to_canonical() {
        IpAddr::V6(v6) => {
            let s = v6.segments();
            IpAddr::from([s[0], s[1], s[2], s[3], 0, 0, 0, 0])
        }
        v4 => v4,
    }
}

impl Throttle {
    fn lock(&self) -> std::sync::MutexGuard<'_, HashMap<IpAddr, Failures>> {
        self.failed.lock().unwrap_or_else(|e| e.into_inner())
    }

    /// How long `ip` still has to wait.
    pub fn wait(&self, ip: IpAddr, now: Instant) -> Option<Duration> {
        let left = self
            .lock()
            .get(&address(ip))?
            .until
            .checked_duration_since(now)?;
        (!left.is_zero()).then_some(left)
    }

    pub fn wrong(&self, ip: IpAddr, now: Instant) {
        let mut failed = self.lock();
        let ip = address(ip);
        if failed.len() >= MAX_ADDRESSES && !failed.contains_key(&ip) {
            // those that wait are kept as long as there are others
            failed.retain(|_, f| f.until > now);
            if failed.len() >= MAX_ADDRESSES {
                failed.clear();
            }
        }
        let f = failed.entry(ip).or_insert(Failures {
            count: 0,
            until: now,
        });
        f.count = f.count.saturating_add(1);
        if f.count > FREE_ATTEMPTS {
            let wait = Duration::from_secs(1 << (f.count - FREE_ATTEMPTS).min(6));
            f.until = now + wait.min(LONGEST_WAIT);
        }
    }

    pub fn right(&self, ip: IpAddr) {
        self.lock().remove(&address(ip));
    }
}
/// Suffixes that never resolve outside the local network.
const PRIVATE_SUFFIXES: [&str; 6] = [
    ".local",
    ".localhost",
    ".lan",
    ".home",
    ".home.arpa",
    ".internal",
];

/// The name part of a `Host` header (`name`, `name:port`, `[v6]`, `[v6]:port`), lower case.
/// `None`: not a host at all.
pub fn host_name(host: &str) -> Option<String> {
    let host = host.trim();
    if let Some(rest) = host.strip_prefix('[') {
        let (addr, port) = rest.split_once(']')?;
        if !(port.is_empty() || port.strip_prefix(':').is_some_and(is_port)) {
            return None;
        }
        return addr.parse::<Ipv6Addr>().ok().map(|a| format!("[{a}]"));
    }
    let name = match host.rsplit_once(':') {
        Some((name, port)) if is_port(port) => name,
        Some(_) => return None,
        None => host,
    };
    let name = name.trim_end_matches('.').to_ascii_lowercase();
    valid_host_name(&name).then_some(name)
}

fn is_port(port: &str) -> bool {
    !port.is_empty() && port.len() <= 5 && port.bytes().all(|b| b.is_ascii_digit())
}

/// Whether the server answers to this `Host` header.
pub fn host_allowed(host: &str, allowed: &AllowedHosts) -> bool {
    let Some(name) = host_name(host) else {
        return false;
    };
    match allowed {
        AllowedHosts::Any => true,
        AllowedHosts::Private(extra) => {
            name.starts_with('[')
                || name.parse::<Ipv4Addr>().is_ok()
                || name == "localhost"
                // a name without a dot is resolved by the local network (`tower`); all-digit
                // names are left to the address check above
                || (!name.contains('.') && !name.bytes().all(|b| b.is_ascii_digit()))
                || PRIVATE_SUFFIXES.iter().any(|s| name.ends_with(s))
                || extra.contains(&name)
        }
    }
}

/// What a request asks for.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Kind {
    /// `POST /api/<command>`.
    Command,
    /// `GET /api/events`.
    Events,
    /// `/preview`, `/thumb`, `/download`.
    Resource,
    /// The frontend and `/api/health`.
    Page,
}

pub fn kind_of(method: &Method, path: &str) -> Kind {
    if path == "/api/health" && method != Method::POST {
        Kind::Page
    } else if path == "/api/events" && method == Method::GET {
        Kind::Events
    } else if path.starts_with("/api/") || path == "/api" {
        Kind::Command
    } else if ["/preview/", "/thumb/", "/download/"]
        .iter()
        .any(|p| path.starts_with(p))
    {
        Kind::Resource
    } else {
        Kind::Page
    }
}

fn header<'a>(headers: &'a HeaderMap, name: &str) -> Option<&'a str> {
    headers.get(name).and_then(|v| v.to_str().ok())
}

/// The request comes from our own pages (or from no browser at all).
///
/// - `Sec-Fetch-Site`: `same-origin` for commands; resources also with `none` (the address
///   typed, a bookmark). Browsers send it only to trustworthy origins – HTTPS and `localhost`.
///   Over plain HTTP in the home network (`http://tower:8080`) it is missing, and missing
///   counts as "no browser" (review 016 #5). There commands are still safe (the next two
///   points), and images and downloads cannot be read by another site because every
///   answer carries `Cross-Origin-Resource-Policy: same-origin` ([`security_headers`]) – the
///   browser drops the embedded answer, the server has sent it nevertheless.
/// - `Origin`, when sent, names this host.
/// - a command carries [`REQUEST_HEADER`] and JSON – both need a preflight from elsewhere.
pub fn same_origin(kind: Kind, headers: &HeaderMap, host: &str) -> bool {
    if kind == Kind::Page {
        return true;
    }
    if let Some(site) = header(headers, "sec-fetch-site") {
        let ok = site == "same-origin" || (kind == Kind::Resource && site == "none");
        if !ok {
            return false;
        }
    }
    if let Some(origin) = header(headers, "origin") {
        let Some((_, authority)) = origin.split_once("://") else {
            return false;
        };
        if !authority.eq_ignore_ascii_case(host.trim()) {
            return false;
        }
    }
    if kind == Kind::Events {
        return header(headers, REQUEST_HEADER) == Some("1");
    }
    if kind == Kind::Command {
        let json = header(headers, "content-type").is_some_and(|c| {
            c.split(';')
                .next()
                .is_some_and(|m| m.trim().eq_ignore_ascii_case("application/json"))
        });
        return json && header(headers, REQUEST_HEADER) == Some("1");
    }
    true
}

/// The outcome of the password check.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Login {
    Ok,
    /// No (usable) `Authorization` header: the browser asks.
    Missing,
    Wrong,
}

/// Compares in time that depends on the lengths only.
fn constant_time_eq(a: &[u8], b: &[u8]) -> bool {
    let mut diff = a.len() ^ b.len();
    for i in 0..a.len().max(b.len()) {
        let (x, y) = (
            a.get(i).copied().unwrap_or(0),
            b.get(i).copied().unwrap_or(0),
        );
        diff |= usize::from(std::hint::black_box(x ^ y));
    }
    diff == 0
}

/// `Authorization: Basic base64(user:password)` – any user name, the password must match.
pub fn check_password(headers: &HeaderMap, password: &str) -> Login {
    let Some(value) = header(headers, "authorization") else {
        return Login::Missing;
    };
    let Some(encoded) = value
        .split_once(' ')
        .filter(|(scheme, _)| scheme.eq_ignore_ascii_case("basic"))
        .map(|(_, rest)| rest.trim())
    else {
        return Login::Missing;
    };
    let Ok(decoded) = base64::engine::general_purpose::STANDARD.decode(encoded) else {
        return Login::Wrong;
    };
    // the password is what follows the first colon (RFC 7617)
    let given = match decoded.iter().position(|b| *b == b':') {
        Some(i) => &decoded[i + 1..],
        None => return Login::Wrong,
    };
    if constant_time_eq(given, password.as_bytes()) {
        Login::Ok
    } else {
        Login::Wrong
    }
}

fn refuse(status: StatusCode, text: String) -> Response {
    (
        status,
        [(header::CONTENT_TYPE, "text/plain; charset=utf-8")],
        text,
    )
        .into_response()
}

/// The layer around every route.
pub async fn guard(State(server): State<Arc<Server>>, req: Request, next: Next) -> Response {
    let host = header(req.headers(), "host").unwrap_or_default().to_owned();
    if !host_allowed(&host, &server.config.allowed_hosts) {
        let name = host_name(&host).unwrap_or_default();
        server.note_refused_host(&name);
        return refuse(
            StatusCode::FORBIDDEN,
            format!(
                "Files and Folders does not answer to the host name \"{name}\".\n\
                 Open it by its address, or allow the name on the server: FNF_ALLOWED_HOSTS={name}\n"
            ),
        );
    }
    let path = req.uri().path();
    // the health check of the container has no password
    if path != "/api/health" {
        // the accept loop names every peer; without one nobody is let in
        let Some(Peer(ip)) = req.extensions().get::<Peer>().copied() else {
            return StatusCode::INTERNAL_SERVER_ERROR.into_response();
        };
        let now = Instant::now();
        if let Some(wait) = server.throttle.wait(ip, now) {
            let seconds = wait.as_secs() + 1;
            let mut response = refuse(
                StatusCode::TOO_MANY_REQUESTS,
                format!("Too many wrong passwords. Try again in {seconds} s.\n"),
            );
            response
                .headers_mut()
                .insert(header::RETRY_AFTER, HeaderValue::from(seconds));
            return response;
        }
        match check_password(req.headers(), &server.config.password) {
            Login::Ok => server.throttle.right(ip),
            login => {
                if login == Login::Wrong {
                    server.throttle.wrong(ip, now);
                }
                let mut response =
                    refuse(StatusCode::UNAUTHORIZED, "A password is needed.\n".into());
                response.headers_mut().insert(
                    header::WWW_AUTHENTICATE,
                    HeaderValue::from_static(
                        "Basic realm=\"Files and Folders\", charset=\"UTF-8\"",
                    ),
                );
                return response;
            }
        }
    }
    if !same_origin(kind_of(req.method(), path), req.headers(), &host) {
        return refuse(
            StatusCode::FORBIDDEN,
            "This request does not come from Files and Folders's own pages.\n".into(),
        );
    }
    next.run(req).await
}

/// The content security policy: strict as in the desktop app (`'unsafe-inline'` for styles
/// because of Angular's runtime styles; `'wasm-unsafe-eval'` lets WebAssembly from our own files
/// run – the editor, design 090 –, not `eval`). `script_hashes`: the inline scripts of `index.html`
/// (`web::inline_script_hashes`) – they run, nothing else that is not a file of ours.
pub fn csp(script_hashes: &[String]) -> String {
    let hashes: String = script_hashes
        .iter()
        .map(|h| format!(" 'sha256-{h}'"))
        .collect();
    format!(
        "default-src 'self'; script-src 'self' 'wasm-unsafe-eval'{hashes}; style-src 'self' 'unsafe-inline'; \
         img-src 'self' data:; font-src 'self' data:; connect-src 'self'; \
         frame-ancestors 'none'; base-uri 'self'; form-action 'self'"
    )
}

/// Headers of every answer: nothing from elsewhere runs in our pages, nothing of ours shows up
/// in someone else's.
pub async fn security_headers(
    State(server): State<Arc<Server>>,
    req: Request,
    next: Next,
) -> Response {
    let mut response = next.run(req).await;
    let headers = response.headers_mut();
    // an SVG image brings a stricter one
    headers
        .entry("content-security-policy")
        .or_insert_with(|| server.csp.clone());
    for (name, value) in [
        ("x-content-type-options", "nosniff"),
        ("referrer-policy", "no-referrer"),
        ("cross-origin-resource-policy", "same-origin"),
        ("x-frame-options", "DENY"),
    ] {
        headers.insert(name, HeaderValue::from_static(value));
    }
    response
}

#[cfg(test)]
mod tests {
    use super::*;

    fn headers(list: &[(&'static str, &str)]) -> HeaderMap {
        let mut h = HeaderMap::new();
        for (k, v) in list {
            h.insert(*k, HeaderValue::from_str(v).unwrap());
        }
        h
    }

    /// The editor (design 090) is WebAssembly in a worker of our own files – in the desktop app
    /// and in the browser. That is all: no `eval`, nothing from elsewhere.
    #[test]
    fn webassembly_from_our_own_files_may_run_and_nothing_else() {
        let desktop: serde_json::Value =
            serde_json::from_str(include_str!("../../tauri.conf.json")).unwrap();
        let desktop = desktop["app"]["security"]["csp"].as_str().unwrap();
        let web = csp(&["abc".into()]);
        for policy in [desktop, web.as_str()] {
            let part = |name: &str| {
                policy
                    .split(';')
                    .map(str::trim)
                    .find(|p| p.starts_with(name))
                    .unwrap_or_default()
                    .to_owned()
            };
            let script = part("script-src ");
            assert!(
                script.starts_with("script-src 'self' 'wasm-unsafe-eval'"),
                "{script}"
            );
            assert!(!script.contains("'unsafe-eval'"), "{script}");
            assert!(!script.contains("blob:"), "{script}");
            assert!(part("connect-src ").contains("'self'"), "{policy}");
        }
        assert!(web.contains(" 'sha256-abc'"));
    }

    #[test]
    fn the_policy_names_the_inline_scripts() {
        assert!(csp(&[]).contains("script-src 'self' 'wasm-unsafe-eval'; style-src"));
        let with = csp(&["AAA=".into(), "BBB=".into()]);
        assert!(
            with.contains(
                "script-src 'self' 'wasm-unsafe-eval' 'sha256-AAA=' 'sha256-BBB='; style-src"
            ),
            "{with}"
        );
        assert!(!with.contains("'unsafe-eval'") && with.contains("frame-ancestors 'none'"));
        assert!(HeaderValue::from_str(&with).is_ok());
    }

    #[test]
    fn host_names_are_parsed() {
        assert_eq!(host_name("Tower:8080").as_deref(), Some("tower"));
        assert_eq!(
            host_name("192.168.1.10:8080").as_deref(),
            Some("192.168.1.10")
        );
        assert_eq!(host_name("tower.local.").as_deref(), Some("tower.local"));
        assert_eq!(host_name("[::1]:8080").as_deref(), Some("[::1]"));
        assert_eq!(host_name("[fe80::1]").as_deref(), Some("[fe80::1]"));
        for bad in [
            "",
            "a b",
            "tower:port",
            "tower:",
            "[::1",
            "[nope]:80",
            "a/b",
            "tower:123456",
            "ex\u{e4}mple",
        ] {
            assert_eq!(host_name(bad), None, "{bad:?}");
        }
    }

    #[test]
    fn private_hosts_are_allowed_others_need_the_list() {
        let private = AllowedHosts::Private(vec!["files.example.com".into()]);
        for ok in [
            "192.168.1.10:8080",
            "127.0.0.1",
            "[::1]:8080",
            "localhost:8080",
            "tower",
            "TOWER:8080",
            "tower.local",
            "nas.lan:8080",
            "nas.home.arpa",
            "nas.internal",
            "files.example.com",
            "Files.Example.COM:443",
        ] {
            assert!(host_allowed(ok, &private), "{ok}");
        }
        for bad in [
            "evil.example.com",
            "attacker.com:8080",
            "tower.fritz.box",
            "notfiles.example.com",
            "files.example.com.evil.net",
            "",
            "8080",
            "evil.com:8080@tower",
        ] {
            assert!(!host_allowed(bad, &private), "{bad}");
        }
        assert!(host_allowed("anything.example", &AllowedHosts::Any));
        assert!(!host_allowed("not a host", &AllowedHosts::Any));
    }

    #[test]
    fn kinds() {
        assert_eq!(kind_of(&Method::POST, "/api/list_directory"), Kind::Command);
        assert_eq!(kind_of(&Method::GET, "/api/list_directory"), Kind::Command);
        assert_eq!(kind_of(&Method::GET, "/api/health"), Kind::Page);
        assert_eq!(kind_of(&Method::POST, "/api/health"), Kind::Command);
        assert_eq!(kind_of(&Method::GET, "/api/events"), Kind::Events);
        assert_eq!(kind_of(&Method::POST, "/api/events"), Kind::Command);
        assert_eq!(kind_of(&Method::GET, "/preview/t"), Kind::Resource);
        assert_eq!(kind_of(&Method::GET, "/thumb/t.0.0"), Kind::Resource);
        assert_eq!(kind_of(&Method::GET, "/download/c.b"), Kind::Resource);
        assert_eq!(kind_of(&Method::GET, "/"), Kind::Page);
        assert_eq!(kind_of(&Method::GET, "/main-ABCDEFGH.js"), Kind::Page);
        assert_eq!(kind_of(&Method::GET, "/thumbs.html"), Kind::Page);
    }

    #[test]
    fn commands_only_from_our_own_pages() {
        let host = "tower:8080";
        let ours = [
            ("content-type", "application/json"),
            (REQUEST_HEADER, "1"),
            ("sec-fetch-site", "same-origin"),
            ("origin", "http://tower:8080"),
        ];
        assert!(same_origin(Kind::Command, &headers(&ours), host));
        // no browser (curl): the headers are enough
        assert!(same_origin(Kind::Command, &headers(&ours[..2]), host));
        assert!(same_origin(
            Kind::Command,
            &headers(&[
                ("content-type", "application/json; charset=utf-8"),
                (REQUEST_HEADER, "1")
            ]),
            host
        ));
        // behind a TLS proxy the scheme differs, the name is the same
        assert!(same_origin(
            Kind::Command,
            &headers(&[ours[0], ours[1], ("origin", "https://TOWER:8080")]),
            host
        ));
        let refused: [&[(&'static str, &str)]; 8] = [
            // another page of the same NAS (another port) is another origin
            &[ours[0], ours[1], ("sec-fetch-site", "same-site")],
            &[ours[0], ours[1], ("sec-fetch-site", "cross-site")],
            &[ours[0], ours[1], ("sec-fetch-site", "none")],
            &[ours[0], ours[1], ("origin", "http://evil.example")],
            &[ours[0], ours[1], ("origin", "http://tower")],
            &[ours[0], ours[1], ("origin", "null")],
            // what a form or a plain fetch from elsewhere can send without a preflight
            &[("content-type", "text/plain"), (REQUEST_HEADER, "1")],
            &[("content-type", "application/json")],
        ];
        for h in refused {
            assert!(!same_origin(Kind::Command, &headers(h), host), "{h:?}");
        }
    }

    #[test]
    fn images_only_for_our_own_pages() {
        let host = "tower:8080";
        assert!(same_origin(Kind::Resource, &headers(&[]), host));
        assert!(same_origin(
            Kind::Resource,
            &headers(&[("sec-fetch-site", "same-origin")]),
            host
        ));
        assert!(same_origin(
            Kind::Resource,
            &headers(&[("sec-fetch-site", "none")]),
            host
        ));
        assert!(!same_origin(
            Kind::Resource,
            &headers(&[("sec-fetch-site", "cross-site")]),
            host
        ));
        assert!(!same_origin(
            Kind::Resource,
            &headers(&[("sec-fetch-site", "same-site")]),
            host
        ));
        // the app itself opens from anywhere
        assert!(same_origin(
            Kind::Page,
            &headers(&[("sec-fetch-site", "cross-site")]),
            host
        ));
    }

    #[test]
    fn events_only_with_our_header() {
        let ours = headers(&[(REQUEST_HEADER, "1"), ("sec-fetch-site", "same-origin")]);
        assert!(same_origin(Kind::Events, &ours, "tower"));
        for h in [
            headers(&[]),
            headers(&[("sec-fetch-site", "same-origin")]),
            headers(&[(REQUEST_HEADER, "1"), ("sec-fetch-site", "cross-site")]),
            headers(&[(REQUEST_HEADER, "1"), ("origin", "http://evil.example")]),
        ] {
            assert!(!same_origin(Kind::Events, &h, "tower"), "{h:?}");
        }
    }

    #[test]
    fn guessing_gets_slower() {
        let t = Throttle::default();
        let (a, b) = (IpAddr::from([10, 0, 0, 5]), IpAddr::from([10, 0, 0, 6]));
        let mut now = Instant::now();
        let mut waits = Vec::new();
        for _ in 0..12 {
            t.wrong(a, now);
            let wait = t.wait(a, now).unwrap_or_default();
            waits.push(wait.as_secs());
            now += wait;
            assert_eq!(t.wait(a, now), None, "it ends");
        }
        assert_eq!(waits, [0, 0, 0, 0, 2, 4, 8, 16, 32, 60, 60, 60]);
        t.wrong(a, now);
        assert!(t.wait(a, now).is_some() && t.wait(b, now).is_none());
        t.right(a);
        t.wrong(a, now);
        assert_eq!(t.wait(a, now), None, "the right password starts over");
        // one household, one address
        let v6 = |h: u16| IpAddr::from([0x2001, 0xdb8, 1, 2, h, 0, 0, 9]);
        (0..5).for_each(|h| t.wrong(v6(h), now));
        assert!(t.wait(v6(77), now).is_some());
        // many addresses do not fill the memory
        (0..5000u32).for_each(|i| t.wrong(Ipv4Addr::from(i).into(), now));
        assert!(t.lock().len() <= MAX_ADDRESSES);
    }

    #[test]
    fn password() {
        let basic = |text: &str| {
            let b = base64::engine::general_purpose::STANDARD.encode(text);
            headers(&[("authorization", &format!("Basic {b}"))])
        };
        assert_eq!(check_password(&headers(&[]), "s3cret"), Login::Missing);
        assert_eq!(
            check_password(&headers(&[("authorization", "Bearer x")]), "s3cret"),
            Login::Missing
        );
        assert_eq!(check_password(&basic("marc:s3cret"), "s3cret"), Login::Ok);
        assert_eq!(
            check_password(&basic(":s3cret"), "s3cret"),
            Login::Ok,
            "any user name"
        );
        assert_eq!(
            check_password(&basic("marc:a:b"), "a:b"),
            Login::Ok,
            "colons in the password"
        );
        assert_eq!(
            check_password(&basic("marc:Pässwört 🦸"), "Pässwört 🦸"),
            Login::Ok
        );
        for wrong in [
            "marc:s3cre",
            "marc:s3cret ",
            "marc:",
            "s3cret",
            "marc:S3CRET",
        ] {
            assert_eq!(
                check_password(&basic(wrong), "s3cret"),
                Login::Wrong,
                "{wrong}"
            );
        }
        assert_eq!(
            check_password(&headers(&[("authorization", "Basic !!!")]), "s3cret"),
            Login::Wrong
        );
        assert_eq!(
            check_password(
                &headers(&[("authorization", "basic bWFyYzpzM2NyZXQ=")]),
                "s3cret"
            ),
            Login::Ok,
            "the scheme without case"
        );
        assert!(constant_time_eq(b"", b""));
        assert!(!constant_time_eq(b"a", b""));
        assert!(!constant_time_eq(b"ab", b"ac"));
    }
}
