//! The server: its state, the routes and the loop that accepts connections.

use crate::clients::{Client, Clients};
use crate::config::Config;
use crate::files::Downloads;
use crate::guard::{Peer, Throttle};
use crate::store::Store;
use crate::{api, events, files, guard, own, web};
use axum::Router;
use axum::extract::DefaultBodyLimit;
use axum::http::HeaderValue;
use axum::routing::{get, post};
use fnf_lib::access::{self, Follow, Policy};
use fnf_lib::error::FsError;
use fnf_lib::jobs::{JobEvent, JobManager};
use fnf_lib::preview::ServeSlots;
use fnf_lib::watch::{WatchEvent, WatchHub, WatchMode, WatchStatus};
use hyper_util::rt::{TokioIo, TokioTimer};
use std::collections::HashSet;
use std::future::Future;
use std::path::{Path, PathBuf};
use std::pin::pin;
use std::sync::{Arc, Mutex};
use std::time::{Duration, Instant};
use tokio::net::TcpListener;
use tokio::sync::{Semaphore, watch};
use tower::ServiceExt;

pub const NAME: &str = "Files and Folders";
pub const VERSION: &str = env!("CARGO_PKG_VERSION");
/// Largest request body: a job names its files one by one.
pub const MAX_BODY: usize = 64 << 20;
/// Connections open at once; more wait in the listen queue of the system.
pub const MAX_CONNECTIONS: usize = 512;
/// Downloads running at once; more are refused with 503.
pub const MAX_DOWNLOADS: usize = 16;
/// Time the jobs get to stop and remove their temporary files, and then the connections
/// (`docker stop` kills after ten seconds).
pub const STOP_JOBS: Duration = Duration::from_secs(4);
pub const SHUTDOWN_GRACE: Duration = Duration::from_secs(1);
/// Folders watched for all pages together.
const MAX_WATCHED: usize = 128;
const SWEEP: Duration = Duration::from_secs(60);

pub struct Server {
    pub config: Config,
    pub jobs: Arc<JobManager>,
    pub clients: Arc<Clients>,
    pub store: Store,
    pub downloads: Downloads,
    pub download_places: Arc<Semaphore>,
    pub image_slots: Arc<ServeSlots>,
    pub throttle: Throttle,
    /// The start folder, also `~`: the user shares.
    pub home: PathBuf,
    /// The server's own folder was found in the shares (and is locked), or does not lie there.
    pub own_folders: usize,
    /// Entries of `FNF_EXCLUDE` that do not exist – usually a typo.
    pub missing_excludes: Vec<usize>,
    /// The `Content-Security-Policy` of every answer, with the hashes of the inline scripts of
    /// the frontend's `index.html` (read once, at the start).
    pub csp: HeaderValue,
    hub: WatchHub,
    /// One change of the watched folders at a time.
    watching: Mutex<()>,
    refused_hosts: Mutex<HashSet<String>>,
}

fn lock<T>(m: &Mutex<T>) -> std::sync::MutexGuard<'_, T> {
    m.lock().unwrap_or_else(|e| e.into_inner())
}

/// Where the app shows the host's folders: in the image `/mnt` is a link to `/data/mnt`, so
/// paths look like Unraid's own. Without that link they keep the name of the data folder.
fn view_of(data: &Path) -> PathBuf {
    let same = |a: &Path, b: &Path| matches!((std::fs::canonicalize(a), std::fs::canonicalize(b)), (Ok(a), Ok(b)) if a == b);
    if same(Path::new("/mnt"), &data.join("mnt")) {
        PathBuf::from("/")
    } else {
        data.to_path_buf()
    }
}

