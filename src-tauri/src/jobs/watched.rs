//! A foreign program that runs as a job, watched: its output as cleaned, bounded lines,
//! ended on cancel or after a long silence, nothing of its process group left behind.
//! Used by the Mole jobs (design 082) and by the installation through Homebrew
//! (`jobs/brew.rs`). Nothing here logs what the program says.

use super::Control;
use crate::mole::preview;
use crate::platform::process::GroupChild;
use crate::shell::text::Decoder;
use std::io::Read;
use std::path::PathBuf;
use std::sync::mpsc;
use std::time::{Duration, Instant};

/// After SIGTERM, SIGKILL follows after this.
const KILL_GRACE: Duration = Duration::from_secs(5);
/// After the program ended, how long children that still hold the pipes are waited for.
const LINGER: Duration = Duration::from_millis(500);
/// After a cancel, how long the job waits for the group to be gone.
const REAP: Duration = Duration::from_secs(3);
/// Lines of a running program go to a dialog this often …
const BATCH_INTERVAL: Duration = Duration::from_millis(100);
/// … and at most this many at a time.
const BATCH_LINES: usize = 20;
const READ_BLOCK: usize = 8 * 1024;
const CHANNEL_BLOCKS: usize = 16;

/// What a job does with a watched program.
pub trait Watched {
    /// One cleaned line of standard output or standard error.
    fn line(&mut self, line: String);
    /// Called again and again while the program runs – the moment to send a batch.
    fn tick(&mut self) {}
    /// The program has to end now, without a grace time.
    fn kill_now(&self) -> bool {
        false
    }
}

/// Lines on their way to a dialog.
pub struct Batch {
    pending: Vec<String>,
    last: Instant,
}

impl Default for Batch {
    fn default() -> Self {
        Self::new()
    }
}

impl Batch {
    pub fn new() -> Self {
        Self {
            pending: Vec::new(),
            // the first lines go out at once
            last: Instant::now()
                .checked_sub(BATCH_INTERVAL)
                .unwrap_or_else(Instant::now),
        }
    }

    pub fn push(&mut self, line: String) {
        self.pending.push(line);
    }

    /// What came since the last batch, when it is time for the next one.
    pub fn due(&mut self) -> Option<Vec<String>> {
        if self.last.elapsed() < BATCH_INTERVAL {
            return None;
        }
        self.take()
    }

    /// What came since the last batch – at most [`BATCH_LINES`], the newest.
    pub fn take(&mut self) -> Option<Vec<String>> {
        if self.pending.is_empty() {
            return None;
        }
        let skip = self.pending.len().saturating_sub(BATCH_LINES);
        self.last = Instant::now();
        Some(self.pending.drain(..).skip(skip).collect())
    }
}

/// The start environment with a `PATH` of absolute folders only (Mole and Homebrew call
/// other programs by their bare names) and a terminal type that asks for no colours.
pub fn child_env(env: &[(String, String)]) -> Vec<(String, String)> {
    let mut out: Vec<(String, String)> = env
        .iter()
        .filter(|(k, _)| k != "PATH" && k != "TERM")
        .cloned()
        .collect();
    let dirs = crate::url_download::tools::path_dirs(env);
    let absolute: Vec<&PathBuf> = dirs.iter().filter(|d| d.is_absolute()).collect();
    if let Ok(path) = std::env::join_paths(absolute)
        && let Some(path) = path.to_str()
    {
        out.push(("PATH".into(), path.to_string()));
    }
    out.push(("TERM".into(), "dumb".into()));
    out
}

enum Msg {
    Out(Vec<u8>),
    Err(Vec<u8>),
    Eof,
}

fn reader(
    wrap: fn(Vec<u8>) -> Msg,
    mut pipe: impl Read + Send + 'static,
    tx: mpsc::SyncSender<Msg>,
) {
    let _ = std::thread::Builder::new()
        .name("fnf-child-pipe".into())
        .spawn(move || {
            let mut buf = vec![0u8; READ_BLOCK];
            let mut done = false;
            loop {
                match pipe.read(&mut buf) {
                    Ok(0) | Err(_) => break,
                    Ok(n) => {
                        // keep reading (and dropping) until EOF: a closed pipe would kill
                        // the writer with SIGPIPE
                        if !done && tx.send(wrap(buf[..n].to_vec())).is_err() {
                            done = true;
                        }
                    }
                }
            }
            let _ = tx.send(Msg::Eof);
        });
}

/// One output stream: bytes in, cleaned lines out.
#[derive(Default)]
struct Stream {
    decoder: Decoder,
    rest: String,
}

impl Stream {
    fn push(&mut self, bytes: &[u8], mut line: impl FnMut(String)) {
        self.rest.push_str(&self.decoder.push(bytes));
        self.drain(&mut line);
        // a "line" without an end is cut, not collected for ever
        if self.rest.len() > preview::MAX_LINE_BYTES * 2 {
            let whole = std::mem::take(&mut self.rest);
            preview::clean_lines(whole.as_bytes())
                .into_iter()
                .for_each(&mut line);
        }
    }

