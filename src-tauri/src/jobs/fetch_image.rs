//! Job `fetchImage` (design 088): one `GET` to the address of a picture dragged from a
//! browser, saved in the target folder.
//!
//! - Only `http`/`https` (`web_image::check`), at most [`MAX_REDIRECTS`] redirects, no
//!   cookie, no referrer. The address and the answer are never logged.
//! - The answer is hostile: its first bytes decide whether it is a picture and which
//!   extension the file gets (`web_image::ext_for`) – neither the content type nor the
//!   address. Anything else (a sign-in page, an error page) is refused and nothing stays.
//! - Bounded: [`MAX_BYTES`], a connect limit, a limit for silence and one for the whole
//!   load (a server that sends a byte now and then would never end otherwise); cancel is
//!   noticed within [`POLL`] – a name lookup that hangs in the system is left behind, not
//!   waited for.
//! - Written to a part file in the target folder ([`part_name`]: job and process, so two
//!   running apps never share one), then renamed without replacing to a free name
//!   (`name (1).jpg` as for copies). The file gets the "downloaded" mark. Only a part file
//!   this job created is ever removed – on every way out, a panic included.

use super::report::Reporter;
use super::{Control, JobEvent, JobState, Summary, copy};
use crate::error::{FsError, FsErrorCode};
use crate::platform::origin_mark;
use crate::web_image;
use std::fs::{self, File, OpenOptions};
use std::io::{self, Write};
use std::path::{Path, PathBuf};
use std::time::{Duration, Instant};

/// Largest picture saved.
pub const MAX_BYTES: u64 = 256 * 1024 * 1024;
pub const MAX_REDIRECTS: usize = 5;
/// Bytes collected before the content is judged (an SVG may begin with a long prolog).
const HEAD: usize = 4096;
/// How often cancel and silence are looked at while waiting for the server.
const POLL: Duration = Duration::from_millis(250);
/// Free names tried when another file takes the name in between.
const NAME_TRIES: usize = 100;
/// WebP and AVIF are not named: an image service that converts for browsers then hands out
/// the original format (JPEG, PNG), which more programs open. `image/*` still takes them.
const ACCEPT: &str = "image/jpeg, image/png, image/gif, image/*;q=0.8";

/// The bounds of one load (smaller ones in tests).
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct Limits {
    pub max_bytes: u64,
    /// Until the connection stands.
    pub connect: Duration,
    /// Without a byte from the server (before the answer and inside it).
    pub stall: Duration,
    /// The whole load, from the request to the last byte (review 088 #2).
    pub total: Duration,
}

impl Default for Limits {
    fn default() -> Self {
        Self {
            max_bytes: MAX_BYTES,
            connect: Duration::from_secs(10),
            stall: Duration::from_secs(30),
            total: Duration::from_secs(15 * 60),
        }
    }
}

fn err(code: FsErrorCode, message: impl Into<String>) -> FsError {
    FsError::new(code, message, None)
}

fn net_error(e: &reqwest::Error) -> FsError {
    // only the kind – no address or details (CLAUDE.md §4: log nothing needless)
    let kind = if e.is_timeout() {
        "timeout"
    } else if e.is_connect() {
        "connect"
    } else if e.is_redirect() {
        "redirects"
    } else {
        "request"
    };
    err(
        FsErrorCode::FetchFailed,
        format!("The picture could not be loaded ({kind})"),
    )
}

fn silent() -> FsError {
    err(FsErrorCode::FetchFailed, "The server does not answer")
}

fn too_slow() -> FsError {
    err(
        FsErrorCode::FetchFailed,
        "Loading the picture took too long",
    )
}

fn too_large() -> FsError {
    err(FsErrorCode::FetchTooLarge, "The picture is too large")
}

fn client(limits: &Limits) -> Result<reqwest::Client, FsError> {
    let policy = reqwest::redirect::Policy::custom(|attempt| {
        if attempt.previous().len() > MAX_REDIRECTS {
            attempt.error("too many redirects")
        } else if matches!(attempt.url().scheme(), "http" | "https") {
            attempt.follow()
        } else {
            attempt.stop()
        }
    });
    let tls =
        crate::update_check::tls_config().map_err(|e| err(FsErrorCode::FetchFailed, e.message))?;
    reqwest::Client::builder()
        .tls_backend_preconfigured(tls)
        .connect_timeout(limits.connect)
        .redirect(policy)
        .referer(false)
        .user_agent(concat!("files-and-folders/", env!("CARGO_PKG_VERSION")))
        .build()
        .map_err(|e| err(FsErrorCode::FetchFailed, format!("HTTP client: {e}")))
}

