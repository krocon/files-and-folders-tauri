//! Jobs `molePreview`, `moleClean`, `moleInstall` (design 082): `mo clean --dry-run`,
//! `mo clean` and `brew install mole`. The specs carry nothing – program, arguments and
//! environment are resolved here, from the [`MoleHub`].
//!
//! - No shell, own process group, standard input closed: Mole then runs in its
//!   non-interactive mode – it asks nothing and reads no key (design 082 E4).
//! - Mole tries `sudo -n` itself. The cleanup therefore starts only after a preview that
//!   reported the system caches as skipped, and ends at once when Mole reports a sudo
//!   session after all (design 082 E11). Nothing here ever starts `sudo`.
//! - Output is foreign text: cleaned, bounded, sent to the dialog as plain lines, never
//!   logged. The list file is read only when this run wrote it.

use super::{Control, JobEvent, JobState, Progress, Summary};
use crate::error::{FsError, FsErrorCode};
use crate::mole::locate::{MIN_VERSION, version_of};
use crate::mole::preview::{self, MAX_RAW_LINES, MAX_SOURCE_BYTES};
use crate::mole::{MoleEnv, MoleHub, MoleOp};
use crate::platform::process::{GroupChild, spawn_group};
use crate::shell::text::Decoder;
use crate::tools::spawn_error;
use std::collections::VecDeque;
use std::io::Read;
use std::path::PathBuf;
use std::process::Command;
use std::sync::Arc;
use std::sync::mpsc;
use std::time::{Duration, Instant, SystemTime};

/// After SIGTERM, SIGKILL follows after this.
pub const KILL_GRACE: Duration = Duration::from_secs(5);
/// After the program ended, how long children that still hold the pipes are waited for.
const LINGER: Duration = Duration::from_millis(500);
/// After a cancel, how long the job waits for the group to be gone.
const REAP: Duration = Duration::from_secs(3);
/// Lines of a running cleanup or installation go to the dialog this often …
const BATCH_INTERVAL: Duration = Duration::from_millis(100);
/// … and at most this many at a time (the final event has them all).
const BATCH_LINES: usize = 20;
/// The line Mole prints before it deletes anything when it has administrator access.
const SUDO_LINE: &str = "sudo session active";
/// … and the one it prints when it leaves the system caches alone.
const SKIPPED_LINE: &str = "System-level cleanup skipped";
const SECTION_CHARS: usize = 80;
/// Areas reported to the dialog (Mole has about fifteen).
const MAX_SECTIONS: usize = 100;
const READ_BLOCK: usize = 8 * 1024;
const CHANNEL_BLOCKS: usize = 16;

/// The arguments of `mo` (preview, cleanup) and of `brew` (installation): fixed.
pub fn args(op: MoleOp) -> &'static [&'static str] {
    match op {
        MoleOp::Preview => &["clean", "--dry-run"],
        MoleOp::Clean => &["clean"],
        MoleOp::Install => &["install", "mole"],
    }
}

fn failed(e: FsError) -> (JobState, Summary) {
    (
        JobState::Failed,
        Summary {
            error: Some(e),
            ..Summary::default()
        },
    )
}

fn error(code: FsErrorCode, message: &str) -> FsError {
    FsError::new(code, message, None)
}

/// The program of `op`, checked: `brew` from its known place, `mo` in a version the app
/// was checked against.
fn program_for(op: MoleOp, env: &MoleEnv) -> Result<PathBuf, FsError> {
    if op == MoleOp::Install {
        return env
            .brew
            .clone()
            .ok_or_else(|| error(FsErrorCode::BrewMissing, "Homebrew was not found"));
    }
    let mole = env
        .mole
        .clone()
        .ok_or_else(|| error(FsErrorCode::MoleMissing, "Mole was not found"))?;
    match version_of(&mole, &child_env(env)) {
        Some(v) if v >= MIN_VERSION => Ok(mole),
        _ => Err(error(
            FsErrorCode::MoleTooOld,
            "This version of Mole is older than the one the app was checked against",
        )),
    }
}

