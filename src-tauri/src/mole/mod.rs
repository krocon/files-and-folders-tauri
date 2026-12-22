//! Mole (design 082): a front end for the cleaner `mo clean` on macOS. Pure logic, no
//! Tauri – finding the programs, reading the preview, writing Mole's whitelist. The
//! processes run as jobs (`jobs/mole.rs`), the commands are in `commands/mole.rs`.

pub mod locate;
pub mod preview;
pub mod whitelist;

use crate::error::{FsError, FsErrorCode};
use preview::{Report, System};
use serde::{Deserialize, Serialize};
use std::path::PathBuf;
use std::sync::{Arc, Mutex, MutexGuard};
use std::time::Duration;

/// What a job needs to run Mole: resolved by Rust when the job starts – nothing of it
/// comes from the frontend.
#[derive(Debug, Clone)]
pub struct MoleEnv {
    /// Mole is driven on macOS only (tests switch it on elsewhere).
    pub supported: bool,
    pub mole: Option<PathBuf>,
    pub brew: Option<PathBuf>,
    /// The start environment (login `PATH`, locale).
    pub env: Vec<(String, String)>,
    pub home: PathBuf,
    /// `~/.config/mole/clean-list.txt`
    pub list_file: PathBuf,
    /// `~/.config/mole/whitelist`
    pub whitelist_file: PathBuf,
    /// A run without any output for this long is ended.
    pub silence_limit: Duration,
}

pub type EnvProvider = Arc<dyn Fn() -> MoleEnv + Send + Sync>;

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub enum MoleOp {
    Preview,
    Clean,
    Install,
}

#[derive(Default)]
struct Inner {
    provider: Option<EnvProvider>,
    last: Option<Report>,
    running: Option<MoleOp>,
}

/// One per app: the last preview (in memory only) and which Mole job runs – never two
/// at a time (design 082 E9).
#[derive(Default)]
pub struct MoleHub {
    inner: Mutex<Inner>,
}

/// A running Mole job; dropping it lets the next one start.
pub struct Running {
    hub: Arc<MoleHub>,
}

impl Drop for Running {
    fn drop(&mut self) {
        self.hub.lock().running = None;
    }
}

impl MoleHub {
    pub fn new() -> Arc<Self> {
        Arc::new(Self::default())
    }

    fn lock(&self) -> MutexGuard<'_, Inner> {
        self.inner.lock().unwrap_or_else(|e| e.into_inner())
    }

    pub fn set_env(&self, provider: EnvProvider) {
        self.lock().provider = Some(provider);
    }

    /// Resolves programs and environment now (may block for the login shell, design 061).
    pub fn env(&self) -> Option<MoleEnv> {
        let provider = self.lock().provider.clone();
        provider.map(|p| p())
    }

    /// Whether `op` could start now – not binding, [`MoleHub::begin`] decides.
    pub fn check(&self, op: MoleOp) -> Result<(), FsError> {
        Self::admit(&self.lock(), op)
    }

    fn admit(inner: &Inner, op: MoleOp) -> Result<(), FsError> {
        let refuse = |code, message: &str| Err(FsError::new(code, message, None));
        if inner.running.is_some() {
            return refuse(FsErrorCode::MoleBusy, "Mole is running already");
        }
        if op != MoleOp::Clean {
            return Ok(());
        }
        // the real run deletes for good: only after a preview that said, in so many
        // words, that system caches are left alone (design 082 E11)
        match inner.last.as_ref().map(|r| r.system) {
            None => refuse(FsErrorCode::MoleNoPreview, "No preview yet"),
            Some(System::Skipped) => Ok(()),
            Some(_) => refuse(
                FsErrorCode::MoleAdminSession,
                "Mole may have administrator access",
            ),
        }
    }

    /// Starts `op`: from now until the guard is dropped no other Mole job runs.
    pub fn begin(self: &Arc<Self>, op: MoleOp) -> Result<Running, FsError> {
        let mut inner = self.lock();
        Self::admit(&inner, op)?;
        inner.running = Some(op);
        Ok(Running {
            hub: Arc::clone(self),
        })
    }

    pub fn store(&self, report: Report) {
        self.lock().last = Some(report);
    }

    /// After a cleanup the preview no longer describes the disk.
    pub fn forget(&self) {
        self.lock().last = None;
    }

    pub fn last(&self) -> Option<Report> {
        self.lock().last.clone()
    }

    pub fn running(&self) -> Option<MoleOp> {
        self.lock().running
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn report(system: System) -> Report {
        Report {
            system,
            ..Report::default()
        }
    }

    fn code<T>(r: Result<T, FsError>) -> Option<FsErrorCode> {
        r.err().map(|e| e.code)
    }

    #[test]
    fn only_one_job_at_a_time() {
        let hub = MoleHub::new();
        let first = hub.begin(MoleOp::Preview).ok().unwrap();
        assert_eq!(hub.running(), Some(MoleOp::Preview));
        assert_eq!(
            code(hub.begin(MoleOp::Install)),
            Some(FsErrorCode::MoleBusy)
        );
        assert_eq!(
            code(hub.check(MoleOp::Preview)),
            Some(FsErrorCode::MoleBusy)
        );
        drop(first);
        assert_eq!(hub.running(), None);
        assert!(hub.begin(MoleOp::Install).is_ok());
    }

    #[test]
    fn a_cleanup_needs_a_preview_that_skipped_the_system() {
        let hub = MoleHub::new();
        assert_eq!(
            code(hub.check(MoleOp::Clean)),
            Some(FsErrorCode::MoleNoPreview)
        );
        assert_eq!(
            code(hub.begin(MoleOp::Clean)),
            Some(FsErrorCode::MoleNoPreview)
        );
        for system in [System::Included, System::Unknown] {
            hub.store(report(system));
            assert_eq!(
                code(hub.check(MoleOp::Clean)),
                Some(FsErrorCode::MoleAdminSession)
            );
            assert_eq!(
                code(hub.begin(MoleOp::Clean)),
                Some(FsErrorCode::MoleAdminSession)
            );
            assert_eq!(hub.running(), None, "a refused job does not block the next");
        }
        hub.store(report(System::Skipped));
        assert!(hub.check(MoleOp::Clean).is_ok());
        let run = hub.begin(MoleOp::Clean).ok().unwrap();
        drop(run);
        hub.forget();
        assert_eq!(
            code(hub.check(MoleOp::Clean)),
            Some(FsErrorCode::MoleNoPreview)
        );
    }

    #[test]
    fn preview_and_install_need_nothing() {
        let hub = MoleHub::new();
        assert!(hub.check(MoleOp::Preview).is_ok());
        assert!(hub.check(MoleOp::Install).is_ok());
        assert!(hub.env().is_none());
    }

    #[test]
    fn the_op_is_camel_case() {
        assert_eq!(
            serde_json::to_string(&MoleOp::Preview).unwrap(),
            "\"preview\""
        );
    }
}
