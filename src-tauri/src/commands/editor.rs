//! Commands of the built-in editor's windows (design 090): open one, read and write its file,
//! close it. A window's file follows from its label – no command of an editor window takes a
//! path (`window_gate::EDITOR_COMMANDS`).

use super::{MAIN_WINDOW, blocking};
use crate::editor_file::{self, EditorFile, SaveRequest, Stamp};
use crate::editor_window::{EditorEvent, Opened, Sink, Windows};
use crate::error::{FsError, FsErrorCode};
use crate::session::WindowGeometry;
use crate::window_state;
use std::path::{Path, PathBuf};
use std::sync::Arc;
use tauri::ipc::Channel;
use tauri::{
    AppHandle, Manager, Runtime, State, WebviewUrl, WebviewWindow, WebviewWindowBuilder, Window,
    WindowEvent,
};

/// Size of a window in logical pixels.
const SIZE: (f64, f64) = (1000.0, 720.0);
const MIN_SIZE: (f64, f64) = (480.0, 320.0);
/// Every further window a little lower and more to the right.
const CASCADE: i32 = 28;
/// Characters of a file name in a title.
const MAX_NAME: usize = 120;

#[derive(Default)]
pub struct EditorState {
    pub windows: Arc<Windows>,
    /// One window after the other: a second one opened in the same moment has to find the first
    /// one, or it covers it.
    building: tauri::async_runtime::Mutex<()>,
}

struct ChannelSink(Channel<EditorEvent>);

impl Sink for ChannelSink {
    fn send(&self, event: &EditorEvent) -> bool {
        self.0.send(event.clone()).is_ok()
    }
}

fn io(e: tauri::Error) -> FsError {
    FsError::new(FsErrorCode::Io, e.to_string(), None)
}

/// `● config.yml — Files and Folders`; a file name may hold anything, a title only text.
fn title_of(name: &str, app: &str, dirty: bool) -> String {
    // no control characters, nothing that turns the direction of the text around
    let odd = |c: char| {
        c.is_control()
            || matches!(c, '\u{200E}'..='\u{200F}' | '\u{202A}'..='\u{202E}' | '\u{2066}'..='\u{2069}')
    };
    let mut short: String = name
        .chars()
        .take(MAX_NAME)
        .map(|c| if odd(c) { ' ' } else { c })
        .collect();
    if name.chars().count() > MAX_NAME {
        short.push('…');
    }
    let mark = if dirty { "● " } else { "" };
    format!("{mark}{short} — {app}")
}

/// The place for one more window: a little lower and more to the right.
fn next_to(geom: WindowGeometry) -> WindowGeometry {
    WindowGeometry {
        x: geom.x + CASCADE,
        y: geom.y + CASCADE,
        ..geom
    }
}

/// Opens a window for a text file, or brings the one it has to the front. `async` on purpose:
/// building a window in a synchronous command or an event handler blocks on Windows.
#[tauri::command]
pub async fn editor_open<R: Runtime>(app: AppHandle<R>, path: String) -> Result<(), FsError> {
    let path = super::resolve_input(&app, &path)?;
    let file = path.clone();
    let place = blocking("Opening the editor", move || editor_file::probe(&file)).await?;
    let state = app.state::<EditorState>();
    let _one = state.building.lock().await;
    let windows = state.windows.clone();
    let last = windows.labels().last().cloned();
    let label = match windows.open(&path, &place)? {
        Opened::New(label) => label,
        Opened::There(label) => {
            return match app.get_webview_window(&label) {
                Some(w) => w.unminimize().and_then(|()| w.set_focus()).map_err(io),
                None => Ok(()), // it is closing right now
            };
        }
    };
    let built = build(&app, &label, &path, last);
    if built.is_err() {
        windows.closed(&label);
    }
    built
}

fn build<R: Runtime>(
    app: &AppHandle<R>,
    label: &str,
    path: &Path,
    last: Option<String>,
) -> Result<(), FsError> {
    let mut builder = WebviewWindowBuilder::new(app, label, WebviewUrl::App("index.html".into()))
        .title(title(app, path, false))
        .inner_size(SIZE.0, SIZE.1)
        .min_inner_size(MIN_SIZE.0, MIN_SIZE.1)
        .center();
    // the page starts below the title bar, not under it (as in the colour editor)
    #[cfg(target_os = "macos")]
    {
        builder = builder.title_bar_style(tauri::TitleBarStyle::Transparent);
    }
    let place = last
        .and_then(|label| app.get_webview_window(&label))
        .and_then(|w| window_state::capture_other(&w))
        .map(next_to)
        .or_else(|| super::last_editor_window(app));
    if place.is_some() {
        builder = builder.visible(false); // no jump from the first place to the right one
    }
    let window = builder.build().map_err(io)?;
    if let Some(geom) = place {
        let min = (MIN_SIZE.0 as u32, MIN_SIZE.1 as u32);
        window_state::restore_other(&window, &geom, min);
        window.show().map_err(io)?;
        window.set_focus().map_err(io)?;
    }
    Ok(())
}

fn title<R: Runtime>(app: &AppHandle<R>, path: &Path, dirty: bool) -> String {
    let name = path.file_name().unwrap_or_default().to_string_lossy();
    title_of(&name, &app.package_info().name, dirty)
}

/// Connects a window's page; it hears of closing and of new colours.
#[tauri::command(async)]
pub fn editor_subscribe<R: Runtime>(
    window: WebviewWindow<R>,
    state: State<'_, EditorState>,
    on_event: Channel<EditorEvent>,
) -> Result<(), FsError> {
    state
        .windows
        .subscribe(window.label(), Arc::new(ChannelSink(on_event)))
}

