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
    let (wx, wy, ww) = (i64::from(geom.x), i64::from(geom.y), i64::from(geom.width));
    monitors.iter().any(|m| {
        let (mx, my) = (i64::from(m.x), i64::from(m.y));
        let (mr, mb) = (mx + i64::from(m.width), my + i64::from(m.height));
        let overlap_x = (wx + ww).min(mr) - wx.max(mx);
        wy >= my - GRAB_MARGIN / 2 && wy + GRAB_MARGIN / 2 <= mb && overlap_x >= GRAB_MARGIN
    })
}

/// The saved size, not below the smallest one of its window.
pub fn clamp_size(geom: &WindowGeometry, min: (u32, u32)) -> (u32, u32) {
    (geom.width.max(min.0), geom.height.max(min.1))
}

/// Pixels per unit of the studio's saved geometry. macOS places windows in points: they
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

/// Where the live colour editor's window is (design 084 E20) – often on another screen
/// than the main window, so in points on macOS.
pub fn capture_studio<R: Runtime>(window: &WebviewWindow<R>) -> Option<WindowGeometry> {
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

/// Puts the studio where it was; `false` if that place is on no screen any more.
pub fn restore_studio<R: Runtime>(
    window: &WebviewWindow<R>,
    geom: &WindowGeometry,
    min: (u32, u32),
) -> bool {
    let monitors: Vec<MonitorRect> = window
        .available_monitors()
        .unwrap_or_default()
        .iter()
        .map(|m| in_units(&rect_of(m), unit(m.scale_factor())))
        .collect();
    if !is_reachable(geom, &monitors) {
        return false;
    }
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
