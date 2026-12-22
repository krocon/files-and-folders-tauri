//! Starting ExifTool (design 083 E-l). [`command`] is the only place that builds the
//! process: `-config ""` first, a cleared environment with a short list of names and an
//! empty folder of our own as home and working folder. Every run is bounded in time and
//! output, has its own process group and is known to [`Running`] until it is reaped.
//! Nothing ExifTool prints is logged.

use super::args;
use super::parse::{self, FileMeta, MAX_OUTPUT_BYTES, MetaState};
use crate::error::{FsError, FsErrorCode};
use crate::jobs::download::next_block;
use crate::platform::process::{GroupChild, spawn_group};
use std::collections::HashMap;
use std::fs;
use std::io::{self, Read, Write};
use std::path::{Path, PathBuf};
use std::process::Command;
use std::sync::atomic::{AtomicBool, Ordering};
use std::sync::{Arc, Mutex, MutexGuard, PoisonError, mpsc};
use std::time::{Duration, Instant};

/// Files of one start.
pub const PORTION: usize = 40;
/// From SIGTERM to SIGKILL.
const GRACE: Duration = Duration::from_millis(500);
/// Waiting for the end of the output after the process ended (something it started may
/// hold the pipe).
const LINGER: Duration = Duration::from_secs(1);
/// Waiting for a killed process (stuck on a dead network drive it does not end).
const REAP: Duration = Duration::from_secs(2);
const BLOCK: usize = 64 * 1024;

/// What a run needs from the app.
#[derive(Debug, Clone, Default)]
pub struct ToolEnv {
    /// For the hub: the setting `metadata.exiftoolPath`, `None` = search `path_dirs`.
    /// For [`read`]: the program that was found and checked.
    pub program: Option<PathBuf>,
    /// The folders of the start `PATH` (only absolute ones are used).
    pub path_dirs: Vec<PathBuf>,
    /// Of these pairs only `LANG` and `LC_*` are taken.
    pub locale: Vec<(String, String)>,
    /// An empty folder of our own: `HOME`, `EXIFTOOL_HOME` and working folder.
    pub home: PathBuf,
    /// Where argument files are written – not inside `home`.
    pub args_dir: PathBuf,
}

/// Time and output bounds of reading.
#[derive(Debug, Clone, Copy)]
pub struct Limits {
    pub portion_timeout: Duration,
    /// Added to `portion_timeout` for every file.
    pub per_file: Duration,
    pub single_timeout: Duration,
    pub portion_output: usize,
    pub single_output: usize,
}

impl Default for Limits {
    fn default() -> Self {
        Self {
            portion_timeout: Duration::from_secs(20),
            per_file: Duration::from_secs(1),
            single_timeout: Duration::from_secs(10),
            portion_output: MAX_OUTPUT_BYTES,
            single_output: 4 * 1024 * 1024,
        }
    }
}

/// The process of a run, without any of its arguments but `-config ""`.
pub fn command(program: &Path, env: &ToolEnv) -> Command {
    let mut cmd = Command::new(program);
    cmd.args(args::CONFIG)
        .env_clear()
        .current_dir(&env.home)
        .env("EXIFTOOL_HOME", &env.home)
        .env("HOME", &env.home);
    let path = std::env::join_paths(env.path_dirs.iter().filter(|d| d.is_absolute()));
    cmd.env("PATH", path.unwrap_or_default());
    for (k, v) in &env.locale {
        if k == "LANG" || k.starts_with("LC_") {
            cmd.env(k, v);
        }
    }
    let mut inherited = vec!["TMPDIR"];
    if cfg!(windows) {
        inherited.extend(["SystemRoot", "SystemDrive", "TEMP", "TMP"]);
    }
    for k in inherited {
        if let Some(v) = std::env::var_os(k) {
            cmd.env(k, v);
        }
    }
    cmd
}

fn failed(message: &str) -> FsError {
    FsError::new(FsErrorCode::MetadataFailed, message, None)
}

fn create_private(dir: &Path) -> io::Result<()> {
    let mut b = fs::DirBuilder::new();
    b.recursive(true);
    #[cfg(unix)]
    {
        use std::os::unix::fs::DirBuilderExt;
        b.mode(0o700);
    }
    b.create(dir)
}

