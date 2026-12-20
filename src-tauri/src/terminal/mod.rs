//! The terminal field (design 080): real shells in pseudo-terminals, shown by
//! xterm.js in the window.
//!
//! This is the second deliberate exception to "no arbitrary shell command from the
//! frontend" (CLAUDE.md §4), cut as narrowly as the shell bar (021 E1):
//! - the frontend names a **profile id**, a folder and a size – never a program,
//!   an argument or an environment (`TerminalSpawn` refuses unknown fields);
//! - bytes reach a shell only through `terminal_write`, whose single caller is the
//!   terminal panel (keyboard of the user);
//! - main window only, `terminal.enabled`, at most [`MAX_SESSIONS`] sessions;
//! - not a job, not reachable through MCP, nothing is logged.

pub mod osc;
pub mod profiles;
pub mod pty;

use crate::error::{FsError, FsErrorCode};
use profiles::{Profile, TerminalProfile};
use pty::{Launch, Output, PtyManager};
use serde::{Deserialize, Serialize};
use std::collections::HashMap;
use std::sync::Mutex;

pub const MAX_SESSIONS: usize = 8;
/// Largest input of one `terminal_write` (a paste is cut into pieces by the frontend).
pub const MAX_INPUT_BYTES: usize = 64 * 1024;