/// The name of the part file of job `id`: hidden, and with the process in it – job ids
/// count from one in every running app (review 088 #7).
pub fn part_name(id: &str) -> String {
    format!(".fnf-{id}-p{}.part", std::process::id())
}

/// The part file of one load. Removed when it goes out of scope – but only if this job
/// created it and has not moved it to its final name.
struct PartFile {
    path: PathBuf,
    ours: std::cell::Cell<bool>,
}

impl Drop for PartFile {
    fn drop(&mut self) {
        if self.ours.get() {
            let _ = fs::remove_file(&self.path);
        }
    }
}

/// The part file, new: a leftover under this name is of a process that is gone, and goes.
fn create_part(part: &Path) -> io::Result<File> {
    let open = || OpenOptions::new().write(true).create_new(true).open(part);
    match open() {
        Err(e) if e.kind() == io::ErrorKind::AlreadyExists => {
            fs::remove_file(part)?;
            open()
        }
        other => other,
    }
}

/// What is being written: nothing until the first bytes said "a picture".
struct Sink<'a> {
    part: &'a PartFile,
    head: Vec<u8>,
    file: Option<(File, &'static str)>,
}

impl Sink<'_> {
    fn write(&mut self, chunk: &[u8]) -> Result<(), FsError> {
        if let Some((file, _)) = &mut self.file {
            return file
                .write_all(chunk)
                .map_err(|e| FsError::from_io(&e, &self.part.path));
        }
        self.head.extend_from_slice(chunk);
        if self.head.len() >= HEAD {
            self.open()?;
        }
        Ok(())
    }

    /// Judges the collected bytes and starts the file with them.
    fn open(&mut self) -> Result<(), FsError> {
        let ext = web_image::ext_for(&self.head).ok_or_else(|| {
            err(
                FsErrorCode::FetchNotImage,
                "The address did not return a picture",
            )
        })?;
        let mut file =
            create_part(&self.part.path).map_err(|e| FsError::from_io(&e, &self.part.path))?;
        self.part.ours.set(true);
        file.write_all(&self.head)
            .map_err(|e| FsError::from_io(&e, &self.part.path))?;
        self.head = Vec::new();
        self.file = Some((file, ext));
        Ok(())
    }

    /// The end of the answer: the finished part file and its extension.
    fn finish(mut self) -> Result<(File, &'static str), FsError> {
        if self.file.is_none() {
            self.open()?;
        }
        let (mut file, ext) = self.file.take().expect("opened above");
        file.flush()
            .map_err(|e| FsError::from_io(&e, &self.part.path))?;
        Ok((file, ext))
    }
}

/// Moves the part file to a free name in `target`, never replacing anything.
fn place(part: &PartFile, target: &Path, name: &str) -> Result<PathBuf, FsError> {
    let wanted = target.join(name);
    let mut dst = wanted.clone();
    for _ in 0..NAME_TRIES {
        match crate::platform::rename_noreplace(&part.path, &dst) {
            Ok(()) => {
                part.ours.set(false);
                return Ok(dst);
            }
            Err(e) if e.kind() == io::ErrorKind::AlreadyExists => {
                dst = wanted.with_file_name(copy::suggest_name(&wanted));
            }
            Err(e) => return Err(FsError::from_io(&e, &dst)),
        }
    }
    Err(FsError::new(
        FsErrorCode::AlreadyExists,
        "No free name for the picture",
        Some(&wanted),
    ))
}

