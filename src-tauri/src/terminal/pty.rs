//! PTY sessions of the terminal (design 080): spawn, write, resize, signal, close –
//! with a reader thread per session and cleanup that leaves no process behind.
//!
//! Adapted from `crates/dc-shell/src/pty.rs` of
//! <https://github.com/krocon/dev-commander> (MIT, commit f457f7f). Changes: errors
//! are `FsError`; a spawn takes a program decided in Rust (never a request field);
//! output goes out raw (xterm.js renders it), only title and folder are read here;
//! closing hangs up first (so the shell ends its own jobs) and kills after a grace.

use super::osc::OscScanner;
use crate::error::{FsError, FsErrorCode};
use portable_pty::{Child, CommandBuilder, MasterPty, PtySize, native_pty_system};
use std::collections::HashMap;
use std::io::{Read, Write};
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicBool, AtomicU64, Ordering};
use std::sync::{Arc, Mutex};
use std::thread::{self, JoinHandle};
use std::time::{Duration, Instant};

pub const MAX_DIMENSION: u16 = 500;
pub const MIN_DIMENSION: u16 = 2;
const READ_CHUNK_BYTES: usize = 8192;
/// How long closing waits for the reader thread to see the end of the terminal.
const READER_GRACE: Duration = Duration::from_millis(1000);
/// How long a hung-up shell gets to end (and to hang up its background jobs, which
/// live in process groups of their own) before it is killed.
const HANGUP_GRACE: Duration = Duration::from_millis(1000);

/// What to start: decided by `terminal::TerminalHub`, never by the frontend.
#[derive(Debug, Clone)]
pub struct Launch {
    pub program: PathBuf,
    pub args: Vec<String>,
    pub cwd: PathBuf,
    pub cols: u16,
    pub rows: u16,
    pub env: Vec<(String, String)>,
}

/// One piece of output (or the end) of a session.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Output {
    pub seq: u64,
    pub data: String,
    pub cwd: Option<String>,
    pub title: Option<String>,
    pub exited: bool,
    pub exit_code: Option<i32>,
}

struct PtySession {
    master: Mutex<Option<Box<dyn MasterPty + Send>>>,
    writer: Mutex<Option<Box<dyn Write + Send>>>,
    child: Mutex<Option<Box<dyn Child + Send + Sync>>>,
    child_pid: Option<u32>,
    exit_code: Mutex<Option<i32>>,
    closed: AtomicBool,
    reader_thread: Mutex<Option<JoinHandle<()>>>,
}

fn lock<T>(m: &Mutex<T>) -> std::sync::MutexGuard<'_, T> {
    m.lock().unwrap_or_else(|e| e.into_inner())
}

fn failed(what: &str, err: impl std::fmt::Display) -> FsError {
    FsError::new(
        FsErrorCode::TerminalSpawnFailed,
        format!("{what}: {err}"),
        None,
    )
}

fn closed() -> FsError {
    FsError::new(FsErrorCode::TerminalClosed, "This terminal has ended", None)
}

impl PtySession {
    fn reap_child_exit_code(&self, force: bool) -> Option<i32> {
        let Some(mut child) = lock(&self.child).take() else {
            return *lock(&self.exit_code);
        };
        let status = match child.try_wait() {
            Ok(Some(done)) => Some(done),
            _ => {
                if force {
                    // hang up first: an interactive shell then ends its own jobs,
                    // which live in process groups of their own
                    if let Some(pid) = self.child_pid {
                        signal_process_group(pid, GroupSignal::Hangup);
                    }
                    let deadline = Instant::now() + HANGUP_GRACE;
                    let mut done = None;
                    while Instant::now() < deadline {
                        if let Ok(Some(status)) = child.try_wait() {
                            done = Some(status);
                            break;
                        }
                        thread::sleep(Duration::from_millis(10));
                    }
                    if done.is_none() {
                        if let Some(pid) = self.child_pid {
                            signal_process_group(pid, GroupSignal::Kill);
                        }
                        let _ = child.kill();
                        done = child.wait().ok();
                    }
                    done
                } else {
                    child.wait().ok()
                }
            }
        };
        let code = status.map(|s| s.exit_code() as i32);
        let mut exit = lock(&self.exit_code);
        if exit.is_none() {
            *exit = code;
        }
        *exit
    }