/// The start environment with a `PATH` of absolute folders only (Mole calls `brew`,
/// `npm`, `pip` … by their bare names) and a terminal type that asks for no colours.
pub fn child_env(env: &MoleEnv) -> Vec<(String, String)> {
    let mut out: Vec<(String, String)> = env
        .env
        .iter()
        .filter(|(k, _)| k != "PATH" && k != "TERM")
        .cloned()
        .collect();
    let dirs = crate::url_download::tools::path_dirs(&env.env);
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
        .name("fnf-mole-pipe".into())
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

/// What the lines of a run are collected into, and what is sent on while it runs.
struct Live<'a> {
    id: &'a str,
    op: MoleOp,
    emit: &'a (dyn Fn(JobEvent) + Send + Sync),
    /// The last [`MAX_RAW_LINES`] lines.
    lines: VecDeque<String>,
    pending: Vec<String>,
    last_batch: Instant,
    last_output: Instant,
    /// Every area so far, in order (the last one is where Mole is).
    sections: Vec<String>,
    /// Mole said that it skips the system caches (a cleanup must hear it before its first area).
    system_skipped: bool,
    /// A cleanup that has, or might have, administrator access: it is ended.
    admin: bool,
}

impl Live<'_> {
    fn line(&mut self, line: String) {
        self.last_output = Instant::now();
        let text = line.trim();
        if self.op == MoleOp::Clean {
            self.system_skipped |= text.contains(SKIPPED_LINE);
            // fail-closed (review 082 #3): Mole says before its first area whether the
            // system is skipped – a cleanup that did not say so does not go on, however a
            // later version words the other case
            let first_area = self.sections.is_empty() && text.starts_with('➤');
            if text.contains(SUDO_LINE) || (first_area && !self.system_skipped) {
                self.admin = true;
            }
        }
        let heading = text
            .strip_prefix('➤')
            .or_else(|| text.strip_prefix("==>"))
            .map(|h| h.trim().chars().take(SECTION_CHARS).collect::<String>());
        if let Some(section) = heading.filter(|h| !h.is_empty())
            && self.sections.last() != Some(&section)
            && self.sections.len() < MAX_SECTIONS
        {
            self.sections.push(section.clone());
            (self.emit)(JobEvent::Progress {
                id: self.id.to_string(),
                progress: Progress {
                    current: Some(section),
                    ..Progress::default()
                },
            });
            // at once, and never dropped: the dialog's list of areas
            self.report(true, None, Vec::new());
        }
        if self.lines.len() == MAX_RAW_LINES {
            self.lines.pop_front();
        }
        self.lines.push_back(line.clone());
        if self.op != MoleOp::Preview {
            self.pending.push(line);
        }
    }

    /// Sends what came since the last batch – at most [`BATCH_LINES`], the newest.
    fn batch(&mut self) {
        if self.pending.is_empty() || self.last_batch.elapsed() < BATCH_INTERVAL {
            return;
        }
        let skip = self.pending.len().saturating_sub(BATCH_LINES);
        let lines: Vec<String> = self.pending.drain(..).skip(skip).collect();
        self.last_batch = Instant::now();
        self.report(true, None, lines);
    }

    fn report(&self, partial: bool, report: Option<preview::Report>, lines: Vec<String>) {
        (self.emit)(JobEvent::MoleReport {
            id: self.id.to_string(),
            op: self.op,
            partial,
            report: report.map(Box::new),
            lines,
            sections: self.sections.clone(),
        });
    }
}

/// How the process ended.
struct Ended {
    success: bool,
    cancelled: bool,
    timed_out: bool,
    /// Standard output as it came (bounded) – the preview is parsed from it.
    stdout: Vec<u8>,
}

