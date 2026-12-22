//! `brew install <formula>`: the one way the app installs a program (design 082 E2,
//! design 083 E-a).
//!
//! - The formula is a constant of [`Formula`] – never a string from outside.
//! - `brew` is the path the caller resolved from Homebrew's known places, never from the
//!   `PATH`.
//! - No shell, standard input closed, own process group. The environment is the user's
//!   start environment; no `HOMEBREW_*` variable is added.
//! - Never two runs at once ([`BrewLock`], which Mole's cleanup holds too – it deletes
//!   Homebrew's downloads and lock files). Nothing here updates or removes a program.
//! - Output is foreign text: cleaned lines to the caller, never logged.

use super::Control;
use super::watched::{self, Ended, Watched};
use crate::error::{FsError, FsErrorCode};
use crate::platform::process::spawn_group;
use crate::tools::spawn_error;
use std::path::{Path, PathBuf};
use std::process::Command;
use std::sync::Arc;
use std::sync::atomic::{AtomicBool, Ordering};
use std::time::Duration;

/// What the app can install.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Formula {
    Mole,
    Exiftool,
}

impl Formula {
    pub const fn name(self) -> &'static str {
        match self {
            Formula::Mole => "mole",
            Formula::Exiftool => "exiftool",
        }
    }
}

const MOLE: [&str; 2] = ["install", Formula::Mole.name()];
const EXIFTOOL: [&str; 2] = ["install", Formula::Exiftool.name()];

/// The arguments of `brew`: fixed.
pub const fn args(formula: Formula) -> &'static [&'static str] {
    match formula {
        Formula::Mole => &MOLE,
        Formula::Exiftool => &EXIFTOOL,
    }
}

/// What an installation needs: resolved by Rust when the job runs.
#[derive(Debug, Clone)]
pub struct BrewEnv {
    /// `brew` at one of its known places.
    pub brew: Option<PathBuf>,
    /// The start environment (login `PATH`, locale).
    pub env: Vec<(String, String)>,
    /// A run without any output for this long is ended.
    pub silence_limit: Duration,
}

/// One per app: whether something works on Homebrew – an installation or a Mole cleanup.
#[derive(Debug, Clone, Default)]
pub struct BrewLock(Arc<AtomicBool>);

/// The running installation or cleanup; dropping it lets the next one start.
#[derive(Debug)]
pub struct BrewRunning(Arc<AtomicBool>);

impl Drop for BrewRunning {
    fn drop(&mut self) {
        self.0.store(false, Ordering::SeqCst);
    }
}

fn busy() -> FsError {
    FsError::new(
        FsErrorCode::BrewBusy,
        "An installation through Homebrew or a Mole cleanup is running",
        None,
    )
}

/// The error of a run that Homebrew ended without success.
pub fn failure() -> FsError {
    FsError::new(FsErrorCode::BrewFailed, "Homebrew reported an error", None)
}

impl BrewLock {
    /// Whether an installation could start now – not binding, [`BrewLock::acquire`] decides.
    pub fn check(&self) -> Result<(), FsError> {
        if self.0.load(Ordering::SeqCst) {
            return Err(busy());
        }
        Ok(())
    }

    pub fn acquire(&self) -> Result<BrewRunning, FsError> {
        self.0
            .compare_exchange(false, true, Ordering::SeqCst, Ordering::SeqCst)
            .map(|_| BrewRunning(self.0.clone()))
            .map_err(|_| busy())
    }
}

/// Runs `brew install <formula>` and blocks until it has ended. The lines go to `out`
/// while it runs. An error only when it did not run; how it ended is in [`Ended`].
pub fn install(
    formula: Formula,
    brew: &Path,
    env: &[(String, String)],
    silence_limit: Duration,
    lock: &BrewLock,
    control: &Control,
    out: &mut dyn Watched,
) -> Result<Ended, FsError> {
    // held until the whole process group is gone
    let _running = lock.acquire()?;
    let mut cmd = Command::new(brew);
    cmd.args(args(formula)).current_dir("/");
    for (k, v) in watched::child_env(env) {
        cmd.env(k, v);
    }
    // stdin = null, stdout/stderr piped, own process group
    let child = spawn_group(cmd).map_err(|e| spawn_error(&e, "brew"))?;
    Ok(watched::watch(child, silence_limit, 0, control, out))
}