    fn shutdown(&self) -> Option<i32> {
        self.closed.store(true, Ordering::SeqCst);
        // End and reap the child FIRST (review 080 #2): a write that blocks on a full
        // input queue holds the writer lock – waiting for it here would keep the tab,
        // and the app's exit, hanging until the program reads again.
        let child_was_ours = lock(&self.child).is_some();
        if !child_was_ours
            && lock(&self.exit_code).is_none()
            && let Some(pid) = self.child_pid
        {
            // the reader took the child and still waits for it (a shell that closed
            // its terminal but lives): it is not reaped, so the pid is still its own
            signal_process_group(pid, GroupSignal::Hangup);
        }
        let code = self.reap_child_exit_code(true);
        // background jobs live in process groups of their own, and not every shell
        // hangs them up (dash does not): end what is left of the terminal's session
        if let Some(pid) = self.child_pid {
            end_session(pid);
        }
        // no further writes; a writer that is still busy goes with the session
        if let Ok(mut writer) = self.writer.try_lock() {
            let _ = writer.take();
        }
        if let Ok(mut master) = self.master.try_lock() {
            let _ = master.take();
        }
        let handle = lock(&self.reader_thread).take();
        if let Some(handle) = handle
            && handle.thread().id() != thread::current().id()
        {
            // The reader ends when the slave side is closed. A background job that
            // ignores the hang-up can keep it open: wait a moment, kill what is
            // left of the group, and never block on the thread.
            let deadline = Instant::now() + READER_GRACE;
            while !handle.is_finished() && Instant::now() < deadline {
                thread::sleep(Duration::from_millis(10));
            }
            if !handle.is_finished()
                && lock(&self.exit_code).is_none()
                && let Some(pid) = self.child_pid
            {
                signal_process_group(pid, GroupSignal::Kill);
            }
            if handle.is_finished() {
                let _ = handle.join();
            }
        }
        code.or(*lock(&self.exit_code))
    }
}

/// The sessions of this process.
pub struct PtyManager {
    sessions: Mutex<HashMap<String, Arc<PtySession>>>,
    next_id: AtomicU64,
}

impl Default for PtyManager {
    fn default() -> Self {
        Self::new()
    }
}

impl PtyManager {
    pub fn new() -> Self {
        Self {
            sessions: Mutex::new(HashMap::new()),
            next_id: AtomicU64::new(1),
        }
    }

    /// Starts `launch` in a new pseudo-terminal; `on_output` gets every piece of
    /// output and, last, one with `exited`. Returns the session id.
    pub fn spawn<F>(&self, launch: Launch, on_output: F) -> Result<String, FsError>
    where
        F: Fn(Output) + Send + Sync + 'static,
    {
        let size = PtySize {
            rows: clamp_dimension(launch.rows),
            cols: clamp_dimension(launch.cols),
            pixel_width: 0,
            pixel_height: 0,
        };
        let pair = native_pty_system()
            .openpty(size)
            .map_err(|e| failed("Could not open a pseudo-terminal", e))?;

        let mut cmd = CommandBuilder::new(&launch.program);
        cmd.args(&launch.args);
        cmd.cwd(&launch.cwd);
        for (key, value) in &launch.env {
            cmd.env(key, value);
        }
        let mut child = pair
            .slave
            .spawn_command(cmd)
            .map_err(|e| failed("Could not start the shell", e))?;
        // the parent's slave handle must go, or EOF never arrives after the child ends
        drop(pair.slave);

        let child_pid = child.process_id();
        let reader = match pair.master.try_clone_reader() {
            Ok(r) => r,
            Err(e) => {
                cleanup_untracked_child(&mut child, child_pid);
                return Err(failed("Could not read from the pseudo-terminal", e));
            }
        };
        let writer = match pair.master.take_writer() {
            Ok(w) => w,
            Err(e) => {
                cleanup_untracked_child(&mut child, child_pid);
                return Err(failed("Could not write to the pseudo-terminal", e));
            }
        };

        let session_id = format!("pty-{}", self.next_id.fetch_add(1, Ordering::Relaxed));
        let session = Arc::new(PtySession {
            master: Mutex::new(Some(pair.master)),
            writer: Mutex::new(Some(writer)),
            child: Mutex::new(Some(child)),
            child_pid,
            exit_code: Mutex::new(None),
            closed: AtomicBool::new(false),
            reader_thread: Mutex::new(None),
        });

        let for_reader = Arc::clone(&session);
        let handle = thread::Builder::new()
            .name(format!("fnf-{session_id}"))
            .spawn(move || run_reader_loop(for_reader, reader, on_output))
            .map_err(|e| {
                session.shutdown();
                failed("Could not start the reader thread", e)
            })?;
        *lock(&session.reader_thread) = Some(handle);
        lock(&self.sessions).insert(session_id.clone(), session);
        Ok(session_id)
    }

