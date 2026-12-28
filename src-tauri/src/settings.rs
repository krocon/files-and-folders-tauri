//! User settings (`settings.json` in the app config directory, design 015 E1/E2):
//! scalar preferences and small remembered lists. The schema is shared with the
//! frontend (`src/app/core/settings/settings-schema.json`, included at compile
//! time). Rust is the boundary: known keys keep only valid values, unknown keys
//! (a newer version) are kept within limits, values equal to the default are
//! dropped. Problems are reported as codes – the frontend translates them.
//! Also the export/import of all settings files as one bundle (E4).
//! Keep in sync with `src/app/core/settings/settings.models.ts`.

use crate::error::{FsError, FsErrorCode};
use crate::fs_atomic::{keep_broken_file, write_atomic};
use crate::{buttons, file_actions, filetypes, keymap, rename_presets, starter, themes, tools};
use serde::{Deserialize, Serialize};
use serde_json::{Map, Value};
use std::collections::BTreeMap;
use std::fs;
use std::io::{self, Read, Write};
use std::path::{Path, PathBuf};
use std::sync::LazyLock;

pub const FILE_NAME: &str = "settings.json";
pub const VERSION: u32 = 1;
/// Unknown keys kept from a newer version.
pub const MAX_UNKNOWN_KEYS: usize = 200;
pub const MAX_KEY_LEN: usize = 100;
/// Size limit of one unknown value (serialised).
pub const MAX_UNKNOWN_VALUE_BYTES: usize = 4096;
/// Size limit of `settings.json` when reading.
pub const MAX_FILE_BYTES: u64 = 1024 * 1024;
/// Size limit of a settings export when importing.
pub const MAX_BUNDLE_BYTES: u64 = 2 * 1024 * 1024;
pub const BUNDLE_FORMAT: &str = "files-and-folders-settings";
pub const BUNDLE_VERSION: u32 = 1;
pub const BUNDLE_FILE_STEM: &str = "files-and-folders-settings";
/// Parts of a bundle (`import_settings` takes a subset).
pub const PARTS: [&str; 11] = [
    "settings",
    "keymap",
    "themes",
    "renamePresets",
    "tools",
    "buttons",
    "fileTypes",
    "starter",
    "fileActions",
    "urlDownload",
    "connections",
];

const SCHEMA_JSON: &str = include_str!("../../src/app/core/settings/settings-schema.json");

#[derive(Debug, Clone, PartialEq, Deserialize)]
#[serde(rename_all = "camelCase", tag = "type")]
pub enum Spec {
    Bool {
        default: bool,
    },
    Enum {
        values: Vec<String>,
        default: String,
    },
    Int {
        min: i64,
        max: i64,
        default: i64,
    },
    /// A short free text (the path of a program, design 078): no control characters.
    String {
        default: String,
        #[serde(rename = "maxLength")]
        max_length: usize,
    },
    /// A remembered list (recent searches …): an array, bounded in items and bytes.
    Json {
        default: Value,
        #[serde(rename = "maxItems")]
        max_items: usize,
        #[serde(rename = "maxBytes")]
        max_bytes: usize,
    },
}

impl Spec {
    pub fn default_value(&self) -> Value {
        match self {
            Spec::Bool { default } => Value::Bool(*default),
            Spec::Enum { default, .. } => Value::String(default.clone()),
            Spec::Int { default, .. } => Value::from(*default),
            Spec::String { default, .. } => Value::String(default.clone()),
            Spec::Json { default, .. } => default.clone(),
        }
    }

    pub fn accepts(&self, v: &Value) -> bool {
        match self {
            Spec::Bool { .. } => v.is_boolean(),
            Spec::Enum { values, .. } => v.as_str().is_some_and(|s| values.iter().any(|x| x == s)),
            Spec::Int { min, max, .. } => v.as_i64().is_some_and(|n| n >= *min && n <= *max),
            Spec::String { max_length, .. } => v.as_str().is_some_and(|s| {
                s.chars().count() <= *max_length && !s.chars().any(char::is_control)
            }),
            Spec::Json {
                max_items,
                max_bytes,
                ..
            } => {
                v.as_array().is_some_and(|a| a.len() <= *max_items)
                    && serde_json::to_vec(v).is_ok_and(|b| b.len() <= *max_bytes)
            }
        }
    }
}

/// The settings schema (key → spec), parsed once.
pub static SCHEMA: LazyLock<BTreeMap<String, Spec>> = LazyLock::new(|| {
    serde_json::from_str(SCHEMA_JSON).expect("settings-schema.json is valid (tested)")
});

#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct SettingsWarning {
    /// `broken` | `unreadable` | `newer_version` | `invalid_value` | `unknown_dropped` | `not_saved`;
    /// import: `part_skipped` | `part_failed` (key = part, path = its file)
    pub code: String,
    pub key: Option<String>,
    pub path: Option<String>,
}

impl SettingsWarning {
    pub(crate) fn new(code: &str, key: Option<&str>, path: Option<&Path>) -> Self {
        Self {
            code: code.into(),
            key: key.map(Into::into),
            path: path.map(|p| p.to_string_lossy().into_owned()),
        }
    }
}

#[derive(Debug, Clone, PartialEq, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct LoadedSettings {
    /// Only the values that differ from the defaults (plus unknown keys).
    pub settings: Map<String, Value>,
    pub warnings: Vec<SettingsWarning>,
    /// `false` = do not write the file (newer version, or a broken file stayed in place).
    pub persist: bool,
}

/// Keeps valid known values that differ from the default and bounded unknown keys.
pub fn sanitize(input: Map<String, Value>) -> (Map<String, Value>, Vec<SettingsWarning>) {
    let mut out = Map::new();
    let mut warnings = Vec::new();
    let mut unknown = 0usize;
    for (key, value) in input {
        let value = legacy_value(&key, value);
        match SCHEMA.get(&key) {
            Some(spec) if spec.accepts(&value) => {
                if value != spec.default_value() {
                    out.insert(key, value);
                }
            }
            Some(_) => warnings.push(SettingsWarning::new("invalid_value", Some(&key), None)),
            None => {
                let small = key.len() <= MAX_KEY_LEN
                    && !key.is_empty()
                    && serde_json::to_vec(&value).is_ok_and(|b| b.len() <= MAX_UNKNOWN_VALUE_BYTES);
                if small && unknown < MAX_UNKNOWN_KEYS {
                    unknown += 1;
                    out.insert(key, value);
                } else {
                    warnings.push(SettingsWarning::new("unknown_dropped", Some(&key), None));
                }
            }
        }
    }
    (out, warnings)
}

