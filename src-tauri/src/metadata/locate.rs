//! Where ExifTool is and whether it may be used (design 083 E-a): the setting (an
//! absolute path) or the folders of the start `PATH`. The version is asked through
//! [`run::command`] like everything else. Nothing is installed or updated here.

use super::args;
use super::run::{self, Outcome, Running, ToolEnv};
use crate::error::{FsError, FsErrorCode};
use crate::mole::locate::find_brew;
use crate::url_download::tools::{
    Found, ToolState, ToolStatus, at_least, configured, parse_version, search,
};
use serde::Serialize;
use std::path::PathBuf;
use std::sync::atomic::AtomicBool;
use std::time::Duration;

/// Below this ExifTool is not used: before it a file name ending in `|` ran as a command
/// (CVE-2022-23935).
pub const MIN_VERSION: [u32; 3] = [12, 38, 0];
/// Below this there is a hint that a security update exists.
pub const SECURITY_VERSION: [u32; 3] = [13, 68, 0];
const VERSION_TIMEOUT: Duration = Duration::from_secs(10);
const MAX_VERSION_OUTPUT: usize = 4096;

#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct MetaTool {
    pub tool: ToolStatus,
    pub security_hint: bool,
    /// ExifTool is missing and the app can install it (`metadataInstall`).
    pub can_install: bool,
}

pub fn unsupported() -> FsError {
    FsError::new(
        FsErrorCode::MetadataUnsupported,
        "ExifTool cannot be installed here",
        None,
    )
}

/// The app installs through Homebrew on macOS only.
pub fn installable(os: &str) -> Result<(), FsError> {
    if os == "macos" {
        Ok(())
    } else {
        Err(unsupported())
    }
}

/// Missing with no path configured (the setting decides, an installation would not be
/// used), on macOS, and Homebrew is at one of `brew_dirs` (its known places – never
/// the `PATH`).
pub fn can_install(tool: &ToolStatus, os: &str, brew_dirs: &[PathBuf]) -> bool {
    tool.state == ToolState::Missing
        && !tool.configured
        && installable(os).is_ok()
        && find_brew(brew_dirs).is_some()
}

/// `setting` empty = search `dirs`; a setting that names no program is not replaced by a
/// search.
pub fn locate(setting: &str, dirs: &[PathBuf]) -> Found {
    configured(setting).unwrap_or_else(|| search(dirs, "exiftool"))
}

/// Runs `-ver` with the program of `found` (blocks, at worst [`VERSION_TIMEOUT`]).
pub fn probe(found: &Found, env: &ToolEnv, cancel: &AtomicBool, running: &Running) -> MetaTool {
    let mut tool = ToolStatus {
        configured: found.configured,
        ..ToolStatus::default()
    };
    let Some(program) = &found.path else {
        return MetaTool {
            tool,
            security_hint: false,
            can_install: false,
        };
    };
    tool.path = Some(program.to_string_lossy().into_owned());
    tool.state = ToolState::Failed;
    // `exiftool(-k).exe` waits for a key press at its end
    let keeps_open = program
        .file_name()
        .is_some_and(|n| n.to_string_lossy().contains("(-k)"));
    if !keeps_open {
        let mut cmd = run::command(program, env);
        cmd.arg(args::VERSION);
        let outcome = run::execute(
            cmd,
            env,
            MAX_VERSION_OUTPUT,
            VERSION_TIMEOUT,
            cancel,
            running,
        );
        if let Ok(Outcome::Done {
            stdout,
            code: Some(0),
        }) = outcome
        {
            tool.version = String::from_utf8_lossy(&stdout)
                .lines()
                .next()
                .and_then(parse_version);
        }
    }
    if let Some(version) = &tool.version {
        tool.state = if at_least(version, MIN_VERSION) {
            ToolState::Ok
        } else {
            ToolState::TooOld
        };
    }
    let security_hint = tool.state == ToolState::Ok
        && tool
            .version
            .as_deref()
            .is_some_and(|v| !at_least(v, SECURITY_VERSION));
    MetaTool {
        tool,
        security_hint,
        can_install: false,
    }
}
