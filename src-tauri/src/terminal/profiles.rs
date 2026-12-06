//! Shell profiles of the terminal (design 080 E6/E7): which shells exist on this
//! machine. The frontend only ever names a profile **id**; the program and its
//! arguments are decided here and never travel over IPC.
//!
//! Adapted from `crates/dc-shell/src/profiles.rs` of
//! <https://github.com/krocon/dev-commander> (MIT, commit f457f7f) – without the
//! AI agent profiles and without custom profiles.

use crate::error::{FsError, FsErrorCode};
use crate::shell::ShellKind;
use serde::Serialize;
use std::path::{Path, PathBuf};

/// A shell this machine may have. `program` is absolute when `available`.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Profile {
    pub id: String,
    pub label: String,
    pub program: PathBuf,
    pub args: Vec<String>,
    pub available: bool,
}

/// What the frontend sees of a profile: no program, no arguments.
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct TerminalProfile {
    pub id: String,
    pub label: String,
    pub available: bool,
    /// The profile a spawn without an id uses.
    pub default: bool,
}

impl Profile {
    fn new(id: &str, label: &str, program: Option<PathBuf>, args: &[&str]) -> Self {
        Profile {
            id: id.to_string(),
            label: label.to_string(),
            available: program.is_some(),
            program: program.unwrap_or_default(),
            args: args.iter().map(|a| a.to_string()).collect(),
        }
    }

    /// How names are quoted for this shell (`terminal_quote_cd`, design 080 E13).
    pub fn quoting(&self) -> ShellKind {
        let program = self.program.clone();
        match self.id.as_str() {
            "cmd" => ShellKind::Cmd { program },
            "pwsh" | "powershell" => ShellKind::PowerShell { program },
            "fish" => ShellKind::Posix {
                program,
                fish: true,
            },
            _ => ShellKind::Posix {
                program,
                fish: false,
            },
        }
    }
}

/// All known shells of this platform, available or not.
pub fn detect() -> Vec<Profile> {
    detect_with(std::env::var_os("PATH").as_deref())
}

/// The profile a spawn without an id uses: `$SHELL` when it is one of the
/// detected shells (or any absolute executable), else the first available.
pub fn default_id(profiles: &[Profile]) -> Option<String> {
    #[cfg(unix)]
    if let Some(shell) = std::env::var_os("SHELL") {
        let shell = PathBuf::from(shell);
        if let Some(p) = profiles
            .iter()
            .find(|p| p.available && same_program(&p.program, &shell))
        {
            return Some(p.id.clone());
        }
    }
    profiles.iter().find(|p| p.available).map(|p| p.id.clone())
}

#[cfg(unix)]
fn same_program(a: &Path, b: &Path) -> bool {
    a == b || (a.file_name() == b.file_name() && b.is_absolute() && is_executable_file(b))
}

/// The list for the frontend.
pub fn public(profiles: &[Profile]) -> Vec<TerminalProfile> {
    let default = default_id(profiles);
    profiles
        .iter()
        .map(|p| TerminalProfile {
            id: p.id.clone(),
            label: p.label.clone(),
            available: p.available,
            default: default.as_deref() == Some(p.id.as_str()),
        })
        .collect()
}

/// The profile for `id` (`None` = default). Unknown or missing shells are refused –
/// there is no way to name a program.
pub fn resolve(id: Option<&str>) -> Result<Profile, FsError> {
    resolve_in(&detect(), id)
}

pub fn resolve_in(profiles: &[Profile], id: Option<&str>) -> Result<Profile, FsError> {
    let wanted = match id.map(str::trim).filter(|s| !s.is_empty()) {
        Some(id) => id.to_string(),
        None => default_id(profiles).ok_or_else(|| {
            FsError::new(FsErrorCode::TerminalProfile, "No shell was found", None)
        })?,
    };
    profiles
        .iter()
        .find(|p| p.id == wanted && p.available && p.program.is_absolute())
        .cloned()
        .ok_or_else(|| {
            FsError::new(
                FsErrorCode::TerminalProfile,
                "This shell is not available",
                None,
            )
        })
}