/// What the frontend may ask for. No program, no arguments, no environment.
#[derive(Debug, Clone, PartialEq, Eq, Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
pub struct TerminalSpawn {
    #[serde(default)]
    pub profile_id: Option<String>,
    /// Missing = the home folder (server, archive and result tabs have no local folder).
    #[serde(default)]
    pub cwd: Option<String>,
    pub cols: u16,
    pub rows: u16,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct TerminalInfo {
    pub session_id: String,
    pub profile_id: String,
    pub cwd: String,
    pub cols: u16,
    pub rows: u16,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct TerminalChunk {
    pub seq: u64,
    pub data: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub cwd: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub title: Option<String>,
    pub exited: bool,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub exit_code: Option<i32>,
}

impl From<Output> for TerminalChunk {
    fn from(o: Output) -> Self {
        TerminalChunk {
            seq: o.seq,
            data: o.data,
            cwd: o.cwd,
            title: o.title,
            exited: o.exited,
            exit_code: o.exit_code,
        }
    }
}

/// The sessions of the app (Tauri state).
#[derive(Default)]
pub struct TerminalHub {
    pty: PtyManager,
    /// Which profile a session runs (for quoting, design 080 E13).
    profiles: Mutex<HashMap<String, Profile>>,
    /// Serialises "count, then spawn".
    spawning: Mutex<()>,
}

fn invalid(message: &str) -> FsError {
    FsError::new(FsErrorCode::TerminalInvalidInput, message, None)
}

/// What a shell in the field gets on top of the inherited environment.
fn terminal_env() -> Vec<(String, String)> {
    let mut env = vec![
        ("TERM".to_string(), "xterm-256color".to_string()),
        ("COLORTERM".to_string(), "truecolor".to_string()),
        ("TERM_PROGRAM".to_string(), "FilesAndFolders".to_string()),
    ];
    // an app started from the Dock has no locale: without one, shells garble UTF-8 names
    let has_locale = ["LC_ALL", "LC_CTYPE", "LANG"]
        .iter()
        .any(|k| std::env::var_os(k).is_some_and(|v| !v.is_empty()));
    if cfg!(unix) && !has_locale {
        env.push(("LANG".to_string(), "en_US.UTF-8".to_string()));
    }
    env
}

impl TerminalHub {
    pub fn profiles(&self) -> Vec<TerminalProfile> {
        profiles::public(&profiles::detect())
    }

    /// Starts the shell of a profile in `request.cwd`. Blocks briefly.
    pub fn spawn<F>(
        &self,
        request: TerminalSpawn,
        home: Option<&std::path::Path>,
        on_chunk: F,
    ) -> Result<TerminalInfo, FsError>
    where
        F: Fn(TerminalChunk) + Send + Sync + 'static,
    {
        let profile = profiles::resolve(request.profile_id.as_deref())?;
        if request.cols < pty::MIN_DIMENSION
            || request.rows < pty::MIN_DIMENSION
            || request.cols > pty::MAX_DIMENSION
            || request.rows > pty::MAX_DIMENSION
        {
            return Err(invalid("The terminal size is out of range"));
        }
        // refuses `remote://…`, relative paths and `..`; an archive path is no folder
        let cwd = match request.cwd.as_deref() {
            Some(raw) => crate::paths::validate_input_path(raw)?,
            None => home.map(std::path::Path::to_path_buf).ok_or_else(|| {
                FsError::new(FsErrorCode::NoHomeDirectory, "No home folder", None)
            })?,
        };
        pty::check_dir(&cwd)?;

        let _guard = self.spawning.lock().unwrap_or_else(|e| e.into_inner());
        if self.pty.count() >= MAX_SESSIONS {
            return Err(FsError::new(
                FsErrorCode::TerminalTooMany,
                "Too many terminals are open",
                None,
            ));
        }
        let session_id = self.pty.spawn(
            Launch {
                program: profile.program.clone(),
                args: profile.args.clone(),
                cwd: cwd.clone(),
                cols: request.cols,
                rows: request.rows,
                env: terminal_env(),
            },
            move |output| on_chunk(output.into()),
        )?;
        let info = TerminalInfo {
            session_id: session_id.clone(),
            profile_id: profile.id.clone(),
            cwd: cwd.to_string_lossy().into_owned(),
            cols: request.cols,
            rows: request.rows,
        };
        self.profiles
            .lock()
            .unwrap_or_else(|e| e.into_inner())
            .insert(session_id, profile);
        Ok(info)
    }

    pub fn write(&self, session_id: &str, data: &str) -> Result<(), FsError> {
        if data.is_empty() {
            return Ok(());
        }
        if data.len() > MAX_INPUT_BYTES {
            return Err(invalid("Too much input at once"));
        }
        self.pty.write_input(session_id, data.as_bytes())
    }

    pub fn resize(&self, session_id: &str, cols: u16, rows: u16) -> Result<(), FsError> {
        self.pty.resize(session_id, cols, rows)
    }

    pub fn close(&self, session_id: &str) -> Option<i32> {
        self.profiles
            .lock()
            .unwrap_or_else(|e| e.into_inner())
            .remove(session_id);
        self.pty.close(session_id)
    }

    pub fn close_all(&self) {
        self.profiles
            .lock()
            .unwrap_or_else(|e| e.into_inner())
            .clear();
        self.pty.close_all();
    }

    pub fn count(&self) -> usize {
        self.pty.count()
    }

    /// The line that changes the shell of `session_id` to `path` – quoted for that
    /// shell, **without** a line end: nothing runs until the user presses Enter
    /// (design 080 E13). A leading Ctrl+U would clear what the user typed; we do
    /// not send one.
    pub fn quote_cd(&self, session_id: &str, path: &str) -> Result<String, FsError> {
        let profile = self
            .profiles
            .lock()
            .unwrap_or_else(|e| e.into_inner())
            .get(session_id)
            .cloned()
            .filter(|_| self.pty.contains(session_id))
            .ok_or_else(|| {
                FsError::new(FsErrorCode::TerminalClosed, "This terminal has ended", None)
            })?;
        let dir = crate::paths::validate_input_path(path)?;
        pty::check_dir(&dir)?;
        let kind = profile.quoting();
        let quoted = crate::shell::quote::quote_one(&dir.to_string_lossy(), &kind, false)?;
        Ok(match kind {
            crate::shell::ShellKind::Cmd { .. } => format!("cd /d {quoted}"),
            crate::shell::ShellKind::PowerShell { .. } => format!("cd {quoted}"),
            crate::shell::ShellKind::Posix { .. } => {
                if quoted.starts_with('-') {
                    format!("cd -- {quoted}")
                } else {
                    format!("cd {quoted}")
                }
            }
        })
    }

    /// Builds a shell-quoted `<pm> run <script>` line for `session_id` after
    /// verifying that `script_name` exists in the local `package.json` at
    /// `manifest_path`. No trailing line end is added here.
    pub fn quote_package_script(
        &self,
        session_id: &str,
        manifest_path: &str,
        script_name: &str,
    ) -> Result<String, FsError> {
        let profile = self
            .profiles
            .lock()
            .unwrap_or_else(|e| e.into_inner())
            .get(session_id)
            .cloned()
            .filter(|_| self.pty.contains(session_id))
            .ok_or_else(|| {
                FsError::new(FsErrorCode::TerminalClosed, "This terminal has ended", None)
            })?;
        let file = crate::paths::validate_input_path(manifest_path)?;
        crate::package_scripts::quote_run_script(&file, script_name, &profile.quoting())
    }
}

#[cfg(test)]
mod tests;