impl Server {
    /// Reads and creates files in the config folder and installs the rules for the shares.
    pub fn new(config: Config) -> Result<Arc<Self>, String> {
        let shares = config.data_dir.join("mnt");
        if !shares.is_dir() {
            return Err(format!(
                "there is no folder {} – map the server's /mnt to it",
                shares.display()
            ));
        }
        let data = std::fs::canonicalize(&config.data_dir)
            .map_err(|e| format!("FNF_DATA_DIR cannot be read ({e})"))?;
        let mountinfo = std::fs::read_to_string("/proc/self/mountinfo").unwrap_or_default();
        let own = own::find(&config.config_dir, &data, &mountinfo)
            .map_err(|e| format!("the config folder cannot be written ({e})"))?;
        let view = view_of(&data);
        let own_folders = own.len();
        let policy = Policy::new(access::Settings {
            root: data.clone(),
            view: view.clone(),
            exclude: config.exclude.clone(),
            show: config.show.clone(),
            show_disks: config.show_disks,
            own,
            private: vec![config.config_dir.clone()],
        })?;
        let missing_excludes = policy.missing(&config.exclude);
        access::install(policy);

        let home = view.join("mnt").join("user");
        let clients: Arc<Clients> = Arc::default();
        let told = clients.clone();
        let jobs = JobManager::new(Arc::new(move |event: &JobEvent| {
            let Ok(json) = serde_json::to_string(event) else {
                return;
            };
            for c in told.all() {
                if let Some(channel) = *lock(&c.jobs) {
                    c.push(channel, &json);
                }
            }
        }));
        jobs.set_home(Some(home.clone()));
        let told = clients.clone();
        let hub = WatchHub::with_limit(
            Arc::new(move |event: WatchEvent| {
                fnf_lib::palette::notice_watch(&event);
                let (WatchEvent::Changes { dir, .. }
                | WatchEvent::Rescan { dir }
                | WatchEvent::Gone { dir }) = &event;
                let dir = Path::new(dir);
                for c in told.all() {
                    let channel = *lock(&c.watch);
                    if let Some(channel) = channel
                        && lock(&c.dirs).iter().any(|d| d == dir)
                    {
                        c.send(channel, &event);
                    }
                }
            }),
            MAX_WATCHED,
        );
        #[cfg(not(all(test, unix)))]
        let cache = config.cache_dir();
        // there is one cache per process, and the folder of a test goes with the test
        #[cfg(all(test, unix))]
        let cache = testing::cache();
        fnf_lib::archive::view::init(&cache.join("archive-view"));
        fnf_lib::image_overview::init(&cache);
        fnf_lib::palette::init(Some(home.clone()));
        first_settings(&config.config_dir);

        let index = std::fs::read_to_string(config.web_dir.join("index.html")).unwrap_or_default();
        let csp = HeaderValue::from_str(&guard::csp(&web::inline_script_hashes(&index)))
            .unwrap_or_else(|_| HeaderValue::from_static("default-src 'self'"));
        let server = Arc::new(Self {
            store: Store::new(&config.config_dir),
            config,
            jobs,
            clients,
            downloads: Downloads::default(),
            download_places: Arc::new(Semaphore::new(MAX_DOWNLOADS)),
            image_slots: Arc::default(),
            throttle: Throttle::default(),
            home,
            own_folders,
            missing_excludes,
            csp,
            hub,
            watching: Mutex::default(),
            refused_hosts: Mutex::default(),
        });
        // folders a job writes into: their reloads wait until it ends (design 029 E8)
        let weak = Arc::downgrade(&server);
        server.jobs.set_target_guard(Arc::new(move |dirs| {
            let token = weak.upgrade().map(|s| s.hub.busy(dirs));
            let weak = weak.clone();
            Box::new(move || {
                if let (Some(s), Some(token)) = (weak.upgrade(), token) {
                    s.hub.release(token);
                }
            })
        }));
        Ok(server)
    }

    /// The page `id`; one that had to go for it is cleaned up.
    pub fn enter(self: &Arc<Self>, id: &str) -> Arc<Client> {
        let (client, gone) = self.clients.enter(id);
        if !gone.is_empty() {
            // watching fewer folders touches the disk: not on the thread that serves everybody
            let server = self.clone();
            tokio::task::spawn_blocking(move || server.forget(&gone));
        }
        client
    }

    fn forget(&self, gone: &[Arc<Client>]) {
        for c in gone {
            for id in lock(&c.overviews).drain(..) {
                fnf_lib::image_overview::close(&id);
            }
            if let Some(hub) = fnf_lib::palette::hub() {
                hub.cancel_of(&c.id, None);
            }
        }
        if !gone.is_empty() {
            let _ = self.watch_all(false);
        }
    }

    pub fn sweep(&self, now: Instant) {
        self.forget(&self.clients.sweep(now));
    }

    fn watch_all(&self, poll_network: bool) -> Result<Vec<WatchStatus>, FsError> {
        let _one = lock(&self.watching);
        let mut dirs: Vec<PathBuf> = Vec::new();
        for c in self.clients.all() {
            dirs.extend(lock(&c.dirs).iter().cloned());
        }
        dirs.sort();
        dirs.dedup();
        dirs.truncate(MAX_WATCHED);
        self.hub.set_dirs(&dirs, poll_network)
    }

    /// Watches the folders one page shows, next to those of the others.
    pub fn watch(
        &self,
        client: &Client,
        dirs: Vec<PathBuf>,
        poll_network: bool,
    ) -> Result<Vec<WatchStatus>, FsError> {
        let asked = dirs.clone();
        *lock(&client.dirs) = dirs
            .into_iter()
            .filter(|d| access::check(d, Follow::Yes).is_ok())
            .take(fnf_lib::watch::MAX_WATCHED)
            .collect();
        let all = self.watch_all(poll_network)?;
        Ok(asked
            .iter()
            .map(|d| {
                let dir = d.to_string_lossy().into_owned();
                all.iter()
                    .find(|s| s.dir == dir)
                    .cloned()
                    .unwrap_or(WatchStatus {
                        dir,
                        mode: WatchMode::Off,
                        reason: None,
                        modified_ms: None,
                    })
            })
            .collect())
    }