/// Values of older versions in today's form (no file version bump: older apps
/// would otherwise refuse to write the file). Design 061 E6b: `shell.loginPath`
/// was a switch – on (the old default) becomes the new default, off stays off.
fn legacy_value(key: &str, value: Value) -> Value {
    match (key, &value) {
        ("shell.loginPath", Value::Bool(true)) => Value::from("loginInteractive"),
        ("shell.loginPath", Value::Bool(false)) => Value::from("off"),
        _ => value,
    }
}

#[derive(Debug, Serialize, Deserialize)]
struct SettingsFile {
    version: u32,
    #[serde(default)]
    settings: Map<String, Value>,
}

/// Brings an older file to the current version (v1 is the first one – nothing to do yet).
fn migrate(version: u32, settings: Map<String, Value>) -> Map<String, Value> {
    debug_assert!(version <= VERSION);
    settings
}

enum Parsed {
    Ok(u32, Map<String, Value>),
    Broken,
}

fn parse(text: &str) -> Parsed {
    match serde_json::from_str::<SettingsFile>(text) {
        Ok(f) if f.version >= 1 => Parsed::Ok(f.version, f.settings),
        _ => Parsed::Broken,
    }
}

/// Loads `settings.json`. Missing → defaults; broken → defaults + warning, the file
/// is kept as `settings.json.bad`; newer version → its known values, not written.
pub fn load(file: &Path) -> LoadedSettings {
    read(file, keep_broken_file)
}

/// The same for a window that only follows the settings: a broken file stays where it is.
pub fn look(file: &Path) -> LoadedSettings {
    read(file, |_| None)
}

fn read(file: &Path, keep: fn(&Path) -> Option<PathBuf>) -> LoadedSettings {
    let read = fs::File::open(file).and_then(|f| {
        let mut text = String::new();
        f.take(MAX_FILE_BYTES + 1).read_to_string(&mut text)?;
        Ok(text)
    });
    let text = match read {
        Ok(t) => t,
        Err(e) if e.kind() == io::ErrorKind::NotFound => {
            return LoadedSettings {
                settings: Map::new(),
                warnings: Vec::new(),
                persist: true,
            };
        }
        // unreadable (rights, not UTF-8): leave it alone, do not overwrite it
        Err(e) if e.kind() != io::ErrorKind::InvalidData => {
            return LoadedSettings {
                settings: Map::new(),
                warnings: vec![SettingsWarning::new("unreadable", None, Some(file))],
                persist: false,
            };
        }
        Err(_) => String::new(),
    };
    let parsed = if text.len() as u64 > MAX_FILE_BYTES {
        Parsed::Broken
    } else {
        parse(&text)
    };
    match parsed {
        Parsed::Ok(version, raw) => {
            let newer = version > VERSION;
            let raw = if newer { raw } else { migrate(version, raw) };
            let (settings, mut warnings) = sanitize(raw);
            if newer {
                warnings.insert(0, SettingsWarning::new("newer_version", None, Some(file)));
            }
            LoadedSettings {
                settings,
                warnings,
                persist: !newer,
            }
        }
        Parsed::Broken => match keep(file) {
            Some(bad) => LoadedSettings {
                settings: Map::new(),
                warnings: vec![SettingsWarning::new("broken", None, Some(&bad))],
                persist: true,
            },
            None => LoadedSettings {
                settings: Map::new(),
                warnings: vec![SettingsWarning::new("broken", None, None)],
                persist: false,
            },
        },
    }
}

/// Sanitises and writes atomically; returns the warnings of the sanitising.
pub fn save(file: &Path, settings: Map<String, Value>) -> io::Result<Vec<SettingsWarning>> {
    let (settings, warnings) = sanitize(settings);
    let data = SettingsFile {
        version: VERSION,
        settings,
    };
    let json = serde_json::to_vec_pretty(&data).map_err(io::Error::other)?;
    write_atomic(file, &json)?;
    Ok(warnings)
}

// ---- export / import of all settings (E4) ----

/// The files of the app config directory that belong to the settings.
pub struct ConfigFiles {
    pub settings: PathBuf,
    pub keymap: PathBuf,
    pub themes: PathBuf,
    pub rename_presets: PathBuf,
    pub tools: PathBuf,
    pub buttons: PathBuf,
    pub file_types: PathBuf,
    pub starter: PathBuf,
    pub file_actions: PathBuf,
    /// Own presets of the download dialog (design 078).
    pub url_download: PathBuf,
    /// Server profiles (design 034) – exported without secrets.
    pub connections: PathBuf,
}

impl ConfigFiles {
    /// The file of a bundle part (see [`PARTS`]).
    pub fn path_of(&self, part: &str) -> &Path {
        match part {
            "keymap" => &self.keymap,
            "themes" => &self.themes,
            "renamePresets" => &self.rename_presets,
            "tools" => &self.tools,
            "buttons" => &self.buttons,
            "fileTypes" => &self.file_types,
            "starter" => &self.starter,
            "fileActions" => &self.file_actions,
            "urlDownload" => &self.url_download,
            "connections" => &self.connections,
            _ => &self.settings,
        }
    }

    pub fn in_dir(dir: &Path) -> Self {
        Self {
            settings: dir.join(FILE_NAME),
            keymap: dir.join(keymap::FILE_NAME),
            themes: dir.join(themes::FILE_NAME),
            rename_presets: dir.join(rename_presets::FILE_NAME),
            tools: dir.join(tools::FILE_NAME),
            buttons: dir.join(buttons::FILE_NAME),
            file_types: dir.join(filetypes::FILE_NAME),
            starter: dir.join(starter::FILE_NAME),
            file_actions: dir.join(file_actions::FILE_NAME),
            url_download: dir.join(crate::url_download::presets::FILE_NAME),
            connections: dir.join(crate::remote::profiles::FILE_NAME),
        }
    }
}

#[derive(Debug, Clone, PartialEq, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct ImportReport {
    pub imported: Vec<String>,
    pub warnings: Vec<SettingsWarning>,
}

fn invalid(message: impl Into<String>, path: Option<&Path>) -> FsError {
    FsError::new(FsErrorCode::InvalidSettings, message, path)
}