/// The two folders of a run exist and the home folder is empty – ExifTool would read a
/// configuration from it.
fn prepare(env: &ToolEnv) -> Result<(), FsError> {
    if !env.home.is_absolute() || !env.args_dir.is_absolute() {
        return Err(failed("The folders for ExifTool are not absolute"));
    }
    create_private(&env.home)
        .and_then(|()| create_private(&env.args_dir))
        .map_err(|_| failed("The folders for ExifTool cannot be created"))?;
    let empty = fs::read_dir(&env.home).is_ok_and(|mut entries| entries.next().is_none());
    if !empty {
        return Err(failed(
            "The folder ExifTool starts in is not empty – nothing is started",
        ));
    }
    Ok(())
}

type Shared = Arc<Mutex<GroupChild>>;

fn lock<T>(m: &Mutex<T>) -> MutexGuard<'_, T> {
    m.lock().unwrap_or_else(PoisonError::into_inner)
}

#[derive(Default)]
struct Children {
    closed: bool,
    next: u64,
    live: HashMap<u64, Shared>,
}

/// The process groups that are running, so that the end of the app can kill them.
#[derive(Default)]
pub struct Running(Mutex<Children>);

impl Running {
    /// Kills everything that runs; nothing is started afterwards.
    pub fn shutdown(&self) {
        let mut all = lock(&self.0);
        all.closed = true;
        for child in all.live.values() {
            lock(child).kill();
        }
    }

    pub fn is_closed(&self) -> bool {
        lock(&self.0).closed
    }

    /// Starts and registers in one step, so `shutdown` misses nothing. `None` after it.
    fn spawn(&self, cmd: Command) -> io::Result<Option<Registered<'_>>> {
        let mut all = lock(&self.0);
        if all.closed {
            return Ok(None);
        }
        let child = Arc::new(Mutex::new(spawn_group(cmd)?));
        all.next += 1;
        let id = all.next;
        all.live.insert(id, child.clone());
        Ok(Some(Registered {
            running: self,
            id,
            child,
        }))
    }
}

/// A registered child. Dropping it ends the whole group, reaps the child and removes it.
struct Registered<'a> {
    running: &'a Running,
    id: u64,
    child: Shared,
}

impl Registered<'_> {
    /// `Some` once it ended; the code is `None` after a signal.
    fn exited(&self) -> Option<Option<i32>> {
        let status = lock(&self.child).child.try_wait().ok()??;
        Some(status.code())
    }

    fn wait_for(&self, limit: Duration) -> bool {
        let deadline = Instant::now() + limit;
        loop {
            if self.exited().is_some() {
                return true;
            }
            if Instant::now() >= deadline {
                return false;
            }
            std::thread::sleep(Duration::from_millis(10));
        }
    }

    /// SIGTERM, a moment, then SIGKILL (the drop).
    fn terminate(self) {
        lock(&self.child).terminate();
        self.wait_for(GRACE);
    }
}

impl Drop for Registered<'_> {
    fn drop(&mut self) {
        lock(&self.child).kill();
        let reaped = self.wait_for(REAP);
        // out of the registry first: `shutdown` must never wait for the reaper's lock
        lock(&self.running.0).live.remove(&self.id);
        if !reaped {
            // cannot be waited for now: a thread does, so no zombie stays behind
            let child = self.child.clone();
            let _ = std::thread::Builder::new()
                .name("fnf-metadata-reap".into())
                .spawn(move || {
                    let _ = lock(&child).child.wait();
                });
        }
    }
}

pub(super) enum Outcome {
    /// The process ended by itself (ExifTool's status 1 only says that a file failed).
    Done { stdout: Vec<u8>, code: Option<i32> },
    /// Too long or too much output.
    Limit,
    /// Cancelled, or the app ends.
    Stopped,
}