    fn finish(&mut self, mut line: impl FnMut(String)) {
        let tail = self.decoder.finish();
        self.rest.push_str(&tail);
        self.rest.push('\n');
        self.drain(&mut line);
    }

    fn drain(&mut self, line: &mut impl FnMut(String)) {
        while let Some(end) = self.rest.find('\n') {
            let raw: String = self.rest.drain(..=end).collect();
            preview::clean_lines(raw.as_bytes())
                .into_iter()
                .for_each(&mut *line);
        }
    }
}

/// How the process ended.
pub struct Ended {
    pub success: bool,
    pub cancelled: bool,
    pub timed_out: bool,
    /// Standard output as it came, at most one byte more than `keep` – the preview of
    /// Mole is parsed from it.
    pub stdout: Vec<u8>,
}

/// Blocks until the program of `g` has ended. `silence_limit`: a run without any output
/// for this long is ended. `keep`: bytes of standard output to hand back.
pub fn watch(
    mut g: GroupChild,
    silence_limit: Duration,
    keep_bytes: usize,
    control: &Control,
    live: &mut dyn Watched,
) -> Ended {
    let (tx, rx) = mpsc::sync_channel(CHANNEL_BLOCKS);
    if let Some(o) = g.child.stdout.take() {
        reader(Msg::Out, o, tx.clone());
    }
    if let Some(e) = g.child.stderr.take() {
        reader(Msg::Err, e, tx.clone());
    }
    drop(tx);
    let (mut out, mut err) = (Stream::default(), Stream::default());
    let mut stdout: Vec<u8> = Vec::new();
    let mut keep = |bytes: &[u8]| {
        // one byte more than allowed, so the parser sees that the bound was exceeded
        let room = keep_bytes.saturating_add(1).saturating_sub(stdout.len());
        stdout.extend_from_slice(&bytes[..bytes.len().min(room)]);
    };
    let mut open_pipes = 2;
    let mut status = None;
    let mut exited_at: Option<Instant> = None;
    let mut term_at: Option<Instant> = None;
    let mut killed = false;
    let mut timed_out = false;
    let mut last_output = Instant::now();
    loop {
        let silent = last_output.elapsed() >= silence_limit;
        if term_at.is_none() && (control.is_cancelled() || live.kill_now() || silent) {
            timed_out = silent && !control.is_cancelled() && !live.kill_now();
            if live.kill_now() {
                // no grace: Mole must not get to its first deletion. What already runs
                // as root (a `sudo rm` of Mole's) is beyond a signal of ours.
                g.kill();
                killed = true;
            } else {
                g.terminate();
            }
            term_at = Some(Instant::now());
        }
        if let Some(t) = term_at
            && !killed
            && t.elapsed() >= KILL_GRACE
        {
            g.kill();
            killed = true;
        }
        match super::download::next_block(&rx) {
            Some(Msg::Out(bytes)) => {
                // any byte is a sign of life – progress may come without a line end
                last_output = Instant::now();
                keep(&bytes);
                out.push(&bytes, |l| live.line(l));
            }
            Some(Msg::Err(bytes)) => {
                last_output = Instant::now();
                err.push(&bytes, |l| live.line(l));
            }
            Some(Msg::Eof) => open_pipes -= 1,
            None => {}
        }
        live.tick();
        if status.is_none()
            && let Ok(Some(s)) = g.child.try_wait()
        {
            status = Some(s);
            exited_at = Some(Instant::now());
        }
        if let Some(t) = exited_at
            && (open_pipes == 0 || t.elapsed() >= LINGER)
        {
            break;
        }
    }
    let cancelled = control.is_cancelled();
    // nothing of ours runs on: whatever is left of the group ends now
    g.kill();
    if !cancelled {
        // what already arrived, and no more than that
        for _ in 0..CHANNEL_BLOCKS * 4 {
            match rx.try_recv() {
                Ok(Msg::Out(bytes)) => {
                    keep(&bytes);
                    out.push(&bytes, |l| live.line(l));
                }
                Ok(Msg::Err(bytes)) => err.push(&bytes, |l| live.line(l)),
                Ok(Msg::Eof) => {}
                Err(_) => break,
            }
        }
        out.finish(|l| live.line(l));
        err.finish(|l| live.line(l));
    }
    if term_at.is_some() {
        let deadline = Instant::now() + REAP;
        while g.group_alive() && Instant::now() < deadline {
            std::thread::sleep(Duration::from_millis(20));
        }
    }
    Ended {
        success: term_at.is_none() && status.is_some_and(|s| s.success()),
        cancelled,
        timed_out,
        stdout,
    }
}