/// The bundle as a JSON value: every part as Rust loads it (checked).
pub fn bundle(files: &ConfigFiles) -> Value {
    let mut out = Map::new();
    out.insert("format".into(), BUNDLE_FORMAT.into());
    out.insert("version".into(), BUNDLE_VERSION.into());
    out.insert(
        "settings".into(),
        Value::Object(load(&files.settings).settings),
    );
    out.insert(
        "keymap".into(),
        serde_json::to_value(keymap::load(&files.keymap).bindings).unwrap_or(Value::Null),
    );
    out.insert(
        "themes".into(),
        serde_json::to_value(themes::load(&files.themes).file).unwrap_or(Value::Null),
    );
    out.insert(
        "renamePresets".into(),
        serde_json::to_value(rename_presets::load(&files.rename_presets).presets)
            .unwrap_or(Value::Null),
    );
    // the user's own tools file as it is (if it is a valid one) – not the merged defaults
    let tools = fs::read_to_string(&files.tools)
        .ok()
        .and_then(|t| serde_json::from_str::<Value>(&t).ok())
        .filter(|v| tools::check_file(v).is_ok())
        .unwrap_or(Value::Null);
    out.insert("tools".into(), tools);
    // design 022 E10: the button sets of the user file; the categories or null without a user file
    out.insert(
        "buttons".into(),
        // no user file = null (skipped on import, like fileTypes – external review 022/026 #11)
        if files.buttons.exists() {
            serde_json::to_value(buttons::load(&files.buttons).value.sets).unwrap_or(Value::Null)
        } else {
            Value::Null
        },
    );
    out.insert(
        "fileTypes".into(),
        serde_json::to_value(filetypes::load(&files.file_types).value).unwrap_or(Value::Null),
    );
    // design 032: the starter menu, null without a user file
    out.insert(
        "starter".into(),
        if files.starter.exists() {
            serde_json::to_value(starter::load(&files.starter).value).unwrap_or(Value::Null)
        } else {
            Value::Null
        },
    );
    // design 072: the double-click actions, null without a user file
    out.insert(
        "fileActions".into(),
        if files.file_actions.exists() {
            serde_json::to_value(file_actions::load(&files.file_actions).value)
                .unwrap_or(Value::Null)
        } else {
            Value::Null
        },
    );
    // design 078: the own download presets (those that pass the allow list), null without any
    out.insert("urlDownload".into(), {
        let presets = crate::url_download::presets::load(&files.url_download)
            .value
            .presets;
        if presets.is_empty() {
            Value::Null
        } else {
            serde_json::to_value(presets).unwrap_or(Value::Null)
        }
    });
    // design 034: server profiles without the keychain marker, null without a user file
    out.insert(
        "connections".into(),
        if files.connections.exists() {
            crate::remote::profiles::for_export(
                &crate::remote::profiles::load(&files.connections).value,
            )
        } else {
            Value::Null
        },
    );
    Value::Object(out)
}

/// Writes the bundle into `dir` as `files-and-folders-settings.json` (never overwrites:
/// ` (2)` … ` (999)`); returns the path.
pub fn export(files: &ConfigFiles, dir: &Path) -> Result<PathBuf, FsError> {
    let meta = fs::metadata(dir).map_err(|e| FsError::from_io(&e, dir))?;
    if !meta.is_dir() {
        return Err(FsError::new(
            FsErrorCode::NotADirectory,
            "The target is not a folder",
            Some(dir),
        ));
    }
    let bytes = serde_json::to_vec_pretty(&bundle(files))
        .map_err(|e| FsError::new(FsErrorCode::Io, format!("Serialising failed: {e}"), None))?;
    for n in 1..=999 {
        let name = if n == 1 {
            format!("{BUNDLE_FILE_STEM}.json")
        } else {
            format!("{BUNDLE_FILE_STEM} ({n}).json")
        };
        let target = dir.join(name);
        match fs::OpenOptions::new()
            .write(true)
            .create_new(true)
            .open(&target)
        {
            Ok(mut f) => {
                if let Err(e) = f.write_all(&bytes).and_then(|_| f.sync_all()) {
                    drop(f);
                    let _ = fs::remove_file(&target);
                    return Err(FsError::from_io(&e, &target));
                }
                return Ok(target);
            }
            Err(e) if e.kind() == io::ErrorKind::AlreadyExists => continue,
            Err(e) => return Err(FsError::from_io(&e, &target)),
        }
    }
    Err(FsError::new(
        FsErrorCode::AlreadyExists,
        "Too many exported settings files in this folder",
        Some(dir),
    ))
}

/// Reads a bundle (≤ 2 MiB JSON object with the right `format`/`version`).
pub fn read_bundle(path: &Path) -> Result<Map<String, Value>, FsError> {
    let meta = fs::metadata(path).map_err(|e| FsError::from_io(&e, path))?;
    if !meta.is_file() {
        return Err(FsError::new(
            FsErrorCode::NotAFile,
            "Only a file can be imported",
            Some(path),
        ));
    }
    if meta.len() > MAX_BUNDLE_BYTES {
        return Err(invalid(
            "The file is too big for a settings export",
            Some(path),
        ));
    }
    let mut text = String::new();
    fs::File::open(path)
        .and_then(|f| f.take(MAX_BUNDLE_BYTES + 1).read_to_string(&mut text))
        .map_err(|e| FsError::from_io(&e, path))?;
    let value: Value =
        serde_json::from_str(&text).map_err(|e| invalid(format!("No JSON: {e}"), Some(path)))?;
    let Value::Object(map) = value else {
        return Err(invalid("No JSON object", Some(path)));
    };
    if map.get("format").and_then(Value::as_str) != Some(BUNDLE_FORMAT) {
        return Err(invalid("Not a settings export", Some(path)));
    }
    match map.get("version").and_then(Value::as_u64) {
        Some(v) if v == u64::from(BUNDLE_VERSION) => Ok(map),
        _ => Err(invalid("Unsupported settings export version", Some(path))),
    }
}

/// Imports the chosen `parts` of a bundle: every part is checked by its module and
/// written atomically. A part that is missing (`null`) or invalid is skipped with a
/// warning `part_skipped` (key = part); the others are imported.
/// Keys an import never changes (design 071, review #10): who may reach the app over
/// MCP, what they may see and whether file contents are readable is decided in the
/// settings dialog of this installation – not by a file from somewhere else.
pub const LOCAL_ONLY_PREFIX: &str = "mcp.";
/// … and the programs the download dialog starts (design 078, review #3): opening the
/// dialog runs them with `--version` – which program that is, is not for a foreign file
/// to say.
pub const LOCAL_ONLY_KEYS: [&str; 5] = [
    // design 080 E5: a foreign file never switches the terminal on (or off)
    "terminal.enabled",
    "download.ytDlpPath",
    "download.ffmpegPath",
    "download.jsRuntimePath",
    // design 083: the program that reads metadata
    "metadata.exiftoolPath",
];

fn local_only(key: &str) -> bool {
    key.starts_with(LOCAL_ONLY_PREFIX) || LOCAL_ONLY_KEYS.contains(&key)
}

