//! Commands of the Mole dialog (design 082): what is installed, protect a row of the
//! preview, where a row lies, open the project page. The jobs themselves are started
//! like every job (`start_job`) – their specs carry nothing. Nothing here takes a path,
//! a program or an argument from the frontend: a row is addressed as (report id, index)
//! and looked up in the preview Rust keeps.

use crate::commands::shell::tool_env;
use crate::commands::{blocking, config_dir, home_dir};
use crate::error::{FsError, FsErrorCode};
use crate::mole::locate::{MIN_VERSION, find_brew, find_mole, known_dirs, version_of};
use crate::mole::preview::{Report, Row};
use crate::mole::whitelist::{self, ProtectError};
use crate::mole::{MoleEnv, MoleHub, MoleOp};
use crate::url_download::tools::path_dirs;
use serde::Serialize;
use std::path::Path;
use std::sync::Arc;
use std::time::Duration;
use tauri::{AppHandle, Runtime, State, WebviewWindow};

/// The project page – fixed, nothing from the frontend.
pub const HOMEPAGE: &str = "https://github.com/tw93/Mole";
/// A run that prints nothing for this long is ended.
const SILENCE_LIMIT: Duration = Duration::from_secs(600);

/// The one hub of the app: shared with the job manager.
pub struct MoleState {
    pub hub: Arc<MoleHub>,
}

impl Default for MoleState {
    fn default() -> Self {
        Self {
            hub: MoleHub::new(),
        }
    }
}

/// Programs and places of Mole, resolved now. Blocks for the first read of the login
/// shell (design 061).
pub fn mole_env(config: &Path, home: &Path) -> MoleEnv {
    let supported = cfg!(target_os = "macos");
    let env = if supported {
        tool_env(config)
    } else {
        Vec::new()
    };
    let (mole, brew) = if supported {
        let known = known_dirs();
        (find_mole(&known, &path_dirs(&env)), find_brew(&known))
    } else {
        (None, None)
    };
    let mole_config = home.join(".config").join("mole");
    MoleEnv {
        supported,
        mole,
        brew,
        env,
        home: home.to_path_buf(),
        list_file: mole_config.join("clean-list.txt"),
        whitelist_file: mole_config.join("whitelist"),
        silence_limit: SILENCE_LIMIT,
    }
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize)]
#[serde(rename_all = "camelCase")]
pub enum MoleInstallState {
    Ok,
    Missing,
    TooOld,
    /// `mo` is there but does not say its version.
    Broken,
    Unsupported,
}

#[derive(Debug, Clone, PartialEq, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct MoleStatus {
    pub supported: bool,
    pub state: MoleInstallState,
    pub version: Option<String>,
    /// Homebrew is at one of its known places (the app could install Mole).
    pub brew: bool,
    pub whitelist_path: String,
    /// The folder of the whitelist, for "show the whitelist" (the frontend splits no paths).
    pub whitelist_dir: String,
    /// The Mole job that runs now.
    pub running: Option<MoleOp>,
    /// The last preview of this session.
    pub last_report: Option<Report>,
}

/// Runs only `mo --version` – nothing is scanned.
pub fn status_of(env: &MoleEnv, hub: &MoleHub) -> MoleStatus {
    let (state, version) = if !env.supported {
        (MoleInstallState::Unsupported, None)
    } else {
        match &env.mole {
            None => (MoleInstallState::Missing, None),
            Some(mole) => match version_of(mole, &crate::jobs::mole::child_env(env)) {
                None => (MoleInstallState::Broken, None),
                Some(v) if v < MIN_VERSION => (MoleInstallState::TooOld, Some(v.to_string())),
                Some(v) => (MoleInstallState::Ok, Some(v.to_string())),
            },
        }
    };
    MoleStatus {
        supported: env.supported,
        state,
        version,
        brew: env.brew.is_some(),
        whitelist_path: env.whitelist_file.to_string_lossy().into_owned(),
        whitelist_dir: env
            .whitelist_file
            .parent()
            .map(|d| d.to_string_lossy().into_owned())
            .unwrap_or_default(),
        running: hub.running(),
        last_report: hub.last(),
    }
}