/// `Ok(None)` = cancelled.
async fn load(
    url: &url::Url,
    target: &Path,
    part: &PartFile,
    limits: &Limits,
    control: &Control,
    rep: &mut Reporter<'_>,
) -> Result<Option<PathBuf>, FsError> {
    let client = client(limits)?;
    let send = client
        .get(url.clone())
        .header(reqwest::header::ACCEPT, ACCEPT)
        .send();
    tokio::pin!(send);
    let asked = Instant::now();
    let mut resp = loop {
        match tokio::time::timeout(POLL, &mut send).await {
            Ok(answer) => break answer.map_err(|e| net_error(&e))?,
            Err(_) if control.is_cancelled() => return Ok(None),
            Err(_) if asked.elapsed() >= limits.connect + limits.stall => return Err(silent()),
            Err(_) if asked.elapsed() >= limits.total => return Err(too_slow()),
            Err(_) => {}
        }
    };
    let status = resp.status();
    if !status.is_success() {
        return Err(err(
            FsErrorCode::FetchHttp,
            format!("HTTP status {}", status.as_u16()),
        ));
    }
    if let Some(len) = resp.content_length() {
        if len > limits.max_bytes {
            return Err(too_large());
        }
        rep.progress.bytes_total = len;
    }

    let mut sink = Sink {
        part,
        head: Vec::new(),
        file: None,
    };
    let mut last = Instant::now();
    loop {
        if control.is_cancelled() {
            return Ok(None);
        }
        if asked.elapsed() >= limits.total {
            return Err(too_slow());
        }
        // dropping a waiting `chunk()` loses nothing: it only polls the body
        let chunk = match tokio::time::timeout(POLL, resp.chunk()).await {
            Ok(chunk) => chunk.map_err(|e| net_error(&e))?,
            Err(_) if last.elapsed() >= limits.stall => return Err(silent()),
            Err(_) => continue,
        };
        last = Instant::now();
        let Some(chunk) = chunk else {
            break;
        };
        rep.progress.bytes_done += chunk.len() as u64;
        if rep.progress.bytes_done > limits.max_bytes {
            return Err(too_large());
        }
        sink.write(&chunk)?;
        rep.tick(false);
    }
    let (file, ext) = sink.finish()?;
    origin_mark::apply_open(
        &file,
        &part.path,
        &origin_mark::downloaded(&web_image::origin(url)),
    );
    drop(file);
    if control.is_cancelled() {
        return Ok(None);
    }
    place(part, target, &web_image::name::file_name(url, ext)).map(Some)
}

/// Loads the picture at `url` into `target_dir`.
pub fn run(
    id: &str,
    url: &str,
    target_dir: &str,
    limits: &Limits,
    control: &Control,
    emit: &(dyn Fn(JobEvent) + Send + Sync),
) -> (JobState, Summary) {
    let failed = |error: FsError| {
        (
            JobState::Failed,
            Summary {
                error: Some(error),
                ..Summary::default()
            },
        )
    };
    let target = match super::download::check_target(target_dir) {
        Ok(t) => t,
        Err(e) => return failed(e),
    };
    let url = match web_image::check(url) {
        Ok(u) => u,
        Err(e) => return failed(e),
    };
    // its own small runtime: the job has its thread, and tests run without Tauri
    let runtime = match tokio::runtime::Builder::new_current_thread()
        .enable_all()
        .build()
    {
        Ok(rt) => rt,
        Err(e) => {
            return failed(err(FsErrorCode::FetchFailed, format!("Runtime: {e}")));
        }
    };
    let mut rep = Reporter::new(id, emit);
    rep.progress.items_total = 1;
    rep.tick(true);
    // removes what this job wrote unless it reached its final name
    let part = PartFile {
        path: target.join(part_name(id)),
        ours: std::cell::Cell::new(false),
    };
    let outcome = runtime.block_on(load(&url, &target, &part, limits, control, &mut rep));
    // not `drop`: that would wait for a name lookup that hangs in the system, long after
    // the job was cancelled or timed out (review 088 #5)
    runtime.shutdown_background();
    let saved = match outcome {
        Ok(Some(path)) => path,
        Ok(None) => return (JobState::Cancelled, Summary::default()),
        Err(e) => return failed(e),
    };
    rep.progress.items_done = 1;
    rep.dir_changed(target.to_string_lossy().into_owned());
    rep.tick(true);
    (
        JobState::Done,
        Summary {
            items_done: 1,
            bytes_done: rep.progress.bytes_done,
            fetched: Some(saved.to_string_lossy().into_owned()),
            ..Summary::default()
        },
    )
}
