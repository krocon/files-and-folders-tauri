//! Commands of the metadata feature (design 083): is ExifTool there, and all tags of one
//! file. Lists are read by the job `metadata`. Nothing here takes a program, an argument
//! or an environment from the frontend, and nothing that was read is logged.

use crate::commands::shell::tool_env;
use crate::commands::{MAIN_WINDOW, blocking, config_dir, resolve_input};
use crate::error::{FsError, FsErrorCode};
use crate::metadata::{MetaRecord, MetaTool, MetadataHub, ToolEnv};
use crate::settings;
use crate::url_download::tools::path_dirs;
use serde_json::{Map, Value};
use std::path::Path;
use std::sync::Arc;
use std::sync::atomic::AtomicBool;
use tauri::{AppHandle, Manager, Runtime, WebviewWindow};

const PROGRAM_SETTING: &str = "metadata.exiftoolPath";

/// The environment of a run from the settings, the tool environment and the app's cache
/// folder.
fn env_from(stored: &Map<String, Value>, env: &[(String, String)], cache: &Path) -> ToolEnv {
    let program = stored
        .get(PROGRAM_SETTING)
        .and_then(Value::as_str)
        .map(str::trim)
        .filter(|s| !s.is_empty());
    ToolEnv {
        program: program.map(Into::into),
        path_dirs: path_dirs(env),
        locale: env
            .iter()
            .filter(|(k, _)| k == "LANG" || k.starts_with("LC_"))
            .cloned()
            .collect(),
        home: cache.join("exiftool-home"),
        args_dir: cache.join("exiftool-args"),
    }
}

/// What the hub asks before every use. Blocks for the first read of the login shell
/// (design 061).
pub fn metadata_env(config: &Path, cache: &Path) -> ToolEnv {
    let stored = settings::load(&config.join(settings::FILE_NAME)).settings;
    env_from(&stored, &tool_env(config), cache)
}

/// The one hub of the app, shared with the job manager. Called once at the start.
pub fn init<R: Runtime>(app: &AppHandle<R>) {
    let (Ok(config), Ok(cache)) = (config_dir(app), app.path().app_cache_dir()) else {
        return;
    };
    let hub = Arc::new(MetadataHub::new(Arc::new(move || {
        metadata_env(&config, &cache)
    })));
    app.manage(hub.clone());
    app.state::<crate::commands::JobsState>()
        .manager
        .set_metadata_hub(hub);
}

/// The end of the app: kills what reads.
pub fn shutdown<R: Runtime>(app: &AppHandle<R>) {
    if let Some(hub) = app.try_state::<Arc<MetadataHub>>() {
        hub.shutdown();
    }
}

fn hub_of<R: Runtime>(app: &AppHandle<R>) -> Result<Arc<MetadataHub>, FsError> {
    app.try_state::<Arc<MetadataHub>>()
        .map(|hub| hub.inner().clone())
        .ok_or_else(|| {
            FsError::new(
                FsErrorCode::MetadataUnsupported,
                "Metadata is not available here",
                None,
            )
        })
}

fn main_only<R: Runtime>(window: &WebviewWindow<R>) -> Result<(), FsError> {
    if window.label() == MAIN_WINDOW {
        Ok(())
    } else {
        Err(FsError::new(
            FsErrorCode::MetadataUnsupported,
            "Metadata is only available in the main window",
            None,
        ))
    }
}

fn local_only(path: &str) -> Result<(), FsError> {
    if crate::remote::is_remote(path) {
        Err(FsError::at(
            FsErrorCode::RemoteUnsupported,
            "Metadata cannot be read on a server",
            path,
        ))
    } else {
        Ok(())
    }
}

/// All tags of one file (blocks). Folders and entries of archives are refused.
fn record_of(hub: &MetadataHub, file: &Path) -> Result<MetaRecord, FsError> {
    let virtual_entry =
        std::fs::symlink_metadata(file).is_err() && crate::archive::resolve(file).is_some();
    if virtual_entry || file.is_dir() {
        return Err(FsError::new(
            FsErrorCode::MetadataUnsupported,
            "Metadata is read from files only",
            Some(file),
        ));
    }
    let metas = hub.get(&[file.to_path_buf()], &AtomicBool::new(false))?;
    // one entry per file
    let meta = metas
        .into_iter()
        .next()
        .ok_or_else(|| FsError::new(FsErrorCode::MetadataFailed, "Nothing was read", Some(file)))?;
    Ok(MetaRecord {
        state: meta.state,
        tags: meta.tags.clone(),
    })
}