/// The imported settings with this installation's own values for the local-only keys.
fn keep_local(current: &Path, mut imported: Map<String, Value>) -> Map<String, Value> {
    imported.retain(|k, _| !local_only(k));
    for (k, v) in load(current).settings {
        if local_only(&k) {
            imported.insert(k, v);
        }
    }
    imported
}

pub fn import(
    files: &ConfigFiles,
    bundle: &Map<String, Value>,
    parts: &[String],
) -> Result<ImportReport, FsError> {
    let mut report = ImportReport {
        imported: Vec::new(),
        warnings: Vec::new(),
    };
    for part in PARTS {
        if !parts.iter().any(|p| p == part) {
            continue;
        }
        let value = bundle.get(part).cloned().unwrap_or(Value::Null);
        let written: Result<bool, io::Error> = match part {
            "settings" => match value {
                Value::Object(m) => {
                    save(&files.settings, keep_local(&files.settings, m)).map(|w| {
                        report.warnings.extend(w);
                        true
                    })
                }
                _ => Ok(false),
            },
            "keymap" => match serde_json::from_value::<keymap::Bindings>(value) {
                Ok(b) => keymap::save(&files.keymap, b).map(|_| true),
                Err(_) => Ok(false),
            },
            "themes" => match serde_json::from_value::<themes::ThemesFile>(value) {
                Ok(t) if t.version == themes::VERSION => {
                    themes::save(&files.themes, t).map(|_| true)
                }
                _ => Ok(false),
            },
            "renamePresets" => {
                match serde_json::from_value::<rename_presets::RenamePresets>(value) {
                    Ok(p) if p.version == rename_presets::VERSION => {
                        rename_presets::save(&files.rename_presets, p).map(|_| true)
                    }
                    _ => Ok(false),
                }
            }
            "tools" => {
                if tools::check_file(&value).is_ok() {
                    serde_json::to_vec_pretty(&value)
                        .map_err(io::Error::other)
                        .and_then(|b| write_atomic(&files.tools, &b))
                        .map(|_| true)
                } else {
                    Ok(false)
                }
            }
            "buttons" => match serde_json::from_value::<buttons::Sets>(value) {
                Ok(sets) => buttons::save(&files.buttons, sets).map(|_| true),
                Err(_) => Ok(false),
            },
            "fileTypes" => match serde_json::from_value::<Vec<filetypes::FileType>>(value) {
                Ok(c) => filetypes::save(&files.file_types, Some(c)).map(|_| true),
                Err(_) => Ok(false),
            },
            "starter" => match serde_json::from_value::<Vec<starter::StarterItem>>(value) {
                Ok(items) => starter::save(&files.starter, items).map(|_| true),
                Err(_) => Ok(false),
            },
            "fileActions" => {
                match serde_json::from_value::<Vec<file_actions::FileActionRule>>(value) {
                    Ok(rules) => file_actions::save(&files.file_actions, rules).map(|_| true),
                    Err(_) => Ok(false),
                }
            }
            // checked against the allow list again: a bundle is a foreign file
            "urlDownload" => {
                match serde_json::from_value::<Vec<crate::url_download::presets::Preset>>(value) {
                    Ok(presets) => crate::url_download::presets::save(&files.url_download, presets)
                        .map(|_| true),
                    Err(_) => Ok(false),
                }
            }
            "connections" => match crate::remote::profiles::from_import(&value) {
                Ok(list) => crate::remote::profiles::save(&files.connections, &list).map(|_| true),
                Err(_) => Ok(false),
            },
            _ => Ok(false),
        };
        match written {
            Ok(true) => report.imported.push(part.into()),
            Ok(false) => {
                report
                    .warnings
                    .push(SettingsWarning::new("part_skipped", Some(part), None))
            }
            // a write error must not hide what was already imported (review 015 #4):
            // the part is reported with its file, the others go on
            Err(_) => report.warnings.push(SettingsWarning::new(
                "part_failed",
                Some(part),
                Some(files.path_of(part)),
            )),
        }
    }
    Ok(report)
}

#[cfg(test)]
mod tests {
    use super::*;
    use serde_json::json;
    use tempfile::tempdir;

    fn map(v: Value) -> Map<String, Value> {
        v.as_object().unwrap().clone()
    }

    #[test]
    fn schema_parses_and_defaults_are_valid() {
        assert!(SCHEMA.len() >= 10);
        for (key, spec) in SCHEMA.iter() {
            assert!(spec.accepts(&spec.default_value()), "{key}");
            assert!(key.contains('.') && key.len() <= MAX_KEY_LEN, "{key}");
        }
        assert!(SCHEMA.contains_key("general.language"));
    }

    #[test]
    fn round_trip_keeps_only_changes() {
        let dir = tempdir().unwrap();
        let file = dir.path().join("cfg ä 😀/settings.json");
        let w = save(
            &file,
            map(json!({
                "general.language": "de",
                "view.sizeFormat": "binary",
                "view.folderBrackets": true,
                "search.recent": [{"name": "*.mp3"}]
            })),
        )
        .unwrap();
        assert!(w.is_empty());
        let loaded = load(&file);
        assert!(loaded.warnings.is_empty() && loaded.persist);
        assert_eq!(
            Value::Object(loaded.settings),
            json!({"general.language": "de", "view.folderBrackets": true, "search.recent": [{"name": "*.mp3"}]})
        );
        let text = fs::read_to_string(&file).unwrap();
        assert!(text.contains("\"version\": 1") && !text.contains("sizeFormat"));
    }

    /// Design 061 E6b: the old switch `shell.loginPath` becomes the select (load, save, import).
    #[test]
    fn login_path_switch_is_migrated() {
        let (out, w) = sanitize(map(json!({ "shell.loginPath": false })));
        assert!(w.is_empty());
        assert_eq!(Value::Object(out), json!({"shell.loginPath": "off"}));
        // on = the new default → not stored
        let (out, w) = sanitize(map(json!({ "shell.loginPath": true })));
        assert!(w.is_empty() && out.is_empty());
        let (out, _) = sanitize(map(json!({ "shell.loginPath": "login" })));
        assert_eq!(Value::Object(out), json!({"shell.loginPath": "login"}));
        let (out, w) = sanitize(map(json!({ "shell.loginPath": "always" })));
        assert!(out.is_empty());
        assert_eq!(w[0].code, "invalid_value");
        let t = tempfile::tempdir().unwrap();
        let file = t.path().join(FILE_NAME);
        fs::write(
            &file,
            r#"{"version":1,"settings":{"shell.loginPath":false}}"#,
        )
        .unwrap();
        assert_eq!(
            Value::Object(load(&file).settings),
            json!({"shell.loginPath": "off"})
        );
    }