fn watch(mut g: GroupChild, env: &MoleEnv, control: &Control, live: &mut Live<'_>) -> Ended {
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
        let room = (MAX_SOURCE_BYTES + 1).saturating_sub(stdout.len());
        stdout.extend_from_slice(&bytes[..bytes.len().min(room)]);
    };
    let mut open_pipes = 2;
    let mut status = None;
    let mut exited_at: Option<Instant> = None;
    let mut term_at: Option<Instant> = None;
    let mut killed = false;
    let mut timed_out = false;
    loop {
        let silent = live.last_output.elapsed() >= env.silence_limit;
        if term_at.is_none() && (control.is_cancelled() || live.admin || silent) {
            timed_out = silent && !control.is_cancelled() && !live.admin;
            if live.admin {
                // no grace: Mole must not get to its first deletion. What already runs as
                // root (a `sudo rm` of Mole's) is beyond a signal of ours.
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
                live.last_output = Instant::now();
                keep(&bytes);
                out.push(&bytes, |l| live.line(l));
            }
            Some(Msg::Err(bytes)) => {
                live.last_output = Instant::now();
                err.push(&bytes, |l| live.line(l));
            }
            Some(Msg::Eof) => open_pipes -= 1,
            None => {}
        }
        live.batch();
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

pub fn run(
    id: &str,
    op: MoleOp,
    hub: &Arc<MoleHub>,
    control: &Control,
    emit: &(dyn Fn(JobEvent) + Send + Sync),
) -> (JobState, Summary) {
    let Some(env) = hub.env().filter(|e| e.supported) else {
        return failed(error(
            FsErrorCode::MoleUnsupported,
            "Mole is not available here",
        ));
    };
    // from here to the end of this function no other Mole job runs
    let _running = match hub.begin(op) {
        Ok(r) => r,
        Err(e) => return failed(e),
    };
    if op == MoleOp::Preview {
        // review 082 #1: from now on the older preview says nothing – if this one fails or
        // is cancelled, there is none
        hub.forget();
    }
    let program = match program_for(op, &env) {
        Ok(p) => p,
        Err(e) => return failed(e),
    };
    if control.is_cancelled() {
        return (JobState::Cancelled, Summary::default());
    }
    let started = SystemTime::now();
    let mut cmd = Command::new(&program);
    cmd.args(args(op)).current_dir("/");
    for (k, v) in child_env(&env) {
        cmd.env(k, v);
    }
    // stdin = null, stdout/stderr piped, own process group
    let g = match spawn_group(cmd) {
        Ok(g) => g,
        Err(e) => {
            let name = if op == MoleOp::Install { "brew" } else { "mo" };
            return failed(spawn_error(&e, name));
        }
    };
    let mut live = Live {
        id,
        op,
        emit,
        lines: VecDeque::new(),
        pending: Vec::new(),
        // the first lines go out at once
        last_batch: Instant::now()
            .checked_sub(BATCH_INTERVAL)
            .unwrap_or_else(Instant::now),
        last_output: Instant::now(),
        sections: Vec::new(),
        system_skipped: false,
        admin: false,
    };
    let ended = watch(g, &env, control, &mut live);
    if op == MoleOp::Clean {
        // whatever happened: the preview no longer describes the disk
        hub.forget();
    }
    if ended.cancelled {
        return (JobState::Cancelled, Summary::default());
    }
    let lines: Vec<String> = live.lines.iter().cloned().collect();
    if live.admin {
        live.report(false, None, lines);
        return failed(error(
            FsErrorCode::MoleAdminSession,
            "Mole reported administrator access",
        ));
    }
    if ended.timed_out {
        live.report(false, None, lines);
        return failed(error(FsErrorCode::TimedOut, "No output for too long"));
    }
    if !ended.success {
        live.report(false, None, lines);
        let (code, message) = if op == MoleOp::Install {
            (FsErrorCode::BrewFailed, "Homebrew reported an error")
        } else {
            (FsErrorCode::MoleFailed, "Mole reported an error")
        };
        return failed(error(code, message));
    }
    if op == MoleOp::Preview {
        let list = preview::read_list(&env.list_file, started);
        let mut report = preview::parse(&ended.stdout, list.as_deref(), &env.home);
        report.id = crate::shell::env::new_marker();
        hub.store(report.clone());
        live.report(false, Some(report), Vec::new());
    } else {
        live.report(false, None, lines);
    }
    (JobState::Done, Summary::default())
}
