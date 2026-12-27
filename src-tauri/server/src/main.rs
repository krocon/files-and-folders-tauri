//! Files and Folders without a window (design 089): the file manager as an HTTP server for a NAS
//! – one container, one process. The same Rust core as the desktop app (`fnf_lib`, built without
//! its `desktop` feature: no Tauri, no WebKit) behind HTTP instead of Tauri's IPC, the same
//! Angular frontend in a browser.
//!
//! - [`config`]  the settings from the environment (`FNF_*`), checked strictly
//! - [`own`]     finds the server's own folder in the shares, to lock it
//! - [`server`]  state, routes, the accept loop with limits and a clean stop
//! - [`guard`]   who may talk to the server: host names, password, same origin; answer headers
//! - [`api`]     `POST /api/<command>` – the commands of the app from a positive list
//! - [`clients`], [`events`]  the open pages and their event streams
//! - [`files`]   images and downloads – by token, never by path
//! - [`store`]   the user's settings files
//! - [`web`]     the built frontend
//!
//! Which folders exist for the app is decided in `fnf_lib::access`. The server runs with the
//! file rights of root: behind these checks there is no second fence.

mod api;
mod clients;
mod config;
mod events;
mod files;
mod guard;
mod own;
mod server;
mod store;
mod web;

use config::{AllowedHosts, Config};
use std::io::{Read, Write};
use std::net::{IpAddr, SocketAddr, TcpStream};
use std::path::Path;
use std::process::ExitCode;
use std::time::Duration;

const HELP: &str = "\
Files and Folders server – the file manager for a NAS (Docker, Unraid)

Usage: files-and-folders-server [--healthcheck | --version | --help]