    pub fn write_input(&self, session_id: &str, data: &[u8]) -> Result<(), FsError> {
        let session = self.get(session_id)?;
        let mut guard = lock(&session.writer);
        let writer = guard.as_mut().ok_or_else(closed)?;
        // a write error means the shell is gone
        writer
            .write_all(data)
            .and_then(|()| writer.flush())
            .map_err(|_| closed())
    }

    pub fn resize(&self, session_id: &str, cols: u16, rows: u16) -> Result<(), FsError> {
        if cols < MIN_DIMENSION || rows < MIN_DIMENSION {
            return Err(FsError::new(
                FsErrorCode::TerminalInvalidInput,
                "The terminal is too small",
                None,
            ));
        }
        let session = self.get(session_id)?;
        let guard = lock(&session.master);
        let master = guard.as_ref().ok_or_else(closed)?;
        master
            .resize(PtySize {
                rows: rows.min(MAX_DIMENSION),
                cols: cols.min(MAX_DIMENSION),
                pixel_width: 0,
                pixel_height: 0,
            })
            .map_err(|_| closed())
    }

    /// Ends a session: the shell is hung up, killed if it stays, and reaped. An
    /// unknown id is a session that is closed already.
    pub fn close(&self, session_id: &str) -> Option<i32> {
        let removed = lock(&self.sessions).remove(session_id);
        removed.and_then(|session| session.shutdown())
    }

    /// Ends every session (app exit, design 080 E8).
    pub fn close_all(&self) {
        let drained: Vec<Arc<PtySession>> = lock(&self.sessions).drain().map(|(_, s)| s).collect();
        for session in drained {
            let _ = session.shutdown();
        }
    }

    pub fn contains(&self, session_id: &str) -> bool {
        lock(&self.sessions).contains_key(session_id)
    }

    pub fn count(&self) -> usize {
        lock(&self.sessions).len()
    }

    #[cfg(test)]
    pub fn pid(&self, session_id: &str) -> Option<u32> {
        lock(&self.sessions)
            .get(session_id)
            .and_then(|s| s.child_pid)
    }

    fn get(&self, session_id: &str) -> Result<Arc<PtySession>, FsError> {
        lock(&self.sessions)
            .get(session_id)
            .cloned()
            .ok_or_else(closed)
    }
}

impl Drop for PtyManager {
    fn drop(&mut self) {
        self.close_all();
    }
}

fn cleanup_untracked_child(child: &mut Box<dyn Child + Send + Sync>, pid: Option<u32>) {
    if let Some(pid) = pid {
        signal_process_group(pid, GroupSignal::Kill);
    }
    let _ = child.kill();
    let _ = child.wait();
}

#[derive(Debug, Clone, Copy)]
enum GroupSignal {
    Hangup,
    Kill,
}

/// Signals the process group of the PTY child (it is session and group leader,
/// so pgid == pid); falls back to the process when the group is gone.
#[cfg(unix)]
fn signal_process_group(pid: u32, signal: GroupSignal) -> bool {
    if pid == 0 || pid > i32::MAX as u32 {
        return false;
    }
    let sig = match signal {
        GroupSignal::Hangup => libc::SIGHUP,
        GroupSignal::Kill => libc::SIGKILL,
    };
    let raw = pid as libc::pid_t;
    // SAFETY: `raw` is strictly positive and fits in `pid_t`; `-raw` addresses
    // exactly the child's process group, never group 0 or every process.
    if unsafe { libc::kill(-raw, sig) } == 0 {
        return true;
    }
    // SAFETY: `raw` is a validated positive pid.
    unsafe { libc::kill(raw, sig) == 0 }
}