    /// Stops what runs; temporary files of the jobs are gone afterwards.
    pub fn stop_jobs(&self) {
        self.jobs.cancel_all();
        self.jobs.wait_idle(STOP_JOBS);
        fnf_lib::archive::view::cleanup();
    }

    /// One line per refused host name – the hint for `FNF_ALLOWED_HOSTS` (a reverse proxy that
    /// was set up without it is the usual case).
    pub fn note_refused_host(&self, name: &str) {
        let mut seen = lock(&self.refused_hosts);
        if seen.len() < 16 && seen.insert(name.to_owned()) {
            println!(
                "refused a request for the host name {name:?} – to allow it set FNF_ALLOWED_HOSTS={name}"
            );
        }
    }
}

/// The palette's name index reads every folder of all shares – that wakes every disk. On a
/// server it is off until somebody switches it on (design 089 E9).
fn first_settings(config_dir: &Path) {
    let file = config_dir.join(fnf_lib::settings::FILE_NAME);
    if std::fs::symlink_metadata(&file).is_err() {
        let first = serde_json::Map::from_iter([("palette.index".to_owned(), false.into())]);
        let _ = fnf_lib::settings::save(&file, first);
    }
}

/// All routes behind the guard, every answer with the security headers.
pub fn router(server: Arc<Server>) -> Router {
    Router::new()
        .route("/api/health", get(api::health))
        .route("/api/events", get(events::events))
        .route("/api/{command}", post(api::command))
        .route("/preview/{token}", get(files::preview))
        .route("/thumb/{name}", get(files::thumb))
        .route("/download/{token}", get(files::download))
        .fallback(web::serve)
        .layer(DefaultBodyLimit::max(MAX_BODY))
        .layer(axum::middleware::from_fn_with_state(
            server.clone(),
            guard::guard,
        ))
        .layer(axum::middleware::from_fn_with_state(
            server.clone(),
            guard::security_headers,
        ))
        .with_state(server)
}

/// Serves on `listener` until `stop` resolves. HTTP/1 only (HTTP/2 needs TLS in browsers – that
/// is the reverse proxy's part). Unlike `axum::serve` the connections have a timer – a client
/// that never finishes its request head is dropped after hyper's 30 s – and their number is
/// limited.
pub async fn serve(listener: TcpListener, server: Arc<Server>, stop: impl Future<Output = ()>) {
    let router = router(server.clone());
    let mut http = hyper::server::conn::http1::Builder::new();
    http.timer(TokioTimer::new());
    let places = Arc::new(Semaphore::new(MAX_CONNECTIONS));
    let (stopping_tx, stopping_rx) = watch::channel(false);
    let (done_tx, mut done_rx) = tokio::sync::mpsc::channel::<()>(1);
    let mut sweep = tokio::time::interval(SWEEP);
    let mut stop = pin!(stop);
    loop {
        let place = tokio::select! {
            p = places.clone().acquire_owned() => match p {
                Ok(p) => p,
                Err(_) => break,
            },
            () = &mut stop => break,
        };
        let accepted = loop {
            tokio::select! {
                a = listener.accept() => break Some(a),
                _ = sweep.tick() => {
                    let server = server.clone();
                    tokio::task::spawn_blocking(move || server.sweep(Instant::now()));
                }
                () = &mut stop => break None,
            }
        };
        let (stream, peer) = match accepted {
            Some(Ok(found)) => found,
            Some(Err(_)) => {
                // out of file descriptors or a connection that died in the queue: try again soon
                tokio::time::sleep(Duration::from_millis(200)).await;
                continue;
            }
            None => break,
        };
        let _ = stream.set_nodelay(true);
        let router = router.clone();
        let service =
            hyper::service::service_fn(move |mut req: hyper::Request<hyper::body::Incoming>| {
                req.extensions_mut().insert(Peer(peer.ip()));
                router.clone().oneshot(req.map(axum::body::Body::new))
            });
        let connection = http.serve_connection(TokioIo::new(stream), service);
        let mut stopping = stopping_rx.clone();
        let done = done_tx.clone();
        tokio::spawn(async move {
            let mut connection = pin!(connection);
            loop {
                tokio::select! {
                    _ = connection.as_mut() => break,
                    Ok(()) = stopping.changed() => connection.as_mut().graceful_shutdown(),
                }
            }
            drop((place, done));
        });
    }
    // no new connections; the jobs stop and the pages still hear of it
    drop(listener);
    let last = server.clone();
    let _ = tokio::task::spawn_blocking(move || last.stop_jobs()).await;
    // the running requests may finish – briefly (an event stream never does)
    let _ = stopping_tx.send(true);
    drop(done_tx);
    let _ = tokio::time::timeout(SHUTDOWN_GRACE, done_rx.recv()).await;
}

#[cfg(all(test, unix))]
pub mod testing;
#[cfg(all(test, unix))]
mod tests;