/// Reads the window's file; `encoding` = an id of `preview::encoding`, `None` = find out.
#[tauri::command]
pub async fn editor_load<R: Runtime>(
    window: WebviewWindow<R>,
    encoding: Option<String>,
) -> Result<EditorFile, FsError> {
    let path = file_of(&window)?;
    blocking("Reading the file", move || {
        editor_file::load(&path, encoding.as_deref())
    })
    .await
}

/// Writes the window's file.
#[tauri::command]
pub async fn editor_save<R: Runtime>(
    window: WebviewWindow<R>,
    req: SaveRequest,
) -> Result<Stamp, FsError> {
    let path = file_of(&window)?;
    blocking("Saving the file", move || editor_file::save(&path, &req)).await
}

/// The stamp of the window's file as it is now; `None` = it is gone.
#[tauri::command]
pub async fn editor_check<R: Runtime>(window: WebviewWindow<R>) -> Result<Option<Stamp>, FsError> {
    let path = file_of(&window)?;
    blocking("Looking at the file", move || editor_file::check(&path)).await
}

fn file_of<R: Runtime>(window: &WebviewWindow<R>) -> Result<PathBuf, FsError> {
    window.state::<EditorState>().windows.path(window.label())
}

/// The page's state: unsaved text (also shown in the title), the question about it on screen.
#[tauri::command(async)]
pub fn editor_state<R: Runtime>(
    window: WebviewWindow<R>,
    state: State<'_, EditorState>,
    dirty: bool,
    asking: bool,
) -> Result<(), FsError> {
    state.windows.report(window.label(), dirty, asking)?;
    let path = file_of(&window)?;
    window
        .set_title(&title(window.app_handle(), &path, dirty))
        .map_err(io)
}

/// Closes the window without a question: the page has asked. A quit that waited for the answer
/// goes on when the window is gone ([`on_window_event`]).
#[tauri::command(async)]
pub fn editor_close<R: Runtime>(window: WebviewWindow<R>) -> Result<(), FsError> {
    remember(&window);
    window.destroy().map_err(io)
}

fn remember<R: Runtime>(window: &WebviewWindow<R>) {
    if let Some(geom) = window_state::capture_other(window) {
        super::remember_editor(window.app_handle(), geom);
    }
}

pub fn on_window_event<R: Runtime>(window: &Window<R>, event: &WindowEvent) {
    let app = window.app_handle();
    let windows = &window.state::<EditorState>().windows;
    let label = window.label();
    match event {
        WindowEvent::CloseRequested { api, .. } if windows.hold_back(label) => {
            api.prevent_close();
        }
        WindowEvent::CloseRequested { .. } => {
            if let Some(w) = app.get_webview_window(label) {
                remember(&w);
            }
        }
        WindowEvent::Focused(focused) => windows.focus(label, *focused),
        WindowEvent::Destroyed => {
            windows.closed(label);
            if windows.take_quit()
                && let Some(main) = app.get_webview_window(MAIN_WINDOW)
            {
                let _ = main.close();
            }
        }
        _ => {}
    }
}

/// The main window is closing and nothing is unsaved: the editor windows go with it.
pub fn destroy_all<R: Runtime>(app: &AppHandle<R>) {
    for label in app.state::<EditorState>().windows.labels() {
        if let Some(window) = app.get_webview_window(&label) {
            remember(&window);
            let _ = window.destroy();
        }
    }
}

/// Quitting with unsaved text: the first such window comes to the front and asks.
pub fn hold_back_quit<R: Runtime>(app: &AppHandle<R>) -> bool {
    let Some(label) = app.state::<EditorState>().windows.hold_back_quit() else {
        return false;
    };
    if let Some(window) = app.get_webview_window(&label) {
        let _ = window.unminimize();
        let _ = window.set_focus();
    }
    true
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn the_title_names_the_file_and_marks_unsaved_text() {
        assert_eq!(title_of("a.yml", "FnF", false), "a.yml — FnF");
        assert_eq!(title_of("a.yml", "FnF", true), "● a.yml — FnF");
        assert_eq!(title_of("a\nb\u{202E}c\u{7}", "FnF", false), "a b c  — FnF");
        let long = title_of(&"x".repeat(500), "FnF", false);
        assert_eq!(long.chars().count(), MAX_NAME + "… — FnF".chars().count());
    }

    #[test]
    fn windows_do_not_cover_each_other() {
        let first = WindowGeometry {
            x: 100,
            y: -40,
            width: 1000,
            height: 720,
            maximized: false,
        };
        let next = next_to(first);
        assert_eq!((next.x, next.y), (100 + CASCADE, -40 + CASCADE));
        assert_eq!((next.width, next.height), (1000, 720));
    }

    /// Design 090 E5: a page cannot name a file of its choice.
    #[test]
    fn no_command_of_an_editor_window_takes_a_path() {
        let src = include_str!("editor.rs");
        for command in crate::window_gate::EDITOR_COMMANDS {
            let Some(at) = src
                .find(&format!("pub async fn {command}<"))
                .or_else(|| src.find(&format!("pub fn {command}<")))
            else {
                let shared = ["load_settings", "load_themes", "set_window_chrome"];
                assert!(shared.contains(command), "{command}");
                continue;
            };
            let head = &src[at..at + src[at..].find('{').unwrap()];
            assert!(!head.contains("path"), "{head}");
            assert!(head.contains("window: WebviewWindow<R>"), "{head}");
        }
    }
}
