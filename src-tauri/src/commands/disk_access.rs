//! Commands for Full Disk Access on macOS (`disk_access.rs`): look whether it is
//! granted, open its page in System Settings. Nothing here can grant it.

use crate::commands::blocking;
use crate::disk_access::{self, DiskAccess};
use crate::error::{FsError, FsErrorCode};
use tauri::{AppHandle, Manager, Runtime};

/// Does this app have Full Disk Access? Never raises a system prompt.
#[tauri::command]
pub async fn disk_access_status<R: Runtime>(app: AppHandle<R>) -> Result<DiskAccess, FsError> {
    let home = app.path().home_dir().ok();
    blocking("Checking Full Disk Access", move || {
        Ok(disk_access::status(home.as_deref()))
    })
    .await
}

/// Opens "Privacy & Security → Full Disk Access" – a fixed URL, nothing from the frontend.
#[tauri::command]
pub async fn open_disk_access_settings() -> Result<(), FsError> {
    if !cfg!(target_os = "macos") {
        return Err(FsError::new(
            FsErrorCode::Io,
            "Full Disk Access exists only on macOS".to_string(),
            None,
        ));
    }
    blocking("Opening System Settings", move || {
        open::that_detached(disk_access::SETTINGS_URL).map_err(|e| {
            FsError::new(
                FsErrorCode::ProgramNotFound,
                format!("System Settings did not open: {e}"),
                None,
            )
        })
    })
    .await
}
