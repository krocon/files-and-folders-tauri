//! Commands of the live colour editor's second window (design 084): open it, connect
//! both windows with the relay, pass messages on, close. Which window may call what is
//! decided in `window_gate` – the sides here follow from the caller's label.

use super::MAIN_WINDOW;
use crate::error::{FsError, FsErrorCode};
use crate::theme_studio::hub::{Hub, Side, Sink};
use crate::theme_studio::messages::{HostMsg, RelayEvent, StudioMsg};
use crate::window_gate::STUDIO_WINDOW;
use serde::Serialize;
use std::sync::Arc;
use tauri::ipc::Channel;
use tauri::{
    AppHandle, LogicalSize, Manager, Runtime, State, WebviewUrl, WebviewWindow,
    WebviewWindowBuilder,
};

/// Size of the window in logical pixels.
const SIZE: (f64, f64) = (380.0, 960.0);
const MIN_SIZE: (f64, f64) = (340.0, 520.0);
const MAX_TITLE_LEN: usize = 80;

#[derive(Default)]
pub struct ThemeStudioState {
    pub hub: Arc<Hub>,
}

struct ChannelSink(Channel<RelayEvent>);

impl Sink for ChannelSink {
    fn send(&self, event: &RelayEvent) -> bool {
        self.0.send(event.clone()).is_ok()
    }
}

#[derive(Debug, Clone, Copy, PartialEq)]
pub struct Rect {
    pub left: f64,
    pub top: f64,
    pub right: f64,
    pub bottom: f64,
}

fn io(e: tauri::Error) -> FsError {
    FsError::new(FsErrorCode::Io, e.to_string(), None)
}

/// A window title: not empty, short, no control characters.
fn title_ok(title: &str) -> bool {
    !title.trim().is_empty()
        && title.chars().count() <= MAX_TITLE_LEN
        && !title.chars().any(char::is_control)
}

/// Next to the main window if the screen has room there, else inside at its right edge.
fn initial_position(main: Rect, monitor: Rect, size: (f64, f64)) -> (f64, f64) {
    let beside = main.right + 12.0;
    let (x, y) = if beside + size.0 <= monitor.right {
        (beside, main.top)
    } else {
        (main.right - size.0 - 24.0, main.top + 64.0)
    };
    // on the screen in any case; the top left corner wins if it is too small
    (
        x.min(monitor.right - size.0).max(monitor.left),
        y.min(monitor.bottom - size.1).max(monitor.top),
    )
}

/// Design 084 E21: while the studio or an editor window has the focus, the menu bar (it belongs
/// to the whole app on macOS) must not run actions in the main window.
pub fn menu_event_passes(other_focused: bool) -> bool {
    !other_focused
}

/// Height of a title bar with some air, for a window that does not exist yet.
const TITLE_BAR: f64 = 40.0;

/// As tall as the whole editor needs, or as the screen allows.
fn first_size(screen: Rect) -> (f64, f64) {
    let room = screen.bottom - screen.top - TITLE_BAR;
    (SIZE.0, SIZE.1.min(room).max(MIN_SIZE.1))
}

/// Inner height for a window whose upper edge stays at `top`: not below the edge of the
/// screen, not under the smallest size. `frame` = title bar and borders.
fn allowed_height(wanted: u32, top: f64, frame: f64, screen: Rect) -> f64 {
    let room = screen.bottom - top - frame;
    f64::from(wanted).min(room).max(MIN_SIZE.1)
}

/// Outer edges of a window and what its screen offers, in logical pixels.
fn rects<R: Runtime>(main: &WebviewWindow<R>) -> Option<(Rect, Rect)> {
    let scale = main.scale_factor().ok()?;
    let (pos, size) = (main.outer_position().ok()?, main.outer_size().ok()?);
    let monitor = main.current_monitor().ok()??;
    let rect = |x: i32, y: i32, w: u32, h: u32| Rect {
        left: f64::from(x) / scale,
        top: f64::from(y) / scale,
        right: (f64::from(x) + f64::from(w)) / scale,
        bottom: (f64::from(y) + f64::from(h)) / scale,
    };
    let area = monitor.work_area();
    Some((
        rect(pos.x, pos.y, size.width, size.height),
        rect(
            area.position.x,
            area.position.y,
            area.size.width,
            area.size.height,
        ),
    ))
}