/// Whether ExifTool is there and usable; runs only `-ver`.
#[tauri::command]
pub async fn metadata_status<R: Runtime>(
    app: AppHandle<R>,
    window: WebviewWindow<R>,
) -> Result<MetaTool, FsError> {
    main_only(&window)?;
    let hub = hub_of(&app)?;
    blocking("Looking for ExifTool", move || Ok(hub.status())).await
}

/// The metadata of one file.
#[tauri::command]
pub async fn read_metadata<R: Runtime>(
    app: AppHandle<R>,
    window: WebviewWindow<R>,
    path: String,
) -> Result<MetaRecord, FsError> {
    main_only(&window)?;
    local_only(&path)?;
    let file = resolve_input(&app, &path)?;
    let hub = hub_of(&app)?;
    blocking("Reading the metadata", move || record_of(&hub, &file)).await
}

#[cfg(all(test, unix))]
mod tests {
    use super::*;
    use crate::metadata::tests::unix::Fake;
    use serde_json::json;

    #[test]
    fn the_environment_comes_from_the_settings_and_the_tool_environment() {
        let stored = json!({"metadata.exiftoolPath": " /opt/x/exiftool "});
        let env = vec![
            ("PATH".to_string(), "/a:/b".to_string()),
            ("LANG".to_string(), "de_DE.UTF-8".to_string()),
            ("LC_ALL".to_string(), "C".to_string()),
            ("PERL5LIB".to_string(), "/evil".to_string()),
        ];
        let got = env_from(stored.as_object().unwrap(), &env, Path::new("/cache"));
        assert_eq!(got.program, Some("/opt/x/exiftool".into()));
        assert_eq!(got.path_dirs, [Path::new("/a"), Path::new("/b")]);
        assert_eq!(
            got.locale,
            [env[1].clone(), env[2].clone()],
            "only the locale"
        );
        assert_eq!(got.home, Path::new("/cache/exiftool-home"));
        assert_eq!(got.args_dir, Path::new("/cache/exiftool-args"));
        for stored in [json!({}), json!({"metadata.exiftoolPath": "  "})] {
            let got = env_from(stored.as_object().unwrap(), &env, Path::new("/cache"));
            assert_eq!(got.program, None);
        }
    }

    #[test]
    fn one_file_is_read_with_all_its_tags() {
        let f = Fake::new();
        let hub = f.hub().0;
        let record = record_of(&hub, &f.file("a.jpg")).unwrap();
        assert_eq!(
            serde_json::to_value(record).unwrap(),
            json!({"state": "ok", "tags": [{
                "group0": "File", "group1": "File", "name": "FileType",
                "text": "JPEG", "raw": null, "binary": false, "truncated": false
            }]})
        );
    }

    #[test]
    fn folders_and_archive_entries_are_not_read() {
        let f = Fake::new();
        let hub = f.hub().0;
        let dir = tempfile::tempdir().unwrap();
        let zip = dir.path().join("a.zip");
        let mut writer = zip::ZipWriter::new(std::fs::File::create(&zip).unwrap());
        writer
            .start_file("in.jpg", zip::write::SimpleFileOptions::default())
            .unwrap();
        writer.finish().unwrap();
        for path in [dir.path().to_path_buf(), zip.join("in.jpg")] {
            let error = record_of(&hub, &path).err().unwrap();
            assert_eq!(error.code, FsErrorCode::MetadataUnsupported, "{path:?}");
        }
        assert!(f.runs().is_empty());
    }

    #[test]
    fn a_server_path_is_refused() {
        assert_eq!(
            local_only("remote://p1/a.jpg").err().map(|e| e.code),
            Some(FsErrorCode::RemoteUnsupported)
        );
        assert!(local_only("/a.jpg").is_ok());
    }
}
