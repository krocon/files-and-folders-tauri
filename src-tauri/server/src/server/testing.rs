//! A server on temp folders – a small Unraid – and requests to its router without a socket.

use super::*;
use crate::config::AllowedHosts;
use axum::body::Body;
use axum::http::{Request, Response, StatusCode};
use http_body_util::BodyExt;
use serde_json::{Value, json};
use std::fs;
use std::net::IpAddr;

pub const PASSWORD: &str = "langes passwort";
pub const PAGE: &str = "page-000000000000-1";

pub struct TestServer {
    pub server: Arc<Server>,
    pub router: Router,
    /// `/data`; the shares are in `<data>/mnt/user`.
    pub data: PathBuf,
    pub web: PathBuf,
    pub config: PathBuf,
    _tmp: tempfile::TempDir,
}

pub fn server_with(change: impl FnOnce(&mut Config)) -> TestServer {
    server_with_index("", change)
}

pub fn server() -> TestServer {
    server_with(|_| {})
}

/// The cache of all servers of this process.
pub fn cache() -> PathBuf {
    static DIR: std::sync::OnceLock<tempfile::TempDir> = std::sync::OnceLock::new();
    let dir = DIR.get_or_init(|| tempfile::tempdir().unwrap());
    dir.path().to_path_buf()
}

/// `index` is the `index.html` that is there before the server starts.
pub fn server_with_index(index: &str, change: impl FnOnce(&mut Config)) -> TestServer {
    let tmp = tempfile::tempdir().unwrap();
    let base = fs::canonicalize(tmp.path()).unwrap();
    let data = base.join("data");
    for dir in ["web", "config/cache"] {
        fs::create_dir_all(base.join(dir)).unwrap();
    }
    for dir in [
        "user/Filme/Serie",
        "user/Musik",
        "user/Backup",
        "user/system/docker",
        "disk1/Filme",
        "disks/usb",
    ] {
        fs::create_dir_all(data.join("mnt").join(dir)).unwrap();
    }
    for (file, text) in [
        ("user/Filme/a.mkv", "film a"),
        ("user/Filme/b.txt", "text b"),
        ("user/Filme/Serie/c.txt", "text c"),
        ("user/Backup/geheim.txt", "geheim"),
        ("user/system/docker/docker.img", "image"),
        ("disk1/Filme/a.mkv", "film a"),
    ] {
        fs::write(data.join("mnt").join(file), text).unwrap();
    }
    let zip = concat!(
        env!("CARGO_MANIFEST_DIR"),
        "/../src/archive/testdata/zip-infozip.zip"
    );
    fs::copy(zip, data.join("mnt/user/Filme/packed.zip")).unwrap();
    fs::copy(zip, data.join("mnt/user/Backup/packed.zip")).unwrap();
    std::os::unix::fs::symlink(
        data.join("mnt/user/Backup"),
        data.join("mnt/user/Filme/link"),
    )
    .unwrap();
    if !index.is_empty() {
        fs::write(base.join("web/index.html"), index).unwrap();
    }
    let mut config = Config {
        bind: IpAddr::from([127, 0, 0, 1]),
        port: 0,
        config_dir: base.join("config"),
        data_dir: data.clone(),
        web_dir: base.join("web"),
        password: PASSWORD.into(),
        allowed_hosts: AllowedHosts::Private(Vec::new()),
        exclude: vec!["/mnt/user/Backup".into()],
        show: Vec::new(),
        show_disks: false,
    };
    change(&mut config);
    let server = Server::new(config).unwrap_or_else(|e| panic!("{e}"));
    TestServer {
        router: router(server.clone()),
        server,
        data,
        web: base.join("web"),
        config: base.join("config"),
        _tmp: tmp,
    }
}

