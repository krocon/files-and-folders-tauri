//! Tauri commands for the local loopback static web server.
//! Accepted from the main window only; local paths only (never `remote://`).

use super::{MAIN_WINDOW, blocking, resolve_input};
use crate::error::{FsError, FsErrorCode};
use crate::local_server::{self, LocalServerHub, LocalServerInfo};
use std::sync::Arc;
use tauri::{AppHandle, Manager, Runtime, State, WebviewWindow};

/// Managed state holding all running local static web servers.
#[derive(Default)]
pub struct LocalServerState {
    pub hub: Arc<LocalServerHub>,
}

fn main_only<R: Runtime>(window: &WebviewWindow<R>) -> Result<(), FsError> {
    if window.label() == MAIN_WINDOW {
        Ok(())
    } else {
        Err(FsError::new(
            FsErrorCode::PermissionDenied,
            "Local web servers are managed from the main window only",
            None,
        ))
    }
}

/// Starts (or reuses) a local loopback web server for `path` (a folder, or a file whose
/// parent folder becomes the document root) and opens it in the default browser.
#[tauri::command]
pub async fn local_server_start<R: Runtime>(
    app: AppHandle<R>,
    window: WebviewWindow<R>,
    state: State<'_, LocalServerState>,
    path: String,
) -> Result<LocalServerInfo, FsError> {
    main_only(&window)?;
    if crate::remote::is_remote(&path) {
        return Err(FsError::at(
            FsErrorCode::RemoteUnsupported,
            "Local web servers only serve local folders",
            &path,
        ));
    }
    let resolved = resolve_input(&app, &path)?;
    let info = state.hub.start(&resolved).await?;
    let url = info.last_url.clone();
    blocking("Opening local web server in browser", move || {
        local_server::open_loopback_url(&url)
    })
    .await?;
    Ok(info)
}

/// Opens the last URL of a running local web server in the default browser.
#[tauri::command]
pub async fn local_server_open_browser<R: Runtime>(
    window: WebviewWindow<R>,
    state: State<'_, LocalServerState>,
    id: String,
) -> Result<(), FsError> {
    main_only(&window)?;
    let url = state.hub.url_for(&id).ok_or_else(|| {
        FsError::new(
            FsErrorCode::NotFound,
            "Local web server is no longer running",
            None,
        )
    })?;
    blocking("Opening local web server in browser", move || {
        local_server::open_loopback_url(&url)
    })
    .await
}

/// Stops a running local web server by id and returns the remaining running servers.
#[tauri::command]
pub async fn local_server_stop<R: Runtime>(
    window: WebviewWindow<R>,
    state: State<'_, LocalServerState>,
    id: String,
) -> Result<Vec<LocalServerInfo>, FsError> {
    main_only(&window)?;
    state.hub.stop(&id).await;
    Ok(state.hub.list())
}

/// Stops every running local web server.
#[tauri::command]
pub async fn local_server_stop_all<R: Runtime>(
    window: WebviewWindow<R>,
    state: State<'_, LocalServerState>,
) -> Result<(), FsError> {
    main_only(&window)?;
    state.hub.stop_all().await;
    Ok(())
}

/// Lists all currently running local web servers.
#[tauri::command]
pub async fn local_server_list<R: Runtime>(
    window: WebviewWindow<R>,
    state: State<'_, LocalServerState>,
) -> Result<Vec<LocalServerInfo>, FsError> {
    main_only(&window)?;
    Ok(state.hub.list())
}

/// Stops all running servers immediately when the app exits.
pub fn shutdown<R: Runtime>(app: &AppHandle<R>) {
    app.state::<LocalServerState>().hub.shutdown_sync();
}