/// Opens the studio window or brings it to the front. `async` on purpose: building a
/// window in a synchronous command or an event handler blocks on Windows.
#[tauri::command]
pub async fn theme_studio_open<R: Runtime>(
    app: AppHandle<R>,
    title: String,
) -> Result<(), FsError> {
    if !title_ok(&title) {
        return Err(FsError::new(
            FsErrorCode::InvalidMessage,
            "Out of bounds: title",
            None,
        ));
    }
    if let Some(window) = app.get_webview_window(STUDIO_WINDOW) {
        return window.set_focus().map_err(io);
    }
    let main = app
        .get_webview_window(MAIN_WINDOW)
        .ok_or_else(|| FsError::new(FsErrorCode::Io, "The main window is not there", None))?;
    let mut builder =
        WebviewWindowBuilder::new(&app, STUDIO_WINDOW, WebviewUrl::App("index.html".into()))
            .title(title)
            .inner_size(SIZE.0, SIZE.1)
            .min_inner_size(MIN_SIZE.0, MIN_SIZE.1)
            .resizable(true)
            .maximizable(false)
            .minimizable(false)
            .skip_taskbar(true)
            .accept_first_mouse(true);
    // Tauri's default puts the page under the title bar: every "inner" height would be that
    // much too large and the lower edge of the page missing
    #[cfg(target_os = "macos")]
    {
        builder = builder.title_bar_style(tauri::TitleBarStyle::Transparent);
    }
    if let Some((window, screen)) = rects(&main) {
        let (width, height) = first_size(screen);
        let (x, y) = initial_position(window, screen, (width, height + TITLE_BAR));
        builder = builder.inner_size(width, height).position(x, y);
    }
    let last = super::last_studio_window(&app);
    if last.is_some() {
        builder = builder.visible(false); // no jump from the first place to the last one
    }
    let window = builder.parent(&main).map_err(io)?.build().map_err(io)?;
    if let Some(geom) = last {
        let min = (MIN_SIZE.0 as u32, MIN_SIZE.1 as u32);
        crate::window_state::restore_other(&window, &geom, min);
        window.show().map_err(io)?;
        window.set_focus().map_err(io)?;
    }
    Ok(())
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub struct SubscribeInfo {
    /// The other window is connected already.
    pub peer_present: bool,
}

/// Connects the calling window with the relay.
#[tauri::command(async)]
pub fn theme_studio_subscribe<R: Runtime>(
    window: WebviewWindow<R>,
    state: State<'_, ThemeStudioState>,
    on_event: Channel<RelayEvent>,
) -> Result<SubscribeInfo, FsError> {
    let side = match window.label() {
        MAIN_WINDOW => Side::Main,
        STUDIO_WINDOW => Side::Studio,
        _ => {
            return Err(FsError::new(
                FsErrorCode::WindowNotAllowed,
                "This window has no part in the colour editor",
                None,
            ));
        }
    };
    Ok(SubscribeInfo {
        peer_present: state.hub.subscribe(side, Arc::new(ChannelSink(on_event))),
    })
}

/// Studio → main window.
#[tauri::command(async)]
pub fn theme_studio_send(
    state: State<'_, ThemeStudioState>,
    msg: StudioMsg,
) -> Result<(), FsError> {
    state.hub.from_studio(msg)
}

/// Main window → studio (not on the studio's list in `window_gate`).
#[tauri::command(async)]
pub fn theme_studio_host_send(
    state: State<'_, ThemeStudioState>,
    msg: HostMsg,
) -> Result<(), FsError> {
    state.hub.from_host(msg)
}

/// The pointer works in the main window: give it the keyboard focus.
#[tauri::command(async)]
pub fn theme_studio_focus_main<R: Runtime>(app: AppHandle<R>) -> Result<(), FsError> {
    match app.get_webview_window(MAIN_WINDOW) {
        Some(w) => w.set_focus().map_err(io),
        None => Ok(()),
    }
}

/// The grip at the lower edge of the studio: makes the calling window taller or lower.
#[tauri::command(async)]
pub fn theme_studio_set_height<R: Runtime>(
    window: WebviewWindow<R>,
    height: u32,
) -> Result<(), FsError> {
    if window.label() != STUDIO_WINDOW {
        return Err(FsError::new(
            FsErrorCode::WindowNotAllowed,
            "Only the colour editor changes its height",
            None,
        ));
    }
    let Some((place, screen)) = rects(&window) else {
        return Ok(()); // on no screen (it sleeps): nothing to see, nothing to change
    };
    let scale = window.scale_factor().map_err(io)?;
    let inner = window.inner_size().map_err(io)?.to_logical::<f64>(scale);
    let frame = place.bottom - place.top - inner.height;
    let height = allowed_height(height, place.top, frame, screen);
    window
        .set_size(LogicalSize::new(inner.width, height))
        .map_err(io)
}

/// The system's eyedropper for the whole screen (macOS; `None` = cancelled or not there).
/// Runs after a click in the studio and gives back a colour, nothing else.
#[tauri::command]
pub async fn theme_studio_pick_screen_color<R: Runtime>(
    app: AppHandle<R>,
) -> Result<Option<String>, FsError> {
    let (tx, mut rx) = tauri::async_runtime::channel(1);
    app.run_on_main_thread(move || {
        crate::platform::color_sampler::pick(move |color| {
            let _ = tx.try_send(color);
        });
    })
    .map_err(io)?;
    Ok(rx.recv().await.flatten())
}

/// Closes the studio without a question (it has asked itself) and goes on with a quit
/// that waited for the answer.
#[tauri::command(async)]
pub fn theme_studio_close<R: Runtime>(
    app: AppHandle<R>,
    state: State<'_, ThemeStudioState>,
) -> Result<(), FsError> {
    let quit = state.hub.take_quit();
    destroy_studio(&app);
    state.hub.studio_closed();
    if quit && let Some(main) = app.get_webview_window(MAIN_WINDOW) {
        main.close().map_err(io)?;
    }
    Ok(())
}

pub fn destroy_studio<R: Runtime>(app: &AppHandle<R>) {
    if let Some(window) = app.get_webview_window(STUDIO_WINDOW) {
        super::remember_studio(app);
        let _ = window.destroy();
    }
}

/// Closing the main window or quitting with unsaved colours: the studio asks. `true` =
/// hold the quit back; the second attempt always goes through.
pub fn hold_back_quit<R: Runtime>(app: &AppHandle<R>) -> bool {
    let hub = &app.state::<ThemeStudioState>().hub;
    if !(hub.must_ask() && hub.request_close(true)) {
        return false;
    }
    if let Some(window) = app.get_webview_window(STUDIO_WINDOW) {
        let _ = window.set_focus();
    }
    true
}

#[cfg(test)]
mod tests {
    use super::*;

    const STUDIO: (f64, f64) = (380.0, 760.0);
    const SCREEN: Rect = Rect {
        left: 0.0,
        top: 25.0,
        right: 1920.0,
        bottom: 1080.0,
    };

    fn main_at(left: f64, top: f64) -> Rect {
        Rect {
            left,
            top,
            right: left + 1100.0,
            bottom: top + 720.0,
        }
    }

    #[test]
    fn titles_are_short_and_plain() {
        assert!(title_ok("Live-Farbeditor"));
        assert!(title_ok(&"x".repeat(80)));
        for bad in ["", "   ", "a\nb", &"x".repeat(81)] {
            assert!(!title_ok(bad), "{bad:?}");
        }
    }

    #[test]
    fn opens_beside_the_main_window_if_there_is_room() {
        assert_eq!(
            initial_position(main_at(100.0, 80.0), SCREEN, STUDIO),
            (1212.0, 80.0)
        );
        // low main window: moved up so that the whole studio is on the screen
        assert_eq!(
            initial_position(main_at(100.0, 600.0), SCREEN, STUDIO),
            (1212.0, 320.0)
        );
    }

    #[test]
    fn opens_inside_at_the_right_edge_without_room() {
        assert_eq!(
            initial_position(main_at(700.0, 80.0), SCREEN, STUDIO),
            (1800.0 - 380.0 - 24.0, 144.0)
        );
        // main window sticks out of the screen: the studio stays on it
        let (x, y) = initial_position(main_at(1500.0, 900.0), SCREEN, STUDIO);
        assert_eq!((x, y), (1920.0 - 380.0, 320.0));
        // screen smaller than the studio: its top left corner is reachable
        let tiny = Rect {
            left: 0.0,
            top: 0.0,
            right: 300.0,
            bottom: 300.0,
        };
        assert_eq!(
            initial_position(main_at(0.0, 0.0), tiny, STUDIO),
            (0.0, 0.0)
        );
    }

    #[test]
    fn opens_tall_enough_for_the_whole_editor_if_the_screen_is() {
        assert_eq!(first_size(SCREEN), (380.0, 960.0));
        let laptop = Rect {
            bottom: 875.0,
            ..SCREEN
        };
        assert_eq!(first_size(laptop), (380.0, 850.0 - TITLE_BAR));
        let tiny = Rect {
            bottom: 300.0,
            ..SCREEN
        };
        assert_eq!(first_size(tiny), (380.0, MIN_SIZE.1));
    }

    #[test]
    fn grows_down_to_the_edge_of_the_screen_not_below() {
        // window at 100, title bar and borders of 30
        assert_eq!(allowed_height(700, 100.0, 30.0, SCREEN), 700.0);
        assert_eq!(allowed_height(100_000, 100.0, 30.0, SCREEN), 950.0);
        assert_eq!(allowed_height(0, 100.0, 30.0, SCREEN), MIN_SIZE.1);
        // no room at all: the smallest size, never less
        assert_eq!(allowed_height(700, 1000.0, 30.0, SCREEN), MIN_SIZE.1);
    }

    #[test]
    fn no_menu_action_while_the_studio_has_the_focus() {
        assert!(menu_event_passes(false));
        assert!(!menu_event_passes(true));
        // … and the one place that forwards menu events asks before it sends
        let src = include_str!("../commands.rs");
        let body = &src[src.find("pub fn forward_menu_event").unwrap()..];
        let ask = body.find("menu_event_passes(").expect("asked");
        assert!(ask < body.find("channel.send(").unwrap());
        // quitting stays possible, and goes the way that asks
        assert!(body.find("QUIT_ID").expect("quit") < ask);
    }
}
