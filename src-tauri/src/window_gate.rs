//! Which window may call which command (design 084 E2). One place, asked for every
//! IPC call before it reaches a command: the main window may call everything as
//! before, the colour studio only its own few commands, any other window nothing.

use crate::commands::MAIN_WINDOW;

/// Label of the live colour editor's window.
pub const STUDIO_WINDOW: &str = "theme-studio";

/// Everything the studio window may call.
pub const STUDIO_COMMANDS: &[&str] = &[
    "theme_studio_subscribe",
    "theme_studio_send",
    "theme_studio_close",
    "theme_studio_focus_main",
    "theme_studio_pick_screen_color",
];

pub fn allowed(window: &str, command: &str) -> bool {
    match window {
        MAIN_WINDOW => true,
        STUDIO_WINDOW => {
            STUDIO_COMMANDS.contains(&command)
                // debug builds only: the reports of the real-window check
                || (cfg!(debug_assertions) && command == "debug_report")
        }
        _ => false,
    }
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
    fn unknown_windows_may_call_nothing() {
        for w in ["other", "", "Main", "theme-studio-2"] {
            assert!(!allowed(w, "theme_studio_send"), "{w}");
            assert!(!allowed(w, "get_app_info"), "{w}");
        }
    }

    #[test]
    fn every_listed_command_is_registered() {
        // comes with prompt 087 (the eyedropper for the whole screen)
        const LATER: &str = "theme_studio_pick_screen_color";
        let lib = include_str!("lib.rs");
        for c in STUDIO_COMMANDS.iter().filter(|c| **c != LATER) {
            assert!(lib.contains(&format!("::{c}")), "{c}");
        }
        // one gate in front of every command
        assert!(lib.contains("window_gate::allowed("));
    }
}
