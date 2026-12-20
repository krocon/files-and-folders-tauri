//! Command for reading the scripts of a local `package.json`.

use super::{blocking, resolve_input};
use crate::error::{FsError, FsErrorCode};
use crate::package_scripts::PackageScripts;
use tauri::{AppHandle, Runtime};

/// Reads scripts and detected package manager of a local `package.json`.
#[tauri::command]
pub async fn read_package_scripts<R: Runtime>(
    app: AppHandle<R>,
    path: String,
) -> Result<PackageScripts, FsError> {
    if crate::remote::is_remote(&path) {
        return Err(FsError::at(
            FsErrorCode::RemoteUnsupported,
            "Package scripts are only read from local files",
            &path,
        ));
    }
    let file = resolve_input(&app, &path)?;
    blocking("Reading package.json scripts", move || {
        crate::package_scripts::read_package_scripts(&file)
    })
    .await
}