#[cfg(not(unix))]
fn signal_process_group(_pid: u32, _signal: GroupSignal) -> bool {
    false
}

/// How long the rest of a closed terminal's session gets after the hang-up.
const SESSION_GRACE: Duration = Duration::from_millis(500);

/// Ends every process still in the session of the PTY child (session id = its
/// pid): hang-up first, kill after a grace. The id cannot be reused while a
/// member of the session lives, so only the terminal's own processes are hit.
fn end_session(sid: u32) {
    let members = session_members(sid);
    if members.is_empty() {
        return;
    }
    for &pid in &members {
        signal_pid(pid, GroupSignal::Hangup);
    }
    let deadline = Instant::now() + SESSION_GRACE;
    while Instant::now() < deadline && !session_members(sid).is_empty() {
        thread::sleep(Duration::from_millis(10));
    }
    for pid in session_members(sid) {
        signal_pid(pid, GroupSignal::Kill);
    }
}

#[cfg(unix)]
fn signal_pid(pid: u32, signal: GroupSignal) {
    if pid == 0 || pid > i32::MAX as u32 || pid == std::process::id() {
        return;
    }
    let sig = match signal {
        GroupSignal::Hangup => libc::SIGHUP,
        GroupSignal::Kill => libc::SIGKILL,
    };
    // SAFETY: a validated, strictly positive pid that is not this process.
    unsafe {
        libc::kill(pid as libc::pid_t, sig);
    }
}

/// The live processes whose session id is `sid` (never this process).
#[cfg(target_os = "linux")]
fn session_members(sid: u32) -> Vec<u32> {
    if sid == 0 {
        return Vec::new();
    }
    let me = std::process::id();
    let Ok(entries) = std::fs::read_dir("/proc") else {
        return Vec::new();
    };
    entries
        .flatten()
        .filter_map(|e| e.file_name().to_str()?.parse::<u32>().ok())
        .filter(|&pid| pid != me)
        .filter(|&pid| {
            // `pid (comm) state ppid pgrp session …` – comm may hold blanks and ')'
            let Ok(stat) = std::fs::read_to_string(format!("/proc/{pid}/stat")) else {
                return false;
            };
            let Some(rest) = stat.rfind(')').map(|i| &stat[i + 1..]) else {
                return false;
            };
            let fields: Vec<&str> = rest.split_whitespace().collect();
            // a zombie is gone already, it only waits for its parent
            fields.first() != Some(&"Z") && fields.get(3).and_then(|f| f.parse().ok()) == Some(sid)
        })
        .collect()
}

#[cfg(target_os = "macos")]
fn session_members(sid: u32) -> Vec<u32> {
    if sid == 0 || sid > i32::MAX as u32 {
        return Vec::new();
    }
    let me = std::process::id();
    let mut pids: Vec<libc::pid_t> = vec![0; 4096];
    loop {
        let bytes = (pids.len() * std::mem::size_of::<libc::pid_t>()) as libc::c_int;
        // SAFETY: the buffer is valid for `bytes` bytes; the call writes at most that.
        let n = unsafe { libc::proc_listallpids(pids.as_mut_ptr().cast(), bytes) };
        if n < 0 {
            return Vec::new();
        }
        let n = n as usize;
        if n < pids.len() || pids.len() >= 1 << 20 {
            pids.truncate(n.min(pids.len()));
            break;
        }
        pids = vec![0; pids.len() * 2];
    }
    pids.into_iter()
        .filter(|&pid| pid > 0 && pid as u32 != me)
        // SAFETY: getsid only reads the session id of a positive pid.
        .filter(|&pid| unsafe { libc::getsid(pid) } == sid as libc::pid_t)
        .map(|pid| pid as u32)
        .collect()
}

#[cfg(not(any(target_os = "linux", target_os = "macos")))]
fn session_members(_sid: u32) -> Vec<u32> {
    Vec::new()
}

#[cfg(not(unix))]
fn signal_pid(_pid: u32, _signal: GroupSignal) {}