/// A request as our own pages send it; [`TestServer::send`] adds the password.
pub fn post(command: &str, body: &Value) -> Request<Body> {
    Request::post(format!("/api/{command}"))
        .header("host", "tower:8080")
        .header("content-type", "application/json")
        .header(guard::REQUEST_HEADER, "1")
        .header("x-fnf-client", PAGE)
        .header("sec-fetch-site", "same-origin")
        .header("origin", "http://tower:8080")
        .body(Body::from(body.to_string()))
        .unwrap()
}

pub fn get(path: &str) -> Request<Body> {
    Request::get(path)
        .header("host", "tower:8080")
        .body(Body::empty())
        .unwrap()
}

pub fn events(page: &str, after: u64) -> Request<Body> {
    let mut r = get(&format!("/api/events?client={page}&after={after}"));
    r.headers_mut()
        .insert(guard::REQUEST_HEADER, HeaderValue::from_static("1"));
    r
}

pub fn login(password: &str) -> HeaderValue {
    use base64::Engine;
    let value = base64::engine::general_purpose::STANDARD.encode(format!("me:{password}"));
    HeaderValue::from_str(&format!("Basic {value}")).unwrap()
}

impl TestServer {
    /// `mnt/user/…` as the app names it.
    pub fn at(&self, path: &str) -> String {
        self.data.join(path).to_string_lossy().into_owned()
    }

    /// From `peer`, exactly as it is.
    pub async fn send_from(&self, peer: [u8; 4], mut req: Request<Body>) -> Response<Body> {
        req.extensions_mut().insert(Peer(IpAddr::from(peer)));
        self.router.clone().oneshot(req).await.unwrap()
    }

    pub async fn send(&self, mut req: Request<Body>) -> Response<Body> {
        req.headers_mut()
            .entry("authorization")
            .or_insert(login(PASSWORD));
        self.send_from([10, 0, 0, 5], req).await
    }

    pub async fn fetch(&self, req: Request<Body>) -> (StatusCode, Vec<u8>) {
        let response = self.send(req).await;
        let status = response.status();
        let body = response.into_body().collect().await.unwrap().to_bytes();
        (status, body.to_vec())
    }

    pub async fn call(&self, command: &str, args: Value) -> (StatusCode, Value) {
        let (status, body) = self.fetch(post(command, &args)).await;
        let json = serde_json::from_slice(&body)
            .unwrap_or_else(|_| panic!("{command}: {}", String::from_utf8_lossy(&body)));
        (status, json)
    }

    pub async fn ok(&self, command: &str, args: Value) -> Value {
        let (status, json) = self.call(command, args).await;
        assert_eq!(status, StatusCode::OK, "{command}: {json}");
        json
    }

    /// The `code` of a command that must fail.
    pub async fn code(&self, command: &str, args: Value) -> String {
        let (status, json) = self.call(command, args).await;
        assert_ne!(status, StatusCode::OK, "{command}: {json}");
        json["code"].as_str().unwrap_or_default().to_owned()
    }

    /// Runs a job to its end.
    pub async fn job(&self, spec: Value) -> Value {
        let id = self.ok("start_job", json!({ "spec": spec })).await;
        let server = self.server.clone();
        tokio::task::spawn_blocking(move || {
            assert!(server.jobs.wait_idle(Duration::from_secs(20)));
        })
        .await
        .unwrap();
        let jobs = self.ok("list_jobs", json!({})).await;
        let done = jobs.as_array().unwrap().iter().find(|j| j["id"] == id);
        done.unwrap().clone()
    }
}

/// The next piece of a stream; `None` when it ended.
pub async fn next(body: &mut Body) -> Option<String> {
    let frame = tokio::time::timeout(Duration::from_secs(10), body.frame())
        .await
        .expect("nothing came");
    let bytes = frame?.unwrap().into_data().unwrap();
    Some(String::from_utf8(bytes.to_vec()).unwrap())
}

/// Reads until `what` turns up; returns all of it.
pub async fn until(body: &mut Body, what: &str) -> String {
    let mut all = String::new();
    while !all.contains(what) {
        all += &next(body).await.unwrap_or_else(|| panic!("ended: {all}"));
    }
    all
}