/// The pipe in blocks; `None` = its end. Reads on after the receiver is gone, so the
/// writer is not killed by SIGPIPE before we do it.
fn reader(mut pipe: impl Read + Send + 'static, tx: mpsc::SyncSender<Option<Vec<u8>>>) {
    let _ = std::thread::Builder::new()
        .name("fnf-metadata-out".into())
        .spawn(move || {
            let mut buf = vec![0u8; BLOCK];
            let mut wanted = true;
            loop {
                match pipe.read(&mut buf) {
                    Ok(0) | Err(_) => break,
                    Ok(n) => wanted = wanted && tx.send(Some(buf[..n].to_vec())).is_ok(),
                }
            }
            let _ = tx.send(None);
        });
}

/// Runs a command of [`command`] to its end, within the bounds.
pub(super) fn execute(
    cmd: Command,
    env: &ToolEnv,
    max_output: usize,
    timeout: Duration,
    cancel: &AtomicBool,
    running: &Running,
) -> Result<Outcome, FsError> {
    prepare(env)?;
    let stopped = || cancel.load(Ordering::SeqCst) || running.is_closed();
    if stopped() {
        return Ok(Outcome::Stopped);
    }
    let spawned = running
        .spawn(cmd)
        .map_err(|e| failed(&format!("ExifTool cannot be started ({})", e.kind())))?;
    let Some(child) = spawned else {
        return Ok(Outcome::Stopped);
    };
    let (tx, rx) = mpsc::sync_channel(16);
    {
        let mut g = lock(&child.child);
        if let Some(out) = g.child.stdout.take() {
            reader(out, tx);
        }
        // drained and thrown away: it names files
        if let Some(mut err) = g.child.stderr.take() {
            let _ = std::thread::Builder::new()
                .name("fnf-metadata-err".into())
                .spawn(move || io::copy(&mut err, &mut io::sink()));
        }
    }
    let deadline = Instant::now() + timeout;
    let mut stdout = Vec::new();
    let mut eof = false;
    let mut exit: Option<(Instant, Option<i32>)> = None;
    let code = loop {
        if stopped() {
            child.terminate();
            return Ok(Outcome::Stopped);
        }
        if Instant::now() >= deadline {
            child.terminate();
            return Ok(Outcome::Limit);
        }
        match next_block(&rx) {
            Some(Some(bytes)) => stdout.extend(bytes),
            Some(None) => eof = true,
            None => {}
        }
        if stdout.len() > max_output {
            child.terminate();
            return Ok(Outcome::Limit);
        }
        if exit.is_none() {
            exit = child.exited().map(|code| (Instant::now(), code));
        }
        if let Some((at, code)) = exit
            && (eof || at.elapsed() >= LINGER)
        {
            break code;
        }
    };
    // whatever is left of the group ends here
    drop(child);
    // `shutdown` may have ended it between two looks: then the output is not complete
    if stopped() {
        return Ok(Outcome::Stopped);
    }
    Ok(Outcome::Done { stdout, code })
}

/// The argument file of one run; removed when dropped.
struct ArgFile(PathBuf);

impl ArgFile {
    fn write(dir: &Path, files: &[(usize, String)]) -> Result<Self, FsError> {
        let path = dir.join(format!("args-{}", crate::shell::env::new_marker()));
        let mut options = fs::OpenOptions::new();
        options.write(true).create_new(true);
        #[cfg(unix)]
        {
            use std::os::unix::fs::OpenOptionsExt;
            options.mode(0o600);
        }
        let cannot = |_| failed("The argument file for ExifTool cannot be written");
        let mut file = options.open(&path).map_err(cannot)?;
        let guard = Self(path);
        let mut lines = String::new();
        for (_, name) in files {
            lines.push_str(name);
            lines.push('\n');
        }
        file.write_all(lines.as_bytes()).map_err(cannot)?;
        Ok(guard)
    }

    fn path(&self) -> &Path {
        &self.0
    }
}

impl Drop for ArgFile {
    fn drop(&mut self) {
        let _ = fs::remove_file(&self.0);
    }
}

/// A path ExifTool can be given: one line of the argument file that cannot be read as an
/// option or a comment, and not a name ending in `|` – ExifTool before 12.38 ran such a
/// name as a command (CVE-2022-23935); the version check is the first barrier, this is
/// the second.
pub(super) fn line_of(path: &Path) -> Option<&str> {
    path.to_str()
        .filter(|p| path.is_absolute() && !p.contains(['\n', '\r']) && !p.trim_end().ends_with('|'))
}