fn run_reader_loop<F>(session: Arc<PtySession>, mut reader: Box<dyn Read + Send>, on_output: F)
where
    F: Fn(Output) + Send + Sync + 'static,
{
    let mut scanner = OscScanner::default();
    let mut buf = vec![0u8; READ_CHUNK_BYTES];
    let mut pending = Vec::new();
    let mut seq = 0u64;
    let mut emit = |data: String, scanner: &mut OscScanner| {
        let found = scanner.feed(&data);
        seq += 1;
        on_output(Output {
            seq,
            data,
            cwd: found.cwd,
            title: found.title,
            exited: false,
            exit_code: None,
        });
        seq
    };

    loop {
        match reader.read(&mut buf) {
            Ok(0) => break,
            Ok(n) => {
                pending.extend_from_slice(&buf[..n]);
                let data = drain_valid_utf8(&mut pending);
                if !data.is_empty() {
                    emit(data, &mut scanner);
                }
            }
            // EIO is what macOS/Linux report once the slave side is closed
            Err(_) => break,
        }
    }
    if !pending.is_empty() {
        let data = String::from_utf8_lossy(&pending).into_owned();
        emit(data, &mut scanner);
    }
    let last = seq;

    let exit_code = if session.closed.load(Ordering::SeqCst) {
        *lock(&session.exit_code)
    } else {
        session.reap_child_exit_code(false)
    };
    on_output(Output {
        seq: last + 1,
        data: String::new(),
        cwd: None,
        title: None,
        exited: true,
        exit_code,
    });
}

/// The valid UTF-8 at the front of `pending`; an incomplete character at the end
/// stays for the next read, invalid bytes become U+FFFD.
fn drain_valid_utf8(pending: &mut Vec<u8>) -> String {
    let mut out = String::new();
    let mut offset = 0usize;
    while offset < pending.len() {
        match std::str::from_utf8(&pending[offset..]) {
            Ok(valid) => {
                out.push_str(valid);
                offset = pending.len();
            }
            Err(err) => {
                let valid_len = err.valid_up_to();
                if valid_len > 0
                    && let Ok(valid) = std::str::from_utf8(&pending[offset..offset + valid_len])
                {
                    out.push_str(valid);
                }
                offset += valid_len;
                match err.error_len() {
                    Some(invalid_len) => {
                        out.push('\u{FFFD}');
                        offset += invalid_len;
                    }
                    None => break,
                }
            }
        }
    }
    if offset > 0 {
        pending.drain(..offset);
    }
    out
}

fn clamp_dimension(value: u16) -> u16 {
    value.clamp(MIN_DIMENSION, MAX_DIMENSION)
}

/// The folder a shell starts in: an existing local folder.
pub fn check_dir(path: &Path) -> Result<(), FsError> {
    let meta = std::fs::metadata(path).map_err(|e| FsError::from_io(&e, path))?;
    if meta.is_dir() {
        Ok(())
    } else {
        Err(FsError::new(
            FsErrorCode::NotADirectory,
            "Not a folder",
            Some(path),
        ))
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn keeps_a_split_multibyte_character_for_the_next_read() {
        let mut buf = vec![b'o', b'k', 0xE2, 0x82];
        assert_eq!(drain_valid_utf8(&mut buf), "ok");
        assert_eq!(buf, vec![0xE2, 0x82]);
        buf.extend_from_slice(&[0xAC, b'!']);
        assert_eq!(drain_valid_utf8(&mut buf), "€!");
        assert!(buf.is_empty());
    }

    #[test]
    fn invalid_bytes_become_replacement_characters() {
        let mut buf = vec![b'a', 0xFF, b'b'];
        assert_eq!(drain_valid_utf8(&mut buf), "a\u{FFFD}b");
    }

    #[test]
    fn unknown_sessions_are_closed_sessions() {
        let manager = PtyManager::new();
        assert_eq!(
            manager.write_input("pty-9", b"x").unwrap_err().code,
            FsErrorCode::TerminalClosed
        );
        assert_eq!(
            manager.resize("pty-9", 80, 1).unwrap_err().code,
            FsErrorCode::TerminalInvalidInput
        );
        assert_eq!(manager.close("pty-9"), None);
    }
}
