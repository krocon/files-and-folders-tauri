//! Commands of the terminal field (design 080). Accepted from the main window
//! only and while `terminal.enabled` is on in `settings.json` (Rust reads the
//! setting itself). A spawn carries a profile id, a folder and a size – never a
//! program. Input and output are never logged.

use super::shell::MAIN_WINDOW;
use super::{blocking, config_dir, home_dir};
use crate::error::{FsError, FsErrorCode};
use crate::settings;
use crate::terminal::profiles::TerminalProfile;
use crate::terminal::{TerminalChunk, TerminalHub, TerminalInfo, TerminalSpawn};
use serde_json::{Map, Value};
use std::path::Path;
use std::sync::Arc;
use tauri::ipc::Channel;
use tauri::{AppHandle, Manager, Runtime, State, WebviewWindow};

/// The hub as Tauri state.
#[derive(Default)]
pub struct TerminalState {
    pub hub: Arc<TerminalHub>,
}

/// `terminal.enabled` from the stored values (default from the schema).
pub fn terminal_enabled(stored: &Map<String, Value>) -> bool {
    stored
        .get("terminal.enabled")
        .cloned()
        .or_else(|| {
            settings::SCHEMA
                .get("terminal.enabled")
                .map(|s| s.default_value())
        })
        .and_then(|v| v.as_bool())
        .unwrap_or(false)
}

fn read_enabled(config: &Path) -> bool {
    terminal_enabled(&settings::load(&config.join(settings::FILE_NAME)).settings)
}

fn disabled(message: &str) -> FsError {
    FsError::new(FsErrorCode::TerminalDisabled, message, None)
}

fn main_only<R: Runtime>(window: &WebviewWindow<R>) -> Result<(), FsError> {
    if window.label() == MAIN_WINDOW {
        Ok(())
    } else {
        Err(disabled(
            "The terminal is only available in the main window",
        ))
    }
}

/// Main window and setting – for every command that starts or feeds a shell.
async fn allowed<R: Runtime>(app: &AppHandle<R>, window: &WebviewWindow<R>) -> Result<(), FsError> {
    main_only(window)?;
    let config = config_dir(app)?;
    if blocking("Reading the settings", move || Ok(read_enabled(&config))).await? {
        Ok(())
    } else {
        Err(disabled("The terminal is switched off in the settings"))
    }
}

/// The shells of this machine (ids and labels, no programs).
#[tauri::command]
pub async fn terminal_profiles(
    state: State<'_, TerminalState>,
) -> Result<Vec<TerminalProfile>, FsError> {
    let hub = Arc::clone(&state.hub);
    blocking("Looking for shells", move || Ok(hub.profiles())).await
}

/// Starts the shell of a profile in a folder; its output arrives on `on_chunk`.
#[tauri::command]
pub async fn terminal_spawn<R: Runtime>(
    app: AppHandle<R>,
    window: WebviewWindow<R>,
    state: State<'_, TerminalState>,
    request: TerminalSpawn,
    on_chunk: Channel<TerminalChunk>,
) -> Result<TerminalInfo, FsError> {
    allowed(&app, &window).await?;
    let hub = Arc::clone(&state.hub);
    let home = home_dir(&app).ok();
    blocking("Starting the terminal", move || {
        hub.spawn(request, home.as_deref(), move |chunk| {
            let _ = on_chunk.send(chunk);
        })
    })
    .await
}

/// Keyboard input of the user for a session.
#[tauri::command]
pub async fn terminal_write<R: Runtime>(
    app: AppHandle<R>,
    window: WebviewWindow<R>,
    state: State<'_, TerminalState>,
    session_id: String,
    data: String,
) -> Result<(), FsError> {
    allowed(&app, &window).await?;
    let hub = Arc::clone(&state.hub);
    blocking("Writing to the terminal", move || {
        hub.write(&session_id, &data)
    })
    .await
}

#[tauri::command]
pub async fn terminal_resize<R: Runtime>(
    window: WebviewWindow<R>,
    state: State<'_, TerminalState>,
    session_id: String,
    cols: u16,
    rows: u16,
) -> Result<(), FsError> {
    main_only(&window)?;
    let hub = Arc::clone(&state.hub);
    blocking("Resizing the terminal", move || {
        hub.resize(&session_id, cols, rows)
    })
    .await
}

/// Ends a session (always allowed: switching the terminal off must not strand shells).
#[tauri::command]
pub async fn terminal_close<R: Runtime>(
    window: WebviewWindow<R>,
    state: State<'_, TerminalState>,
    session_id: String,
) -> Result<Option<i32>, FsError> {
    main_only(&window)?;
    let hub = Arc::clone(&state.hub);
    blocking("Closing the terminal", move || Ok(hub.close(&session_id))).await
}

/// The `cd` line for a folder, quoted for the shell of the session, without a
/// line end (design 080 E13).
#[tauri::command]
pub async fn terminal_quote_cd<R: Runtime>(
    window: WebviewWindow<R>,
    state: State<'_, TerminalState>,
    session_id: String,
    path: String,
) -> Result<String, FsError> {
    main_only(&window)?;
    let hub = Arc::clone(&state.hub);
    blocking("Quoting the folder", move || {
        hub.quote_cd(&session_id, &path)
    })
    .await
}

/// The `<pm> run <script>` line for a script declared in `manifest_path`,
/// quoted for the shell of `session_id` (main window + `terminal.enabled`).
#[tauri::command]
pub async fn terminal_quote_package_script<R: Runtime>(
    app: AppHandle<R>,
    window: WebviewWindow<R>,
    state: State<'_, TerminalState>,
    session_id: String,
    manifest_path: String,
    script_name: String,
) -> Result<String, FsError> {
    allowed(&app, &window).await?;
    let hub = Arc::clone(&state.hub);
    blocking("Quoting the package script", move || {
        hub.quote_package_script(&session_id, &manifest_path, &script_name)
    })
    .await
}

/// Ends every shell (app exit).
pub fn shutdown<R: Runtime>(app: &AppHandle<R>) {
    if let Some(state) = app.try_state::<TerminalState>() {
        state.hub.close_all();
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn the_setting_decides_and_defaults_to_the_schema() {
        let mut stored = Map::new();
        assert!(terminal_enabled(&stored));
        stored.insert("terminal.enabled".into(), Value::Bool(false));
        assert!(!terminal_enabled(&stored));
        stored.insert("terminal.enabled".into(), Value::String("yes".into()));
        assert!(!terminal_enabled(&stored));
    }
}