#[cfg(unix)]
fn detect_with(path_var: Option<&std::ffi::OsStr>) -> Vec<Profile> {
    let find = |name: &str, fallbacks: &[&str]| resolve_unix_binary(name, fallbacks, path_var);
    let mut profiles = vec![
        Profile::new(
            "zsh",
            "zsh",
            find(
                "zsh",
                &[
                    "/bin/zsh",
                    "/usr/bin/zsh",
                    "/opt/homebrew/bin/zsh",
                    "/usr/local/bin/zsh",
                ],
            ),
            &["-l"],
        ),
        Profile::new(
            "bash",
            "bash",
            find(
                "bash",
                &[
                    "/bin/bash",
                    "/usr/bin/bash",
                    "/opt/homebrew/bin/bash",
                    "/usr/local/bin/bash",
                ],
            ),
            &["-l"],
        ),
        Profile::new(
            "fish",
            "fish",
            find(
                "fish",
                &[
                    "/opt/homebrew/bin/fish",
                    "/usr/local/bin/fish",
                    "/usr/bin/fish",
                ],
            ),
            &["-l"],
        ),
        Profile::new("sh", "sh", find("sh", &["/bin/sh", "/usr/bin/sh"]), &[]),
    ];
    if let Some(pwsh) = find(
        "pwsh",
        &[
            "/opt/homebrew/bin/pwsh",
            "/usr/local/bin/pwsh",
            "/usr/bin/pwsh",
        ],
    ) {
        profiles.push(Profile::new("pwsh", "PowerShell", Some(pwsh), &["-NoLogo"]));
    }
    profiles
}

/// `PATH` first (NixOS, Homebrew), then the usual places – a GUI app on macOS has
/// a short `PATH`. Only absolute, executable files count.
#[cfg(unix)]
fn resolve_unix_binary(
    name: &str,
    fallbacks: &[&str],
    path_var: Option<&std::ffi::OsStr>,
) -> Option<PathBuf> {
    if let Some(found) = path_var.and_then(|p| find_in_path_list(name, p)) {
        return Some(found);
    }
    fallbacks
        .iter()
        .map(Path::new)
        .find(|p| is_executable_file(p))
        .map(Path::to_path_buf)
}

#[cfg(windows)]
fn detect_with(path_var: Option<&std::ffi::OsStr>) -> Vec<Profile> {
    let find = |name: &str| path_var.and_then(|p| find_in_path_list(name, p));
    let system = std::env::var_os("SystemRoot")
        .map(PathBuf::from)
        .unwrap_or_else(|| PathBuf::from(r"C:\Windows"))
        .join("System32");
    let powershell = Some(
        system
            .join("WindowsPowerShell")
            .join("v1.0")
            .join("powershell.exe"),
    )
    .filter(|p| p.is_file());
    let cmd = std::env::var_os("ComSpec")
        .map(PathBuf::from)
        .filter(|p| p.is_absolute() && p.is_file())
        .or_else(|| Some(system.join("cmd.exe")).filter(|p| p.is_file()));
    vec![
        Profile::new("pwsh", "PowerShell 7", find("pwsh.exe"), &["-NoLogo"]),
        Profile::new("powershell", "Windows PowerShell", powershell, &["-NoLogo"]),
        Profile::new("cmd", "Command Prompt", cmd, &[]),
        Profile::new("git-bash", "Git Bash", git_bash(), &["--login", "-i"]),
    ]
}

#[cfg(windows)]
fn git_bash() -> Option<PathBuf> {
    ["ProgramFiles", "ProgramFiles(x86)"]
        .iter()
        .filter_map(|key| std::env::var_os(key))
        .map(|root| PathBuf::from(root).join("Git").join("bin").join("bash.exe"))
        .find(|p| p.is_absolute() && p.is_file())
}

#[cfg(unix)]
fn is_executable_file(path: &Path) -> bool {
    use std::os::unix::fs::PermissionsExt;
    match std::fs::metadata(path) {
        Ok(meta) => meta.is_file() && (meta.permissions().mode() & 0o111 != 0),
        Err(_) => false,
    }
}

#[cfg(not(unix))]
fn is_executable_file(path: &Path) -> bool {
    path.is_file()
}