/// The row `index` of the preview `report_id` – only of the preview Rust still has.
fn row_of(hub: &MoleHub, report_id: &str, index: usize) -> Result<(Report, Row), FsError> {
    let stale = || FsError::new(FsErrorCode::MoleNoPreview, "This preview is gone", None);
    let report = hub
        .last()
        .filter(|r| !r.id.is_empty() && r.id == report_id)
        .ok_or_else(stale)?;
    let row = report.rows.get(index).cloned().ok_or_else(stale)?;
    Ok((report, row))
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct MoleProtected {
    pub added: bool,
    /// Patterns in the whitelist now.
    pub protected: usize,
}

/// Adds the path of a row to Mole's whitelist (design 082 E6).
pub fn protect_row(
    hub: &MoleHub,
    env: &MoleEnv,
    report_id: &str,
    index: usize,
) -> Result<MoleProtected, FsError> {
    let (report, row) = row_of(hub, report_id, index)?;
    let refuse = |message: &str| {
        FsError::new(
            FsErrorCode::MoleNotProtectable,
            message,
            Some(Path::new(&row.path)),
        )
    };
    match whitelist::protect(&env.whitelist_file, &report.protected, &row.path, &env.home) {
        Ok(done) => Ok(MoleProtected {
            added: done.added,
            protected: done.patterns,
        }),
        Err(ProtectError::NotLiteral) => Err(refuse("Mole would not read this path as itself")),
        Err(ProtectError::InTrash) => Err(refuse("A single entry of the Trash")),
        Err(ProtectError::Missing) => Err(refuse("The active patterns are not known")),
        Err(ProtectError::Unsafe) => Err(refuse("The whitelist is not a plain file")),
        Err(ProtectError::Io(kind)) => Err(FsError::from_io(
            &std::io::Error::from(kind),
            &env.whitelist_file,
        )),
    }
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct MoleRowLocation {
    /// The folder to show …
    pub dir: String,
    /// … and the entry in it.
    pub path: String,
}

/// Where a row lies, for "show in panel" – the parent comes from `std::path`.
pub fn locate_row(
    hub: &MoleHub,
    report_id: &str,
    index: usize,
) -> Result<MoleRowLocation, FsError> {
    let (_, row) = row_of(hub, report_id, index)?;
    let dir = Path::new(&row.path)
        .parent()
        .ok_or_else(|| FsError::new(FsErrorCode::InvalidPath, "No folder above", None))?;
    Ok(MoleRowLocation {
        dir: dir.to_string_lossy().into_owned(),
        path: row.path,
    })
}

fn main_only<R: Runtime>(window: &WebviewWindow<R>) -> Result<(), FsError> {
    if window.label() == crate::commands::MAIN_WINDOW {
        Ok(())
    } else {
        Err(FsError::new(
            FsErrorCode::MoleUnsupported,
            "Mole is only available in the main window",
            None,
        ))
    }
}

/// What is installed, whether a Mole job runs, and the last preview.
#[tauri::command]
pub async fn mole_status<R: Runtime>(
    app: AppHandle<R>,
    window: WebviewWindow<R>,
    state: State<'_, MoleState>,
) -> Result<MoleStatus, FsError> {
    main_only(&window)?;
    let (config, home) = (config_dir(&app)?, home_dir(&app)?);
    let hub = state.hub.clone();
    blocking("Looking for Mole", move || {
        Ok(status_of(&mole_env(&config, &home), &hub))
    })
    .await
}

/// "Protect": the path of row `row` of preview `report_id` goes into Mole's whitelist.
#[tauri::command]
pub async fn mole_protect<R: Runtime>(
    app: AppHandle<R>,
    window: WebviewWindow<R>,
    state: State<'_, MoleState>,
    report_id: String,
    row: usize,
) -> Result<MoleProtected, FsError> {
    main_only(&window)?;
    let (config, home) = (config_dir(&app)?, home_dir(&app)?);
    let hub = state.hub.clone();
    blocking("Protecting the path", move || {
        protect_row(&hub, &mole_env(&config, &home), &report_id, row)
    })
    .await
}

/// The folder and entry of a row, for "show in panel".
#[tauri::command]
pub async fn mole_locate_row<R: Runtime>(
    window: WebviewWindow<R>,
    state: State<'_, MoleState>,
    report_id: String,
    row: usize,
) -> Result<MoleRowLocation, FsError> {
    main_only(&window)?;
    locate_row(&state.hub, &report_id, row)
}

/// Opens Mole's project page in the default browser.
#[tauri::command]
pub async fn mole_open_homepage<R: Runtime>(window: WebviewWindow<R>) -> Result<(), FsError> {
    main_only(&window)?;
    blocking("Opening the project page", || {
        open::that_detached(HOMEPAGE).map_err(|e| {
            FsError::new(
                FsErrorCode::ProgramNotFound,
                format!("No browser: {e}"),
                None,
            )
        })
    })
    .await
}

#[cfg(all(test, unix))]
mod tests {
    use super::*;
    use crate::mole::preview::{Note, System};
    use std::fs;
    use std::os::unix::fs::PermissionsExt;
    use std::path::PathBuf;
    use tempfile::{TempDir, tempdir};

    fn env_in(d: &TempDir, version: Option<&str>) -> MoleEnv {
        let mole = version.map(|v| {
            let p = d.path().join("mo");
            fs::write(&p, format!("#!/bin/sh\necho \"{v}\"\n")).unwrap();
            fs::set_permissions(&p, fs::Permissions::from_mode(0o755)).unwrap();
            p
        });
        MoleEnv {
            supported: true,
            mole,
            brew: None,
            env: Vec::new(),
            home: d.path().join("home ä"),
            list_file: d.path().join("list"),
            whitelist_file: d.path().join("cfg").join("whitelist"),
            silence_limit: Duration::from_secs(1),
        }
    }

    fn row(path: &str, trash: bool) -> Row {
        Row {
            section: "Sec".into(),
            path: path.into(),
            size_text: "1KB".into(),
            size_bytes: Some(1024),
            note: None,
            trash,
        }
    }

    fn hub_with(rows: Vec<Row>, protected: &[&str]) -> Arc<MoleHub> {
        let hub = MoleHub::new();
        hub.store(Report {
            id: "r1".into(),
            recognised: true,
            rows,
            notes: vec![Note {
                section: "Sec".into(),
                text: "x".into(),
            }],
            protected: protected.iter().map(|p| p.to_string()).collect(),
            system: System::Skipped,
            ..Report::default()
        });
        hub
    }

    fn code<T>(r: Result<T, FsError>) -> Option<FsErrorCode> {
        r.err().map(|e| e.code)
    }

    #[test]
    fn the_states() {
        let d = tempdir().unwrap();
        let hub = MoleHub::new();
        let state = |env: &MoleEnv| {
            let s = status_of(env, &hub);
            (s.state, s.version)
        };
        assert_eq!(state(&env_in(&d, None)), (MoleInstallState::Missing, None));
        assert_eq!(
            state(&env_in(&d, Some("Mole version 1.53.0"))),
            (MoleInstallState::Ok, Some("1.53.0".into()))
        );
        assert_eq!(
            state(&env_in(&d, Some("Mole version 1.52.9"))),
            (MoleInstallState::TooOld, Some("1.52.9".into()))
        );
        assert_eq!(
            state(&env_in(&d, Some("something else"))),
            (MoleInstallState::Broken, None)
        );
        let off = MoleEnv {
            supported: false,
            ..env_in(&d, Some("Mole version 1.53.0"))
        };
        assert_eq!(state(&off), (MoleInstallState::Unsupported, None));
        assert!(!status_of(&off, &hub).supported);
    }

    #[test]
    fn the_status_tells_what_runs_and_what_was_found() {
        let d = tempdir().unwrap();
        let env = MoleEnv {
            brew: Some(PathBuf::from("/opt/homebrew/bin/brew")),
            ..env_in(&d, None)
        };
        let hub = hub_with(vec![row("/a", false)], &[]);
        let run = hub.begin(MoleOp::Install).ok().unwrap();
        let s = status_of(&env, &hub);
        assert!(s.brew);
        assert_eq!(s.running, Some(MoleOp::Install));
        assert_eq!(s.last_report.as_ref().map(|r| r.id.as_str()), Some("r1"));
        assert_eq!(s.whitelist_path, env.whitelist_file.to_string_lossy());
        assert_eq!(
            s.whitelist_dir,
            env.whitelist_file.parent().unwrap().to_string_lossy()
        );
        drop(run);
        let v = serde_json::to_value(status_of(&env, &hub)).unwrap();
        assert_eq!(v["state"], "missing");
        assert_eq!(
            v["whitelistPath"],
            env.whitelist_file.to_string_lossy().as_ref()
        );
        assert!(v["running"].is_null());
        assert_eq!(v["lastReport"]["id"], "r1");
    }

    #[test]
    fn protecting_a_row_writes_its_path() {
        let d = tempdir().unwrap();
        let env = env_in(&d, None);
        let hub = hub_with(vec![row("/x/cache ä", false)], &["/keep/*"]);
        let got = protect_row(&hub, &env, "r1", 0).unwrap();
        assert_eq!(
            got,
            MoleProtected {
                added: true,
                protected: 2
            }
        );
        assert_eq!(
            fs::read_to_string(&env.whitelist_file).unwrap(),
            "/keep/*\n/x/cache ä\n"
        );
    }

    #[test]
    fn the_trash_row_protects_the_whole_trash() {
        let d = tempdir().unwrap();
        let env = env_in(&d, None);
        let trash = env.home.join(".Trash").to_string_lossy().into_owned();
        let hub = hub_with(vec![row(&trash, true)], &["/keep/*"]);
        protect_row(&hub, &env, "r1", 0).unwrap();
        assert!(
            fs::read_to_string(&env.whitelist_file)
                .unwrap()
                .ends_with(&format!("{trash}\n"))
        );
    }

    #[test]
    fn only_rows_of_the_preview_we_still_have() {
        let d = tempdir().unwrap();
        let env = env_in(&d, None);
        let hub = hub_with(vec![row("/x", false)], &["/keep/*"]);
        for (id, index) in [("r0", 0), ("", 0), ("r1", 1), ("r1", usize::MAX)] {
            assert_eq!(
                code(protect_row(&hub, &env, id, index)),
                Some(FsErrorCode::MoleNoPreview),
                "{id} {index}"
            );
            assert_eq!(
                code(locate_row(&hub, id, index)),
                Some(FsErrorCode::MoleNoPreview)
            );
        }
        assert!(!env.whitelist_file.exists());
        // no preview at all
        assert_eq!(
            code(protect_row(&MoleHub::new(), &env, "r1", 0)),
            Some(FsErrorCode::MoleNoPreview)
        );
    }

    #[test]
    fn what_cannot_be_protected_says_so() {
        let d = tempdir().unwrap();
        let env = env_in(&d, None);
        // a wildcard in a real name, and no active patterns to start a new file with
        let hub = hub_with(vec![row("/x/a*b", false)], &["/keep/*"]);
        let e = protect_row(&hub, &env, "r1", 0).unwrap_err();
        assert_eq!(e.code, FsErrorCode::MoleNotProtectable);
        assert_eq!(e.path.as_deref(), Some("/x/a*b"));
        let hub = hub_with(vec![row("/x", false)], &[]);
        assert_eq!(
            code(protect_row(&hub, &env, "r1", 0)),
            Some(FsErrorCode::MoleNotProtectable)
        );
        assert!(!env.whitelist_file.exists());
    }

    #[test]
    fn where_a_row_lies() {
        let hub = hub_with(
            vec![
                row("/Users/d ä/Library/Caches/x y", false),
                row("/Users/d ä/.Trash", true),
            ],
            &[],
        );
        assert_eq!(
            locate_row(&hub, "r1", 0).unwrap(),
            MoleRowLocation {
                dir: "/Users/d ä/Library/Caches".into(),
                path: "/Users/d ä/Library/Caches/x y".into()
            }
        );
        // the Trash row: the home folder, cursor on `.Trash`
        assert_eq!(locate_row(&hub, "r1", 1).unwrap().dir, "/Users/d ä");
    }

    #[test]
    fn the_env_of_this_machine() {
        let d = tempdir().unwrap();
        let env = mole_env(d.path(), Path::new("/Users/demo"));
        assert_eq!(env.supported, cfg!(target_os = "macos"));
        assert_eq!(
            env.list_file,
            Path::new("/Users/demo/.config/mole/clean-list.txt")
        );
        assert_eq!(
            env.whitelist_file,
            Path::new("/Users/demo/.config/mole/whitelist")
        );
        assert_eq!(env.silence_limit, Duration::from_secs(600));
        if let Some(brew) = &env.brew {
            assert!(known_dirs().iter().any(|k| brew.starts_with(k)));
        }
    }
}