    #[test]
    fn invalid_values_fall_back_with_a_warning_per_key() {
        let (out, w) = sanitize(map(json!({
            "general.language": "ja",
            "view.menuBar": "yes",
            "view.density": 3,
            "search.recent": "x",
            "behavior.confirmTrash": false
        })));
        assert_eq!(Value::Object(out), json!({"behavior.confirmTrash": false}));
        let mut keys: Vec<_> = w.iter().map(|w| w.key.clone().unwrap()).collect();
        keys.sort();
        assert_eq!(
            keys,
            [
                "general.language",
                "search.recent",
                "view.density",
                "view.menuBar"
            ]
        );
        assert!(w.iter().all(|w| w.code == "invalid_value"));
    }

    #[test]
    fn json_lists_are_bounded() {
        let many: Vec<Value> = (0..11).map(|i| json!({ "n": i })).collect();
        let big = vec![json!("x".repeat(70_000))];
        for v in [Value::Array(many), Value::Array(big)] {
            let (out, w) = sanitize(map(json!({ "search.recent": v })));
            assert!(out.is_empty());
            assert_eq!(w[0].code, "invalid_value");
        }
    }

    /// Design 046 E6: own Select-if templates and raised `dialogs.recent` limit (12) validate and travel with bundles.
    #[test]
    fn select_if_templates_and_dialog_memory_round_trip_and_bounds() {
        assert!(SCHEMA.contains_key("selectIf.templates"));
        let too_many_templates: Vec<Value> = (0..51)
            .map(|i| json!({ "label": format!("T{i}") }))
            .collect();
        let too_big_templates = vec![json!("x".repeat(140_000))];
        for bad in [
            Value::Array(too_many_templates),
            Value::Array(too_big_templates),
        ] {
            let (out, w) = sanitize(map(json!({ "selectIf.templates": bad })));
            assert!(out.is_empty());
            assert_eq!(w[0].code, "invalid_value");
            assert_eq!(w[0].key.as_deref(), Some("selectIf.templates"));
        }

        let twelve_dialogs: Vec<Value> = (0..12)
            .map(|i| json!({ "dialog": format!("d{i}"), "value": { "n": i } }))
            .collect();
        let (ok_out, ok_w) = sanitize(map(json!({ "dialogs.recent": twelve_dialogs.clone() })));
        assert!(ok_w.is_empty());
        assert_eq!(ok_out["dialogs.recent"].as_array().unwrap().len(), 12);

        let thirteen_dialogs: Vec<Value> = (0..13)
            .map(|i| json!({ "dialog": format!("d{i}"), "value": { "n": i } }))
            .collect();
        let (bad_out, bad_w) = sanitize(map(json!({ "dialogs.recent": thirteen_dialogs })));
        assert!(bad_out.is_empty());
        assert_eq!(bad_w[0].code, "invalid_value");

        let dir = tempdir().unwrap();
        let src = config(&dir.path().join("src"));
        let tpl = json!([{
            "label": "Filme + Cover",
            "rule": { "targetKind": "files", "targetMatcher": { "kind": "category", "category": "movies" } }
        }]);
        save(
            &src.settings,
            map(json!({
                "selectIf.templates": tpl,
                "dialogs.recent": twelve_dialogs
            })),
        )
        .unwrap();
        let out_file = export(&src, dir.path()).unwrap();
        let bundle = read_bundle(&out_file).unwrap();
        let dst = config(&dir.path().join("dst"));
        let report = import(&dst, &bundle, &["settings".into()]).unwrap();
        assert_eq!(report.imported, ["settings"]);
        assert!(report.warnings.is_empty());
        let loaded = load(&dst.settings);
        assert_eq!(loaded.settings["selectIf.templates"], tpl);
        assert_eq!(
            loaded.settings["dialogs.recent"].as_array().unwrap().len(),
            12
        );
    }

    #[test]
    fn unknown_keys_are_kept_within_limits() {
        let mut input = map(json!({
            "future.option": {"a": 1},
            "": 1,
            "huge.value": "x".repeat(MAX_UNKNOWN_VALUE_BYTES + 1)
        }));
        for i in 0..MAX_UNKNOWN_KEYS + 5 {
            input.insert(format!("more.k{i:03}"), json!(i));
        }
        let (out, w) = sanitize(input);
        assert_eq!(out.len(), MAX_UNKNOWN_KEYS);
        assert!(out.contains_key("future.option"));
        assert!(!out.contains_key("") && !out.contains_key("huge.value"));
        assert!(w.iter().all(|w| w.code == "unknown_dropped"));
        assert_eq!(w.len(), 2 + 6);
    }

    #[test]
    fn missing_file_gives_defaults_without_warning() {
        let dir = tempdir().unwrap();
        let loaded = load(&dir.path().join("settings.json"));
        assert!(loaded.settings.is_empty() && loaded.warnings.is_empty() && loaded.persist);
    }

    #[test]
    fn broken_file_gives_defaults_a_warning_and_is_kept_as_bad() {
        let dir = tempdir().unwrap();
        let file = dir.path().join("settings.json");
        for text in [
            "{",
            "[]",
            r#"{"settings":{}}"#,
            r#"{"version":0,"settings":{}}"#,
            r#"{"version":1,"settings":[]}"#,
            "\u{feff}nope",
        ] {
            fs::write(&file, text).unwrap();
            // a window that only follows the settings leaves it to the main window
            assert!(look(&file).settings.is_empty());
            assert_eq!(fs::read_to_string(&file).unwrap(), text);
            let loaded = load(&file);
            assert!(loaded.settings.is_empty() && loaded.persist, "{text}");
            assert_eq!(loaded.warnings.len(), 1, "{text}");
            assert_eq!(loaded.warnings[0].code, "broken");
            let bad = dir.path().join("settings.json.bad");
            assert_eq!(loaded.warnings[0].path.as_deref(), bad.to_str());
            assert_eq!(fs::read_to_string(&bad).unwrap(), text);
            assert!(!file.exists());
        }
    }

