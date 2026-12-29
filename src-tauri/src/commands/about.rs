//! The links of the About dialog (design 017): fixed pages, opened in the default browser.

use super::blocking;
use crate::about::link_url;
use crate::error::{FsError, FsErrorCode};

/// Opens a page of the About dialog by its name (`about::link_url`), never an address.
#[tauri::command]
pub async fn open_about_link(link: String) -> Result<(), FsError> {
    let url = link_url(&link)
        .ok_or_else(|| FsError::new(FsErrorCode::NotFound, "Unknown link".to_owned(), None))?;
    blocking("Opening a page of the About dialog", move || {
        open::that_detached(url).map_err(|e| {
            FsError::new(
                FsErrorCode::ProgramNotFound,
                format!("No browser: {e}"),
                None,
            )
        })
    })
    .await
}
