//! Which window may call which command (design 084 E2). One place, asked for every
//! IPC call before it reaches a command: the main window may call everything as
//! before, the colour studio and the editor windows only their own few commands, any other
//! window nothing.

use crate::commands::MAIN_WINDOW;

/// Label of the live colour editor's window.
pub const STUDIO_WINDOW: &str = "theme-studio";

/// Everything the studio window may call.
pub const STUDIO_COMMANDS: &[&str] = &[
    "theme_studio_subscribe",
    "theme_studio_send",
    "theme_studio_close",
    "theme_studio_focus_main",
    "theme_studio_set_height",
    "theme_studio_pick_screen_color",
];

/// The built-in editor's windows are `editor-1`, `editor-2` … (design 090 E5).
pub const EDITOR_PREFIX: &str = "editor-";

/// Everything an editor window may call. None of these takes a path: Rust knows which file the
/// window shows. Settings and colour schemes are only read; the frame is the window's own.
pub const EDITOR_COMMANDS: &[&str] = &[
    "editor_subscribe",
    "editor_load",
    "editor_save",
    "editor_check",
    "editor_state",
    "editor_close",
    "load_settings",
    "load_themes",
    "set_window_chrome",
];

pub fn is_editor(window: &str) -> bool {
    window
        .strip_prefix(EDITOR_PREFIX)
        .is_some_and(|n| !n.is_empty() && n.bytes().all(|b| b.is_ascii_digit()))
}

pub fn allowed(window: &str, command: &str) -> bool {
    let list = match window {
        MAIN_WINDOW => return true,
        STUDIO_WINDOW => STUDIO_COMMANDS,
        w if is_editor(w) => EDITOR_COMMANDS,
        _ => return false,
    };
    // debug builds only: the reports of the real-window check
    list.contains(&command) || (cfg!(debug_assertions) && command == "debug_report")
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn main_may_call_everything() {
        for c in ["start_job", "list_directory", "theme_studio_open"] {
            assert!(allowed(MAIN_WINDOW, c), "{c}");
        }
    }

    #[test]
    fn studio_may_call_only_its_list() {
        for c in STUDIO_COMMANDS {
            assert!(allowed(STUDIO_WINDOW, c), "{c}");
        }
        for c in [
            "list_directory",
            "start_job",
            "run_shell",
            "save_themes",
            "theme_studio_open",
            "theme_studio_host_send",
            "",
        ] {
            assert!(!allowed(STUDIO_WINDOW, c), "{c}");
        }
    }

    #[test]
    fn editors_may_call_only_their_list() {
        for c in EDITOR_COMMANDS {
            assert!(allowed("editor-1", c) && allowed("editor-27", c), "{c}");
        }
        for c in [
            "editor_open",
            "list_directory",
            "read_preview",
            "start_job",
            "run_shell",
            "save_settings",
            "save_themes",
            "theme_studio_send",
        ] {
            assert!(!allowed("editor-1", c), "{c}");
        }
        for w in ["editor-", "editor", "editor-1x", "editor--1"] {
            assert!(!allowed(w, "editor_load"), "{w}");
        }
    }

    #[test]
    fn unknown_windows_may_call_nothing() {
        for w in ["other", "", "Main", "theme-studio-2"] {
            assert!(!allowed(w, "theme_studio_send"), "{w}");
            assert!(!allowed(w, "get_app_info"), "{w}");
        }
    }

    #[test]
    fn every_listed_command_is_registered() {
        let lib = include_str!("lib.rs");
        for c in STUDIO_COMMANDS.iter().chain(EDITOR_COMMANDS) {
            assert!(lib.contains(&format!("::{c}")), "{c}");
        }
        // one gate in front of every command
        assert!(lib.contains("window_gate::allowed("));
    }
}