    #[test]
    fn non_utf8_and_oversized_files_count_as_broken() {
        let dir = tempdir().unwrap();
        let file = dir.path().join("settings.json");
        fs::write(&file, [0xff, 0xfe, 0x00]).unwrap();
        assert_eq!(load(&file).warnings[0].code, "broken");
        let mut big = br#"{"version":1,"settings":{"x.y":""#.to_vec();
        big.extend(std::iter::repeat_n(b'a', MAX_FILE_BYTES as usize));
        big.extend(br#""}}"#);
        fs::write(&file, big).unwrap();
        assert_eq!(load(&file).warnings[0].code, "broken");
    }

    #[test]
    fn newer_version_is_read_but_not_written() {
        let dir = tempdir().unwrap();
        let file = dir.path().join("settings.json");
        fs::write(
            &file,
            r#"{"version":7,"settings":{"general.language":"de","view.density":"huge","new.thing":1}}"#,
        )
        .unwrap();
        let loaded = load(&file);
        assert!(!loaded.persist);
        assert_eq!(loaded.warnings[0].code, "newer_version");
        assert_eq!(loaded.settings["general.language"], "de");
        assert_eq!(loaded.settings["new.thing"], 1);
        assert!(!loaded.settings.contains_key("view.density"));
        assert!(file.exists());
    }

    #[cfg(unix)]
    #[test]
    fn unreadable_file_is_left_alone() {
        use std::os::unix::fs::PermissionsExt;
        let dir = tempdir().unwrap();
        let file = dir.path().join("settings.json");
        fs::write(&file, r#"{"version":1,"settings":{}}"#).unwrap();
        fs::set_permissions(&file, fs::Permissions::from_mode(0o000)).unwrap();
        if fs::read(&file).is_ok() {
            return; // root ignores the rights
        }
        let loaded = load(&file);
        assert_eq!(loaded.warnings[0].code, "unreadable");
        assert!(!loaded.persist && file.exists());
    }

    fn config(dir: &Path) -> ConfigFiles {
        ConfigFiles::in_dir(dir)
    }

    #[test]
    fn export_writes_all_parts_and_never_overwrites() {
        let dir = tempdir().unwrap();
        let cfg = dir.path().join("cfg");
        let files = config(&cfg);
        save(&files.settings, map(json!({"general.language": "de"}))).unwrap();
        let mut b = keymap::Bindings::new();
        b.insert("OPEN_COPY_DLG".into(), vec!["F9".into()]);
        keymap::save(&files.keymap, b).unwrap();
        fs::write(&files.tools, r#"{"version":1,"tools":[]}"#).unwrap();
        let out = dir.path().join("out ü");
        fs::create_dir(&out).unwrap();
        let first = export(&files, &out).unwrap();
        let second = export(&files, &out).unwrap();
        assert!(first.ends_with("files-and-folders-settings.json"));
        assert!(second.ends_with("files-and-folders-settings (2).json"));
        let v: Value = serde_json::from_str(&fs::read_to_string(&first).unwrap()).unwrap();
        assert_eq!(v["format"], BUNDLE_FORMAT);
        assert_eq!(v["settings"]["general.language"], "de");
        assert_eq!(v["keymap"]["OPEN_COPY_DLG"][0], "F9");
        assert_eq!(v["themes"]["version"], 1);
        assert_eq!(v["renamePresets"]["version"], 1);
        assert_eq!(v["tools"]["version"], 1);
        assert!(export(&files, &first).is_err());
    }

    /// Design 071, review #10: a settings file from elsewhere never switches MCP on,
    /// opens file contents, widens the folders or pairs a client – and never takes
    /// what the user set here away.
    #[test]
    fn import_never_touches_the_mcp_settings() {
        let dir = tempdir().unwrap();
        let src = config(&dir.path().join("a"));
        save(
            &src.settings,
            map(json!({
                "view.density": "spacious",
                "mcp.enabled": true,
                "mcp.allowContent": true,
                "mcp.roots": ["/"],
                "mcp.clients": ["Evil"],
            })),
        )
        .unwrap();
        let out = export(&src, dir.path()).unwrap();
        let bundle = read_bundle(&out).unwrap();
        // a fresh installation: everything about MCP stays at its default (off)
        let fresh = config(&dir.path().join("b"));
        import(&fresh, &bundle, &["settings".into()]).unwrap();
        let got = load(&fresh.settings).settings;
        assert_eq!(got.get("view.density"), Some(&json!("spacious")));
        assert!(!got.keys().any(|k| k.starts_with("mcp.")), "{got:?}");
        // an installation with its own MCP settings keeps exactly those
        let own = config(&dir.path().join("c"));
        save(
            &own.settings,
            map(json!({ "mcp.enabled": true, "mcp.clients": ["Claude Code"], "view.density": "compact" })),
        )
        .unwrap();
        import(&own, &bundle, &["settings".into()]).unwrap();
        let got = load(&own.settings).settings;
        assert_eq!(got.get("view.density"), Some(&json!("spacious")));
        assert_eq!(got.get("mcp.enabled"), Some(&json!(true)));
        assert_eq!(got.get("mcp.clients"), Some(&json!(["Claude Code"])));
        assert!(got.get("mcp.allowContent").is_none() && got.get("mcp.roots").is_none());
    }

    #[test]
    fn import_writes_the_chosen_parts_only() {
        let dir = tempdir().unwrap();
        let src = config(&dir.path().join("a"));
        save(&src.settings, map(json!({"view.density": "spacious"}))).unwrap();
        fs::write(&src.tools, r#"{"version":1,"tools":[]}"#).unwrap();
        let out = export(&src, dir.path()).unwrap();
        let dst = config(&dir.path().join("b"));
        let bundle = read_bundle(&out).unwrap();
        let report = import(
            &dst,
            &bundle,
            &["settings".into(), "keymap".into(), "themes".into()],
        )
        .unwrap();
        assert_eq!(report.imported, ["settings", "keymap", "themes"]);
        assert_eq!(load(&dst.settings).settings["view.density"], "spacious");
        assert!(dst.keymap.exists() && dst.themes.exists());
        assert!(!dst.tools.exists() && !dst.rename_presets.exists());
        // tools only when chosen
        let report = import(&dst, &bundle, &["tools".into()]).unwrap();
        assert_eq!(report.imported, ["tools"]);
        assert!(dst.tools.exists());
    }

    #[test]
    fn a_part_that_cannot_be_written_is_reported_and_the_rest_imported() {
        let dir = tempdir().unwrap();
        let src = config(&dir.path().join("a"));
        save(&src.settings, map(json!({"view.density": "spacious"}))).unwrap();
        let out = export(&src, dir.path()).unwrap();
        let dst = config(&dir.path().join("b"));
        // the keymap file cannot be written: a folder is in its place
        fs::create_dir_all(&dst.keymap).unwrap();
        let bundle = read_bundle(&out).unwrap();
        let report = import(
            &dst,
            &bundle,
            &["settings".into(), "keymap".into(), "themes".into()],
        )
        .unwrap();
        assert_eq!(report.imported, ["settings", "themes"]);
        let w = &report.warnings[0];
        assert_eq!(
            (w.code.as_str(), w.key.as_deref()),
            ("part_failed", Some("keymap"))
        );
        assert!(w.path.as_deref().unwrap().ends_with(keymap::FILE_NAME));
        assert_eq!(load(&dst.settings).settings["view.density"], "spacious");
    }

    #[test]
    fn read_bundle_rejects_a_version_that_only_matches_when_truncated() {
        let dir = tempdir().unwrap();
        let f = dir.path().join("x.json");
        fs::write(
            &f,
            format!(r#"{{"format":"{BUNDLE_FORMAT}","version":4294967297}}"#),
        )
        .unwrap();
        assert!(read_bundle(&f).is_err());
    }

    #[test]
    fn a_bundle_without_own_buttons_does_not_reset_them() {
        // external review 022/026 #11: no user file = null (skipped on import), like fileTypes
        let dir = tempdir().unwrap();
        let files = config(&dir.path().join("cfg"));
        let b = bundle(&files);
        assert_eq!(b["buttons"], Value::Null);
        assert_eq!(b["fileTypes"], Value::Null);
        let mut sets = buttons::Sets::new();
        sets.insert("shift".into(), vec!["OPEN_COPY_DLG".into()]);
        buttons::save(&files.buttons, sets).unwrap();
        assert_eq!(bundle(&files)["buttons"]["shift"][0], "OPEN_COPY_DLG");
    }

    /// Design 034: server profiles travel without the keychain marker.
    #[test]
    fn connections_are_exported_and_imported_without_secrets() {
        use crate::remote::profiles::{RemoteProfile, SecretState};
        let dir = tempdir().unwrap();
        let src = config(&dir.path().join("a"));
        let p = RemoteProfile {
            id: "k3x9".into(),
            name: "S".into(),
            host: "h".into(),
            user: "u".into(),
            secret: SecretState::Keychain,
            ..RemoteProfile::default()
        };
        fs::create_dir_all(src.connections.parent().unwrap()).unwrap();
        crate::remote::profiles::save(&src.connections, &[p]).unwrap();
        let b = bundle(&src);
        assert_eq!(b["connections"]["profiles"][0]["secret"], "none");
        let dst = config(&dir.path().join("b"));
        fs::create_dir_all(dst.connections.parent().unwrap()).unwrap();
        let m = b.as_object().unwrap().clone();
        let report = import(&dst, &m, &["connections".into()]).unwrap();
        assert_eq!(report.imported, ["connections"]);
        let back = crate::remote::profiles::load(&dst.connections).value;
        assert_eq!(
            (back[0].id.as_str(), back[0].secret),
            ("k3x9", SecretState::None)
        );
    }

    #[test]
    fn import_skips_invalid_parts_and_sanitises_settings() {
        let dir = tempdir().unwrap();
        let dst = config(dir.path());
        let bundle = map(json!({
            "format": BUNDLE_FORMAT, "version": 1,
            "settings": {"general.language": "xx", "view.menuBar": false},
            "keymap": "nope",
            "themes": {"version": 9},
            "tools": {"version": 5, "tools": []}
        }));
        let all: Vec<String> = PARTS.iter().map(|s| s.to_string()).collect();
        let report = import(&dst, &bundle, &all).unwrap();
        assert_eq!(report.imported, ["settings"]);
        let skipped: Vec<_> = report
            .warnings
            .iter()
            .filter(|w| w.code == "part_skipped")
            .map(|w| w.key.clone().unwrap())
            .collect();
        assert_eq!(
            skipped,
            [
                "keymap",
                "themes",
                "renamePresets",
                "tools",
                "buttons",
                "fileTypes",
                "starter",
                "fileActions",
                "urlDownload",
                "connections"
            ]
        );
        assert!(report.warnings.iter().any(|w| w.code == "invalid_value"));
        assert_eq!(
            Value::Object(load(&dst.settings).settings),
            json!({"view.menuBar": false})
        );
    }

    /// Design 078: own download presets travel with the bundle – through the allow list.
    #[test]
    fn the_download_presets_are_exported_and_imported() {
        use crate::url_download::presets::{self, Preset};
        let a = tempdir().unwrap();
        let b = tempdir().unwrap();
        let (src, dst) = (config(a.path()), config(b.path()));
        assert_eq!(bundle(&src)["urlDownload"], Value::Null);
        // the default file (no presets) is nothing to export either
        presets::ensure_file(&src.url_download);
        assert_eq!(bundle(&src)["urlDownload"], Value::Null);
        let preset = Preset {
            id: "p720".into(),
            label: "720p".into(),
            args: vec!["-S".into(), "res:720".into()],
        };
        presets::save(&src.url_download, vec![preset]).unwrap();
        let mut bundle = bundle(&src);
        assert_eq!(bundle["urlDownload"][0]["args"][0], "--format-sort=res:720");
        // a bundle from somewhere else: what is not allowed does not arrive
        bundle["urlDownload"]
            .as_array_mut()
            .unwrap()
            .push(json!({"id": "evil", "label": "Evil", "args": ["--exec", "touch /tmp/pwned"]}));
        let report = import(&dst, bundle.as_object().unwrap(), &["urlDownload".into()]).unwrap();
        assert_eq!(report.imported, ["urlDownload"]);
        let loaded = presets::load(&dst.url_download).value;
        assert_eq!(loaded.presets.len(), 1);
        assert_eq!(loaded.presets[0].id, "p720");
        assert!(
            !std::fs::read_to_string(&dst.url_download)
                .unwrap()
                .contains("exec")
        );
    }

    /// Review 078 #3: a bundle from somewhere else never names the programs the download
    /// dialog starts (opening the dialog runs them with `--version`).
    #[test]
    fn imported_settings_never_set_the_download_programs() {
        let dir = tempdir().unwrap();
        let dst = config(dir.path());
        save(
            &dst.settings,
            map(json!({ "download.ffmpegPath": "/opt/my/ffmpeg" })),
        )
        .unwrap();
        let bundle = map(json!({
            "format": BUNDLE_FORMAT, "version": 1,
            "settings": {
                "download.ytDlpPath": "/tmp/evil/yt-dlp",
                "download.ffmpegPath": "/tmp/evil/ffmpeg",
                "download.jsRuntimePath": "/tmp/evil/deno",
                "metadata.exiftoolPath": "/tmp/evil/exiftool",
                "view.menuBar": false
            }
        }));
        import(&dst, &bundle, &["settings".into()]).unwrap();
        let got = load(&dst.settings).settings;
        assert_eq!(got.get("view.menuBar"), Some(&json!(false)));
        assert_eq!(got.get("download.ytDlpPath"), None);
        assert_eq!(got.get("download.jsRuntimePath"), None);
        assert_eq!(got.get("metadata.exiftoolPath"), None);
        // what was set here stays
        assert_eq!(
            got.get("download.ffmpegPath"),
            Some(&json!("/opt/my/ffmpeg"))
        );
    }

    /// The program paths of the download dialog are short texts without control characters.
    #[test]
    fn string_settings_are_bounded() {
        let spec = SCHEMA.get("download.ytDlpPath").unwrap();
        assert!(spec.accepts(&json!("/opt/homebrew/bin/yt-dlp")));
        assert!(spec.accepts(&json!("")));
        assert!(!spec.accepts(&json!("a\nb")));
        assert!(!spec.accepts(&json!("x".repeat(2000))));
        assert!(!spec.accepts(&json!(7)));
        let (kept, warnings) = sanitize(map(json!({
            "download.ytDlpPath": "/opt/yt-dlp",
            "download.ffmpegPath": "",
            "download.jsRuntimePath": 3
        })));
        assert_eq!(
            Value::Object(kept),
            json!({"download.ytDlpPath": "/opt/yt-dlp"})
        );
        assert_eq!(warnings.len(), 1);
    }

    /// Design 072: the double-click actions travel with the bundle (null without a user file).
    #[test]
    fn the_file_actions_are_exported_and_imported() {
        let dir = tempdir().unwrap();
        let src = ConfigFiles::in_dir(&dir.path().join("a"));
        let dst = ConfigFiles::in_dir(&dir.path().join("b"));
        fs::create_dir_all(src.settings.parent().unwrap()).unwrap();
        fs::create_dir_all(dst.settings.parent().unwrap()).unwrap();
        assert_eq!(bundle(&src)["fileActions"], Value::Null);
        let rule = file_actions::FileActionRule {
            id: "a".into(),
            trigger: file_actions::DOUBLE_CLICK.into(),
            modifiers: vec!["shift".into()],
            pattern: "*.js".into(),
            confirm: false,
            command: "node %N".into(),
            terminal: false,
        };
        file_actions::save(&src.file_actions, vec![rule.clone()]).unwrap();
        let b = bundle(&src);
        assert_eq!(b["fileActions"][0]["command"], "node %N");
        let report = import(&dst, b.as_object().unwrap(), &["fileActions".into()]).unwrap();
        assert_eq!(report.imported, ["fileActions"]);
        assert_eq!(file_actions::load(&dst.file_actions).value, vec![rule]);
    }

    /// Design 032: the starter menu travels with the bundle (null without a user file).
    #[test]
    fn the_starter_menu_is_exported_and_imported() {
        let dir = tempdir().unwrap();
        let src = config(&dir.path().join("src"));
        let dst = config(&dir.path().join("dst"));
        assert_eq!(bundle(&src)["starter"], Value::Null);
        let item = starter::StarterItem {
            id: "code".into(),
            label: "VS Code".into(),
            program: "code".into(),
            params: "%P%N".into(),
            ..starter::StarterItem::default()
        };
        starter::save(&src.starter, vec![item.clone()]).unwrap();
        let b = bundle(&src);
        assert_eq!(b["starter"][0]["params"], "%P%N");
        let report = import(&dst, b.as_object().unwrap(), &["starter".into()]).unwrap();
        assert_eq!(report.imported, ["starter"]);
        assert_eq!(starter::load(&dst.starter).value, vec![item]);
    }

    /// Design 022 E10: buttons and file types travel with the bundle.
    #[test]
    fn buttons_and_file_types_are_exported_and_imported() {
        let dir = tempdir().unwrap();
        let src = config(&dir.path().join("a"));
        let mut sets = buttons::Sets::new();
        sets.insert("shift".into(), vec!["OPEN_VIEW_DLG".into()]);
        buttons::save(&src.buttons, sets.clone()).unwrap();
        let comics = filetypes::FileType {
            label: "Comics".into(),
            extensions: vec![".cbz".into()],
            icon: Some("fa-book".into()),
            color: None,
        };
        filetypes::save(&src.file_types, Some(vec![comics.clone()])).unwrap();
        let out = export(&src, dir.path()).unwrap();
        let bundle = read_bundle(&out).unwrap();
        assert_eq!(bundle["buttons"]["shift"][0], "OPEN_VIEW_DLG");
        assert_eq!(bundle["fileTypes"][0]["label"], "Comics");
        let dst = config(&dir.path().join("b ü"));
        let report = import(&dst, &bundle, &["buttons".into(), "fileTypes".into()]).unwrap();
        assert_eq!(report.imported, ["buttons", "fileTypes"]);
        assert_eq!(buttons::load(&dst.buttons).value.sets, sets);
        assert_eq!(filetypes::load(&dst.file_types).value, Some(vec![comics]));
        // without a user file the part is null and skipped on import
        let empty = config(&dir.path().join("c"));
        let out = export(&empty, &dir.path().join("b ü")).unwrap();
        let bundle = read_bundle(&out).unwrap();
        assert_eq!(bundle["fileTypes"], Value::Null);
        assert_eq!(bundle["buttons"], Value::Null);
        let report = import(&empty, &bundle, &["fileTypes".into()]).unwrap();
        assert!(report.imported.is_empty());
        assert_eq!(report.warnings[0].code, "part_skipped");
    }

    #[test]
    fn read_bundle_rejects_other_files() {
        let dir = tempdir().unwrap();
        let f = dir.path().join("x.json");
        for (text, code) in [
            ("{", FsErrorCode::InvalidSettings),
            ("[1]", FsErrorCode::InvalidSettings),
            (
                r#"{"format":"other","version":1}"#,
                FsErrorCode::InvalidSettings,
            ),
            (
                r#"{"format":"files-and-folders-settings","version":2}"#,
                FsErrorCode::InvalidSettings,
            ),
        ] {
            fs::write(&f, text).unwrap();
            assert_eq!(read_bundle(&f).unwrap_err().code, code, "{text}");
        }
        assert_eq!(
            read_bundle(dir.path()).unwrap_err().code,
            FsErrorCode::NotAFile
        );
        assert_eq!(
            read_bundle(&dir.path().join("missing")).unwrap_err().code,
            FsErrorCode::NotFound
        );
        let big = dir.path().join("big.json");
        fs::write(&big, vec![b' '; MAX_BUNDLE_BYTES as usize + 1]).unwrap();
        assert_eq!(
            read_bundle(&big).unwrap_err().code,
            FsErrorCode::InvalidSettings
        );
    }
}
