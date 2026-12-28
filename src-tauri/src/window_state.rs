//! Window geometry: restored in `setup` before the window becomes visible and
//! captured when the session is saved or the window closes. The frontend needs
//! no window permissions for this.

use crate::session::WindowGeometry;
use tauri::{
    LogicalPosition, LogicalSize, Monitor, PhysicalPosition, PhysicalSize, Runtime, WebviewWindow,
};

/// A monitor's work area in physical pixels.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct MonitorRect {
    pub x: i32,
    pub y: i32,
    pub width: u32,
    pub height: u32,
}

/// Minimum part of the title bar (px) that must lie on a monitor so the window
/// can still be grabbed – otherwise the saved position is ignored.
const GRAB_MARGIN: i64 = 48;
const MIN_SIZE: (u32, u32) = (640, 400);

/// True if the top strip of the window intersects one of the monitors.
pub fn is_reachable(geom: &WindowGeometry, monitors: &[MonitorRect]) -> bool {
    monitors.iter().any(|m| title_bar_on(geom, m))
}

fn title_bar_on(geom: &WindowGeometry, m: &MonitorRect) -> bool {
    let (wx, wy, ww) = (i64::from(geom.x), i64::from(geom.y), i64::from(geom.width));
    let (mx, my) = (i64::from(m.x), i64::from(m.y));
    let (mr, mb) = (mx + i64::from(m.width), my + i64::from(m.height));
    let overlap_x = (wx + ww).min(mr) - wx.max(mx);
    wy >= my - GRAB_MARGIN / 2 && wy + GRAB_MARGIN / 2 <= mb && overlap_x >= GRAB_MARGIN
}

/// Height left for the title bar and borders around the saved inner size.
const TITLE_BAR: u32 = 40;

/// Not larger than the screen its title bar is on, and with its lower edge on it: the
/// last one may have been larger, and the buttons are at the bottom.
fn fit(geom: &WindowGeometry, areas: &[MonitorRect]) -> WindowGeometry {
    let Some(m) = areas.iter().find(|m| title_bar_on(geom, m)) else {
        return *geom;
    };
    let height = geom.height.min(m.height.saturating_sub(TITLE_BAR));
    let bottom = i64::from(m.y) + i64::from(m.height);
    let lowest = bottom - i64::from(TITLE_BAR) - i64::from(height);
    WindowGeometry {
        y: i64::from(geom.y).min(lowest) as i32,
        width: geom.width.min(m.width),
        height,
        ..*geom
    }
}

/// The saved size, not below the smallest one of its window.
pub fn clamp_size(geom: &WindowGeometry, min: (u32, u32)) -> (u32, u32) {
    (geom.width.max(min.0), geom.height.max(min.1))
}

/// Pixels per unit of the saved geometry of the other windows (colour editor, editor). macOS places windows in points: they
/// mean the same on every screen, pixels depend on the scale of the screen a window is on.
fn unit(scale: f64) -> f64 {
    if cfg!(target_os = "macos") {
        scale
    } else {
        1.0
    }
}

fn in_units(m: &MonitorRect, unit: f64) -> MonitorRect {
    MonitorRect {
        x: (f64::from(m.x) / unit).round() as i32,
        y: (f64::from(m.y) / unit).round() as i32,
        width: (f64::from(m.width) / unit).round() as u32,
        height: (f64::from(m.height) / unit).round() as u32,
    }
}

/// Where the live colour editor's window (design 084 E20) or an editor window is – often on
/// another screen than the main window, so in points on macOS.
pub fn capture_other<R: Runtime>(window: &WebviewWindow<R>) -> Option<WindowGeometry> {
    if window.is_minimized().unwrap_or(false) {
        return None;
    }
    let geom = current(window)?;
    let rect = in_units(
        &MonitorRect {
            x: geom.x,
            y: geom.y,
            width: geom.width,
            height: geom.height,
        },
        unit(window.scale_factor().ok()?),
    );
    Some(WindowGeometry {
        x: rect.x,
        y: rect.y,
        width: rect.width,
        height: rect.height,
        maximized: false,
    })
}

/// Puts such a window where it was; `false` if that place is on no screen any more.
pub fn restore_other<R: Runtime>(
    window: &WebviewWindow<R>,
    geom: &WindowGeometry,
    min: (u32, u32),
) -> bool {
    let screens = window.available_monitors().unwrap_or_default();
    let monitors: Vec<MonitorRect> = screens
        .iter()
        .map(|m| in_units(&rect_of(m), unit(m.scale_factor())))
        .collect();
    if !is_reachable(geom, &monitors) {
        return false;
    }
    // without task bar, Dock and menu bar
    let areas: Vec<MonitorRect> = screens
        .iter()
        .map(|m| in_units(&work_area_of(m), unit(m.scale_factor())))
        .collect();
    let geom = &fit(geom, &areas);
    let (width, height) = clamp_size(geom, min);
    if cfg!(target_os = "macos") {
        let _ = window.set_size(LogicalSize::new(width, height));
        let _ = window.set_position(LogicalPosition::new(geom.x, geom.y));
    } else {
        // the position first: the size may depend on the scale of the screen
        let _ = window.set_position(PhysicalPosition::new(geom.x, geom.y));
        let _ = window.set_size(PhysicalSize::new(width, height));
    }
    true
}

