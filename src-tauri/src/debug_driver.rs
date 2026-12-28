//! Debug builds only: drives the real windows from outside (design 084 E18).
//! `FNF_DEBUG_DRIVE_MAIN` / `_STUDIO` / `_EDITOR` name script files that run in the
//! window once its page is loaded; they report back through [`debug_report`], which prints
//! `FNF-REPORT <window> <line>`. Used by `scripts/theme-studio-app-check.mjs` and
//! `scripts/editor-app-check.mjs`; a release build contains nothing of it.

use crate::window_gate::{STUDIO_WINDOW, is_editor};
use tauri::webview::{PageLoadEvent, PageLoadPayload};
use tauri::{Runtime, Webview};

const MAX_LINE: usize = 2000;

#[tauri::command(async)]
pub fn debug_report<R: Runtime>(webview: Webview<R>, line: String) {
    let line: String = line
        .chars()
        .filter(|c| !c.is_control())
        .take(MAX_LINE)
        .collect();
    println!("FNF-REPORT {} {line}", webview.label());
    // a page in WKWebView does not know where its window is
    if let Ok(at) = webview.window().outer_position() {
        println!("FNF-PLACE {} {} {}", webview.label(), at.x, at.y);
    }
}

pub fn on_page_load<R: Runtime>(webview: &Webview<R>, payload: &PageLoadPayload<'_>) {
    if payload.event() != PageLoadEvent::Finished {
        return;
    }
    let var = if webview.label() == STUDIO_WINDOW {
        "FNF_DEBUG_DRIVE_STUDIO"
    } else if is_editor(webview.label()) {
        "FNF_DEBUG_DRIVE_EDITOR"
    } else {
        "FNF_DEBUG_DRIVE_MAIN"
    };
    if let Some(script) = std::env::var_os(var).and_then(|p| std::fs::read_to_string(p).ok()) {
        let _ = webview.eval(script);
    }
}
