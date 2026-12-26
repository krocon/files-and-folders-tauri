//! Command of "drop a picture from a browser" (design 088): which picture the last drag
//! from another program means.

use crate::error::{FsError, FsErrorCode};
use serde::Serialize;
use tauri::{Runtime, WebviewWindow};

/// The picture of a drag. Keep in sync with `src/app/core/dnd/drag-image-api.ts`.
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct DraggedImage {
    /// A checked `http`/`https` address (`web_image::check`).
    pub url: String,
}

/// The address of the picture the last drag from another program carried, `None` when it
/// carried none (or on a system where the drag cannot be read after the fact). Only reads
/// – loading starts in the window, as the job `fetchImage`. The pasteboard is read on the
/// main thread.
#[tauri::command]
pub async fn dragged_image<R: Runtime>(
    window: WebviewWindow<R>,
) -> Result<Option<DraggedImage>, FsError> {
    let (tx, rx) = tokio::sync::oneshot::channel();
    window
        .run_on_main_thread(move || {
            let _ = tx.send(crate::platform::drag_board::read());
        })
        .map_err(|_| FsError::new(FsErrorCode::Io, "The drag could not be read", None))?;
    let board = rx
        .await
        .map_err(|_| FsError::new(FsErrorCode::Io, "The drag could not be read", None))?;
    Ok(
        crate::web_image::pick(&board.html, board.url.as_deref(), board.image_marked)
            .map(|url| DraggedImage { url }),
    )
}