/// Only absolute `PATH` entries: a relative one (`.`) would make the folder the
/// app was started in decide which program runs.
fn find_in_path_list(binary: &str, path_var: &std::ffi::OsStr) -> Option<PathBuf> {
    std::env::split_paths(path_var)
        .filter(|dir| dir.is_absolute())
        .map(|dir| dir.join(binary))
        .find(|candidate| is_executable_file(candidate))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[cfg(unix)]
    #[test]
    fn unix_lists_zsh_bash_fish_and_sh_and_nothing_else_by_name() {
        let profiles = detect();
        let ids: Vec<&str> = profiles.iter().map(|p| p.id.as_str()).collect();
        for id in ["zsh", "bash", "fish", "sh"] {
            assert!(ids.contains(&id), "{id} missing");
        }
        // no AI agents, no custom profiles (design 080 E3/E7)
        assert!(
            ids.iter()
                .all(|id| ["zsh", "bash", "fish", "sh", "pwsh"].contains(id))
        );
        let sh = profiles.iter().find(|p| p.id == "sh").expect("sh");
        assert!(sh.available && sh.program.is_absolute());
    }

    #[test]
    fn available_profiles_have_absolute_programs() {
        for p in detect() {
            if p.available {
                assert!(p.program.is_absolute(), "{} is not absolute", p.id);
            }
        }
    }

    #[test]
    fn unknown_and_unavailable_profiles_are_refused() {
        let profiles = vec![
            Profile::new("zsh", "zsh", None, &["-l"]),
            Profile::new(
                "sh",
                "sh",
                Some(PathBuf::from(if cfg!(windows) {
                    r"C:\sh.exe"
                } else {
                    "/bin/sh"
                })),
                &[],
            ),
        ];
        assert_eq!(
            resolve_in(&profiles, Some("zsh")).unwrap_err().code,
            FsErrorCode::TerminalProfile
        );
        assert_eq!(
            resolve_in(&profiles, Some("/bin/echo")).unwrap_err().code,
            FsErrorCode::TerminalProfile
        );
        assert_eq!(resolve_in(&profiles, Some("sh")).unwrap().id, "sh");
        // no id = the default, which is the first available one here
        let fallback = resolve_in(&profiles, None).unwrap();
        assert!(fallback.available);
    }

    #[test]
    fn a_relative_program_is_never_available() {
        let profiles = vec![Profile::new("sh", "sh", Some(PathBuf::from("sh")), &[])];
        assert!(resolve_in(&profiles, Some("sh")).is_err());
    }

    #[cfg(unix)]
    #[test]
    fn path_lookup_wants_the_executable_bit_and_absolute_folders() {
        use std::os::unix::fs::PermissionsExt;
        let dir = tempfile::TempDir::new().expect("temp dir");
        let bin = dir.path().join("my shell");
        std::fs::write(&bin, "#!/bin/sh\n").expect("write");
        std::fs::set_permissions(&bin, std::fs::Permissions::from_mode(0o644)).expect("chmod");
        assert!(find_in_path_list("my shell", dir.path().as_os_str()).is_none());
        std::fs::set_permissions(&bin, std::fs::Permissions::from_mode(0o755)).expect("chmod");
        assert_eq!(
            find_in_path_list("my shell", dir.path().as_os_str()),
            Some(bin)
        );
        assert!(find_in_path_list("sh", std::ffi::OsStr::new(".")).is_none());
    }

    #[test]
    fn the_public_list_carries_no_program() {
        let json = serde_json::to_string(&public(&detect())).expect("json");
        assert!(!json.contains("program") && !json.contains("args") && !json.contains("/bin"));
    }

    #[test]
    fn quoting_follows_the_shell() {
        let fish = Profile::new("fish", "fish", Some(PathBuf::from("/usr/bin/fish")), &[]);
        assert!(matches!(
            fish.quoting(),
            ShellKind::Posix { fish: true, .. }
        ));
        let cmd = Profile::new("cmd", "cmd", Some(PathBuf::from(r"C:\cmd.exe")), &[]);
        assert!(matches!(cmd.quoting(), ShellKind::Cmd { .. }));
    }
}