fn rect_of(m: &Monitor) -> MonitorRect {
    MonitorRect {
        x: m.position().x,
        y: m.position().y,
        width: m.size().width,
        height: m.size().height,
    }
}

fn work_area_of(m: &Monitor) -> MonitorRect {
    let area = m.work_area();
    MonitorRect {
        x: area.position.x,
        y: area.position.y,
        width: area.size.width,
        height: area.size.height,
    }
}

/// Applies a saved geometry (size always, position only if reachable).
pub fn restore<R: Runtime>(window: &WebviewWindow<R>, geom: &WindowGeometry) {
    let (width, height) = clamp_size(geom, MIN_SIZE);
    let _ = window.set_size(PhysicalSize::new(width, height));
    let monitors: Vec<MonitorRect> = window
        .available_monitors()
        .unwrap_or_default()
        .iter()
        .map(rect_of)
        .collect();
    if is_reachable(geom, &monitors) {
        let _ = window.set_position(PhysicalPosition::new(geom.x, geom.y));
    }
    if geom.maximized {
        let _ = window.maximize();
    }
}

/// Current geometry. While maximised or minimised the last normal geometry
/// (`previous`) is kept, so un-maximising after a restart restores it.
pub fn capture<R: Runtime>(
    window: &WebviewWindow<R>,
    previous: Option<WindowGeometry>,
) -> Option<WindowGeometry> {
    let maximized = window.is_maximized().unwrap_or(false);
    let minimized = window.is_minimized().unwrap_or(false);
    if maximized || minimized {
        return previous
            .map(|p| WindowGeometry { maximized, ..p })
            .or_else(|| current(window).map(|g| WindowGeometry { maximized, ..g }));
    }
    current(window)
}

fn current<R: Runtime>(window: &WebviewWindow<R>) -> Option<WindowGeometry> {
    let pos = window.outer_position().ok()?;
    let size = window.inner_size().ok()?;
    Some(WindowGeometry {
        x: pos.x,
        y: pos.y,
        width: size.width,
        height: size.height,
        maximized: false,
    })
}

#[cfg(test)]
mod tests {
    use super::*;

    fn geom(x: i32, y: i32) -> WindowGeometry {
        WindowGeometry {
            x,
            y,
            width: 1000,
            height: 700,
            maximized: false,
        }
    }

    const MAIN: MonitorRect = MonitorRect {
        x: 0,
        y: 0,
        width: 1920,
        height: 1080,
    };
    const LEFT: MonitorRect = MonitorRect {
        x: -2560,
        y: -200,
        width: 2560,
        height: 1440,
    };

    #[test]
    fn position_on_a_monitor_is_reachable() {
        assert!(is_reachable(&geom(100, 100), &[MAIN]));
        assert!(is_reachable(&geom(-2000, -100), &[MAIN, LEFT]));
        // mostly off to the right, but 100 px of the title bar are still visible
        assert!(is_reachable(&geom(1820, 10), &[MAIN]));
    }

    #[test]
    fn position_off_all_monitors_is_not_reachable() {
        assert!(
            !is_reachable(&geom(-2000, -100), &[MAIN]),
            "monitor was unplugged"
        );
        assert!(
            !is_reachable(&geom(100, 1070), &[MAIN]),
            "title bar below the screen"
        );
        assert!(
            !is_reachable(&geom(1900, 10), &[MAIN]),
            "only 20 px visible"
        );
        assert!(!is_reachable(&geom(100, 100), &[]));
    }

    #[test]
    fn the_smallest_size_belongs_to_the_window() {
        let studio = WindowGeometry {
            width: 380,
            height: 680,
            ..geom(0, 0)
        };
        assert_eq!(clamp_size(&studio, (340, 520)), (380, 680));
        assert_eq!(clamp_size(&studio, (640, 400)), (640, 680));
    }

    #[test]
    fn a_window_from_a_larger_screen_fits_the_smaller_one() {
        let laptop = MonitorRect {
            x: 0,
            y: 25,
            width: 1512,
            height: 900,
        };
        let place = |x, y, width, height| WindowGeometry {
            x,
            y,
            width,
            height,
            maximized: false,
        };
        // the buttons at the bottom would be below the screen
        assert_eq!(
            fit(&place(300, 100, 420, 1300), &[laptop]),
            place(300, 25, 420, 900 - TITLE_BAR)
        );
        assert_eq!(
            fit(&place(300, 500, 420, 700), &[laptop]),
            place(300, 925 - TITLE_BAR as i32 - 700, 420, 700)
        );
        // fits: stays, also when it reaches over the side
        let beside = place(1300, 100, 420, 700);
        assert_eq!(fit(&beside, &[laptop]), beside);
        // the screen its title bar is on counts
        let left = place(-300, -100, 420, 1300);
        assert_eq!(fit(&left, &[MAIN, LEFT]), left);
        assert_eq!(fit(&left, &[MAIN]), left, "on no screen: not for us to say");
    }

    #[test]
    fn two_screens_with_different_scales_do_not_overlap_in_points() {
        // MacBook (2x) left, normal screen (1x) right: in pixels both cover x = 2000
        let retina = MonitorRect {
            x: 0,
            y: 0,
            width: 3024,
            height: 1964,
        };
        assert_eq!(
            in_units(&retina, 2.0),
            MonitorRect {
                x: 0,
                y: 0,
                width: 1512,
                height: 982
            }
        );
        assert_eq!(in_units(&LEFT, 1.0), LEFT);
    }
}