/// What one start for some files came to.
enum Portion {
    Read,
    /// A bound was hit or the output broke off: nothing was taken over.
    Broken,
    Stopped,
}

struct Reading<'a> {
    program: &'a Path,
    env: &'a ToolEnv,
    cancel: &'a AtomicBool,
    running: &'a Running,
    out: Vec<FileMeta>,
}

impl Reading<'_> {
    fn portion(
        &mut self,
        files: &[(usize, String)],
        max_output: usize,
        timeout: Duration,
    ) -> Result<Portion, FsError> {
        prepare(self.env)?;
        let argfile = ArgFile::write(&self.env.args_dir, files)?;
        let mut cmd = command(self.program, self.env);
        cmd.args(args::READ);
        cmd.arg(args::ARGFILE).arg(argfile.path());
        let outcome = execute(
            cmd,
            self.env,
            max_output,
            timeout,
            self.cancel,
            self.running,
        )?;
        Ok(match outcome {
            Outcome::Done { stdout, code } => {
                let asked: Vec<String> = files.iter().map(|f| f.1.clone()).collect();
                let metas = parse::parse_complete(&stdout, &asked).or_else(|| {
                    // no file could be read: ExifTool prints nothing and ends with 1
                    (stdout.is_empty() && matches!(code, Some(0 | 1)))
                        .then(|| vec![empty(MetaState::Unreadable); files.len()])
                });
                match metas {
                    Some(metas) => {
                        for ((at, _), meta) in files.iter().zip(metas) {
                            self.out[*at] = meta;
                        }
                        Portion::Read
                    }
                    None => Portion::Broken,
                }
            }
            Outcome::Limit => Portion::Broken,
            Outcome::Stopped => Portion::Stopped,
        })
    }
}

fn empty(state: MetaState) -> FileMeta {
    FileMeta {
        state,
        tags: Vec::new(),
    }
}

/// Reads `files` with the checked program of `env`: one entry per file, in order. What
/// was not read because of a cancel (or the end of the app) is `Skipped`, as is a path
/// that does not fit a line.
pub fn read(
    env: &ToolEnv,
    files: &[PathBuf],
    cancel: &AtomicBool,
    running: &Running,
) -> Result<Vec<FileMeta>, FsError> {
    read_with(env, files, cancel, running, &Limits::default())
}

/// [`read`] with other bounds.
pub fn read_with(
    env: &ToolEnv,
    files: &[PathBuf],
    cancel: &AtomicBool,
    running: &Running,
    limits: &Limits,
) -> Result<Vec<FileMeta>, FsError> {
    let program = env.program.as_deref().ok_or_else(|| {
        FsError::new(
            FsErrorCode::MetadataToolMissing,
            "ExifTool was not found",
            None,
        )
    })?;
    let lines: Vec<(usize, String)> = files
        .iter()
        .enumerate()
        .filter_map(|(at, p)| Some((at, line_of(p)?.to_string())))
        .collect();
    let mut reading = Reading {
        program,
        env,
        cancel,
        running,
        out: vec![empty(MetaState::Skipped); files.len()],
    };
    // one file asked for: there is nothing to tell apart, so no portion before the single run
    if let ([_], [(at, _)]) = (files, &lines[..]) {
        if let Portion::Broken =
            reading.portion(&lines, limits.single_output, limits.single_timeout)?
        {
            reading.out[*at] = empty(MetaState::Unreadable);
        }
        return Ok(reading.out);
    }
    'all: for chunk in lines.chunks(PORTION) {
        let timeout = limits.portion_timeout + limits.per_file * chunk.len() as u32;
        match reading.portion(chunk, limits.portion_output, timeout)? {
            Portion::Read => {}
            Portion::Stopped => break,
            // one file spoils the portion: each one on its own
            Portion::Broken => {
                for one in chunk.chunks(1) {
                    match reading.portion(one, limits.single_output, limits.single_timeout)? {
                        Portion::Read => {}
                        Portion::Broken => reading.out[one[0].0] = empty(MetaState::Unreadable),
                        Portion::Stopped => break 'all,
                    }
                }
            }
        }
    }
    Ok(reading.out)
}