Settings come from the environment:
  FNF_PASSWORD       the password (HTTP Basic, any user name) – required
  FNF_CONFIG_DIR     folder for the settings and the cache (required)
  FNF_DATA_DIR       folder that holds the server's /mnt (required, in the image /data)
  FNF_WEB_DIR        folder of the built frontend (default: web, next to the program)
  FNF_BIND           address to listen on (default: 127.0.0.1)
  FNF_PORT           port to listen on (default: 8080)
  FNF_EXCLUDE        further locked folders: /mnt/user/Backup, /mnt/user/Private
  FNF_SHOW           unlock a folder that is locked by default: /mnt/user/system
  FNF_SHOW_DISKS     yes = show single disks and pools (default: no)
  FNF_ALLOWED_HOSTS  further host names to answer to (a reverse proxy's domain), * = any
";

fn main() -> ExitCode {
    let args: Vec<String> = std::env::args().skip(1).collect();
    match args.first().map(String::as_str) {
        None => run(),
        Some("--healthcheck") => healthcheck(),
        Some("--version" | "-V") => {
            println!("{} server {}", server::NAME, server::VERSION);
            ExitCode::SUCCESS
        }
        Some("--help" | "-h") => {
            print!("{HELP}");
            ExitCode::SUCCESS
        }
        Some(other) => {
            eprintln!("unknown argument {other:?}\n\n{HELP}");
            ExitCode::from(2)
        }
    }
}

fn env(name: &str) -> Option<String> {
    std::env::var(name).ok()
}

/// The folder exists and can be written to – found out now, not when the first setting is saved.
fn writable(dir: &Path) -> std::io::Result<()> {
    std::fs::create_dir_all(dir)?;
    let probe = dir.join(format!(".write-test-{}", std::process::id()));
    std::fs::write(&probe, b"")?;
    std::fs::remove_file(&probe)
}

fn cannot_start(why: impl std::fmt::Display) -> ExitCode {
    eprintln!("Files and Folders cannot start: {why}");
    ExitCode::from(2)
}

fn run() -> ExitCode {
    let exe_dir = std::env::current_exe()
        .ok()
        .and_then(|p| p.parent().map(Path::to_path_buf));
    let config = match Config::from_env(&env, exe_dir.as_deref()) {
        Ok(c) => c,
        Err(e) => return cannot_start(e),
    };
    for dir in [config.config_dir.clone(), config.cache_dir()] {
        if let Err(e) = writable(&dir) {
            return cannot_start(format!(
                "the folder {} cannot be written ({e}) – check the mapping and its owner (PUID/PGID)",
                dir.display()
            ));
        }
    }
    if !config.web_dir.join("index.html").is_file() {
        return cannot_start(format!(
            "no frontend in {} (FNF_WEB_DIR)",
            config.web_dir.display()
        ));
    }
    let runtime = match tokio::runtime::Builder::new_multi_thread()
        .enable_all()
        .build()
    {
        Ok(r) => r,
        Err(e) => return cannot_start(e),
    };
    let code = runtime.block_on(async move {
        let addr = SocketAddr::new(config.bind, config.port);
        let listener = match tokio::net::TcpListener::bind(addr).await {
            Ok(l) => l,
            Err(e) => return cannot_start(format!("cannot listen on {addr} ({e})")),
        };
        let server = match server::Server::new(config) {
            Ok(s) => s,
            Err(e) => return cannot_start(e),
        };
        announce(&server, addr);
        server::serve(listener, server, stop_signal()).await;
        println!("stopped");
        ExitCode::SUCCESS
    });
    // threads still at work (a listing, a thumbnail) are not waited for
    runtime.shutdown_background();
    code
}

fn announce(s: &server::Server, addr: SocketAddr) {
    let c = &s.config;
    println!("{} server {}", server::NAME, server::VERSION);
    println!("  listening on http://{addr}");
    println!("  config:   {}", c.config_dir.display());
    println!("  shares:   {}", s.home.display());
    println!(
        "  locked:   {} folder(s) from FNF_EXCLUDE, single disks {}",
        c.exclude.len(),
        if c.show_disks { "shown" } else { "hidden" }
    );
    match &c.allowed_hosts {
        AllowedHosts::Any => println!("  hosts:    any (FNF_ALLOWED_HOSTS=*)"),
        AllowedHosts::Private(extra) if extra.is_empty() => {
            println!("  hosts:    addresses and local names");
        }
        AllowedHosts::Private(extra) => {
            println!("  hosts:    addresses, local names, {}", extra.join(", "));
        }
    }
    if !s.home.is_dir() {
        println!("  warning:  there are no user shares yet – is the array started?");
    }
    if s.own_folders == 0 {
        println!(
            "  note:     the config folder was not found in the shares, nothing to lock there"
        );
    }
    for entry in &s.missing_excludes {
        println!(
            "  warning:  FNF_EXCLUDE: entry {} does not exist – a typo?",
            entry + 1
        );
    }
    if c.password.chars().count() < config::SHORT_PASSWORD {
        println!(
            "  warning:  the password is short – it is the only protection of all shares ({} characters or more)",
            config::SHORT_PASSWORD
        );
    }
}
/// Resolves on SIGTERM (`docker stop`) or Ctrl+C.
async fn stop_signal() {
    #[cfg(unix)]
    {
        use tokio::signal::unix::{SignalKind, signal};
        match signal(SignalKind::terminate()) {
            Ok(mut term) => {
                tokio::select! {
                    _ = term.recv() => {}
                    _ = tokio::signal::ctrl_c() => {}
                }
            }
            Err(_) => {
                let _ = tokio::signal::ctrl_c().await;
            }
        }
    }
    #[cfg(not(unix))]
    {
        let _ = tokio::signal::ctrl_c().await;
    }
}

/// `--healthcheck` (the container's `HEALTHCHECK`): asks the running server for
/// `/api/health` – the image needs no curl for it.
fn healthcheck() -> ExitCode {
    let port = env("FNF_PORT")
        .and_then(|p| p.trim().parse::<u16>().ok())
        .unwrap_or(config::DEFAULT_PORT);
    // a server that listens on every address is asked on loopback
    let ip = env("FNF_BIND")
        .and_then(|b| b.trim().parse::<IpAddr>().ok())
        .map(|ip| match ip {
            IpAddr::V4(v4) if v4.is_unspecified() => IpAddr::from([127, 0, 0, 1]),
            IpAddr::V6(v6) if v6.is_unspecified() => IpAddr::from([0, 0, 0, 0, 0, 0, 0, 1]),
            ip => ip,
        })
        .unwrap_or_else(|| IpAddr::from([127, 0, 0, 1]));
    let timeout = Duration::from_secs(3);
    let answer = (|| -> std::io::Result<String> {
        let mut stream = TcpStream::connect_timeout(&SocketAddr::new(ip, port), timeout)?;
        stream.set_read_timeout(Some(timeout))?;
        stream.set_write_timeout(Some(timeout))?;
        stream.write_all(
            b"GET /api/health HTTP/1.1\r\nHost: localhost\r\nConnection: close\r\n\r\n",
        )?;
        let mut head = [0u8; 64];
        let n = stream.read(&mut head)?;
        Ok(String::from_utf8_lossy(&head[..n]).into_owned())
    })();
    match answer {
        Ok(a) if a.starts_with("HTTP/1.1 200") => ExitCode::SUCCESS,
        Ok(a) => {
            eprintln!("unhealthy: {}", a.lines().next().unwrap_or_default());
            ExitCode::FAILURE
        }
        Err(e) => {
            eprintln!("unhealthy: {e}");
            ExitCode::FAILURE
        }
    }
}
