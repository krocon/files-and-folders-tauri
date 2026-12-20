//! Reads scripts and detects the package manager of a local `package.json` so
//! clicking "Open" on a `package.json` can list its scripts and run a chosen one
//! in the built-in terminal.
//!
//! Package manager detection and source-order script extraction are adapted from
//! `crates/dc-core/src/packages/scanner.rs` of
//! <https://github.com/krocon/dev-commander> (MIT).

use crate::error::{FsError, FsErrorCode};
use crate::shell::ShellKind;
use serde::{Deserialize, Serialize};
use serde_json::{Map, Value};
use std::collections::HashMap;
use std::fs::{self, File};
use std::io::Read;
use std::path::Path;

/// Upper bound on a `package.json` we read into memory.
pub const MAX_MANIFEST_BYTES: u64 = 1024 * 1024;
/// Upper bound on scripts returned for a single manifest.
pub const MAX_SCRIPTS: usize = 500;
/// Ancestor folders checked when looking for a monorepo lockfile.
const MAX_PARENT_SEARCH_DEPTH: usize = 6;

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub enum PackageManagerKind {
    Pnpm,
    Npm,
    Yarn,
    Bun,
}

impl PackageManagerKind {
    pub fn as_str(self) -> &'static str {
        match self {
            Self::Pnpm => "pnpm",
            Self::Npm => "npm",
            Self::Yarn => "yarn",
            Self::Bun => "bun",
        }
    }
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct PackageScript {
    pub name: String,
    pub command: String,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct PackageScripts {
    pub manifest_path: String,
    /// Parent folder of `package.json` – the working directory for running scripts.
    pub cwd: String,
    /// Display title like `tool-commander/package.json`.
    pub label: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub package_name: Option<String>,
    pub package_manager: PackageManagerKind,
    pub scripts: Vec<PackageScript>,
}

/// Reads and parses a local `package.json`, preserving script declaration order
/// and detecting the package manager from lockfiles or the `packageManager` field.
pub fn read_package_scripts(path: &Path) -> Result<PackageScripts, FsError> {
    let is_manifest = path
        .file_name()
        .and_then(|n| n.to_str())
        .is_some_and(|n| n.eq_ignore_ascii_case("package.json"));
    if !is_manifest {
        return Err(FsError::new(
            FsErrorCode::InvalidPath,
            "Not a package.json file",
            Some(path),
        ));
    }

    let meta = fs::metadata(path).map_err(|e| FsError::from_io(&e, path))?;
    if !meta.is_file() {
        return Err(FsError::new(
            FsErrorCode::NotAFile,
            "Not a file",
            Some(path),
        ));
    }

    let raw = read_bounded_utf8(path)?;
    let text = raw.strip_prefix('\u{FEFF}').unwrap_or(&raw);
    let parsed: Value = serde_json::from_str(text).map_err(|_| {
        FsError::new(
            FsErrorCode::Io,
            "package.json is not valid JSON",
            Some(path),
        )
    })?;
    let obj = parsed.as_object().ok_or_else(|| {
        FsError::new(
            FsErrorCode::Io,
            "package.json root must be an object",
            Some(path),
        )
    })?;

    let parent = crate::paths::parent_of(path)
        .ok_or_else(|| FsError::new(FsErrorCode::NotADirectory, "No parent folder", Some(path)))?;

    let file_name = path
        .file_name()
        .map(|n| n.to_string_lossy().into_owned())
        .unwrap_or_else(|| "package.json".to_string());
    let label = match parent.file_name().map(|n| n.to_string_lossy().into_owned()) {
        Some(dir_name) if !dir_name.is_empty() => format!("{dir_name}/{file_name}"),
        _ => file_name,
    };

    let package_name = obj
        .get("name")
        .and_then(Value::as_str)
        .map(str::trim)
        .filter(|s| !s.is_empty())
        .map(ToOwned::to_owned);

    let package_manager = detect_package_manager(&parent, obj);

    let order = extract_script_order(text);
    let mut scripts = Vec::new();
    if let Some(scripts_obj) = obj.get("scripts").and_then(Value::as_object) {
        for (name, val) in scripts_obj {
            if !name.is_empty()
                && let Some(command) = val.as_str()
            {
                scripts.push(PackageScript {
                    name: name.clone(),
                    command: command.to_string(),
                });
            }
        }
    }
    scripts.sort_by(|a, b| {
        let oa = order.get(&a.name).copied().unwrap_or(usize::MAX);
        let ob = order.get(&b.name).copied().unwrap_or(usize::MAX);
        oa.cmp(&ob).then_with(|| a.name.cmp(&b.name))
    });
    scripts.truncate(MAX_SCRIPTS);

    Ok(PackageScripts {
        manifest_path: path.to_string_lossy().into_owned(),
        cwd: parent.to_string_lossy().into_owned(),
        label,
        package_name,
        package_manager,
        scripts,
    })
}

/// Validates that `script_name` exists in `manifest_path` and builds a single
/// shell-quoted command line (`<pm> run <quoted-script>`) for `shell_kind`,
/// without a trailing line end.
pub fn quote_run_script(
    manifest_path: &Path,
    script_name: &str,
    shell_kind: &ShellKind,
) -> Result<String, FsError> {
    let info = read_package_scripts(manifest_path)?;
    if !info.scripts.iter().any(|s| s.name == script_name) {
        return Err(FsError::new(
            FsErrorCode::TerminalInvalidInput,
            "This script is not defined in package.json",
            Some(manifest_path),
        ));
    }
    let quoted = crate::shell::quote::quote_one(script_name, shell_kind, false)?;
    Ok(format!("{} run {quoted}", info.package_manager.as_str()))
}

fn read_bounded_utf8(path: &Path) -> Result<String, FsError> {
    let file = File::open(path).map_err(|e| FsError::from_io(&e, path))?;
    let mut buf = Vec::new();
    file.take(MAX_MANIFEST_BYTES + 1)
        .read_to_end(&mut buf)
        .map_err(|e| FsError::from_io(&e, path))?;
    if buf.len() as u64 > MAX_MANIFEST_BYTES {
        return Err(FsError::new(
            FsErrorCode::Io,
            "package.json is too large",
            Some(path),
        ));
    }
    String::from_utf8(buf).map_err(|_| {
        FsError::new(
            FsErrorCode::Io,
            "package.json is not valid UTF-8",
            Some(path),
        )
    })
}

/// Detects the package manager for `pkg_dir`: lockfile in `pkg_dir`, then
/// `packageManager` in this manifest, then ancestor lockfiles / `packageManager`
/// fields (for monorepo sub-packages), else `npm`.
fn detect_package_manager(pkg_dir: &Path, manifest_obj: &Map<String, Value>) -> PackageManagerKind {
    if let Some(pm) = detect_lockfile_in(pkg_dir) {
        return pm;
    }
    if let Some(pm) = manifest_obj
        .get("packageManager")
        .and_then(Value::as_str)
        .and_then(parse_package_manager_field)
    {
        return pm;
    }

    let mut current = pkg_dir.parent();
    for _ in 0..MAX_PARENT_SEARCH_DEPTH {
        let Some(dir) = current else {
            break;
        };
        if let Some(pm) = detect_lockfile_in(dir) {
            return pm;
        }
        let parent_manifest = dir.join("package.json");
        if parent_manifest.is_file()
            && let Ok(raw) = read_bounded_utf8(&parent_manifest)
            && let Ok(parsed) =
                serde_json::from_str::<Value>(raw.strip_prefix('\u{FEFF}').unwrap_or(&raw))
            && let Some(pm) = parsed
                .get("packageManager")
                .and_then(Value::as_str)
                .and_then(parse_package_manager_field)
        {
            return pm;
        }
        current = dir.parent();
    }

    PackageManagerKind::Npm
}

fn detect_lockfile_in(dir: &Path) -> Option<PackageManagerKind> {
    if dir.join("pnpm-lock.yaml").is_file() || dir.join("pnpm-workspace.yaml").is_file() {
        return Some(PackageManagerKind::Pnpm);
    }
    if dir.join("package-lock.json").is_file() || dir.join("npm-shrinkwrap.json").is_file() {
        return Some(PackageManagerKind::Npm);
    }
    if dir.join("yarn.lock").is_file() {
        return Some(PackageManagerKind::Yarn);
    }
    if dir.join("bun.lock").is_file() || dir.join("bun.lockb").is_file() {
        return Some(PackageManagerKind::Bun);
    }
    None
}

fn parse_package_manager_field(raw: &str) -> Option<PackageManagerKind> {
    let token = raw
        .trim()
        .split('@')
        .next()
        .unwrap_or_default()
        .trim()
        .to_ascii_lowercase();
    match token.as_str() {
        "pnpm" => Some(PackageManagerKind::Pnpm),
        "npm" => Some(PackageManagerKind::Npm),
        "yarn" => Some(PackageManagerKind::Yarn),
        "bun" => Some(PackageManagerKind::Bun),
        _ => None,
    }
}

/// Extracts declaration order (0, 1, 2, …) for each key inside the top-level
/// `"scripts"` JSON object so scripts appear in the order written in `package.json`.
fn extract_script_order(raw_json: &str) -> HashMap<String, usize> {
    let mut result = HashMap::new();
    let bytes = raw_json.as_bytes();
    let len = bytes.len();
    let mut idx = 0;
    let mut brace_depth = 0usize;
    let mut bracket_depth = 0usize;
    let mut waiting_for_scripts_object = false;
    let mut in_scripts_object = false;
    let mut next_order = 0usize;

    while idx < len {
        match bytes[idx] {
            b' ' | b'\t' | b'\r' | b'\n' => {
                idx += 1;
            }
            b'{' => {
                brace_depth += 1;
                if waiting_for_scripts_object && brace_depth == 2 && bracket_depth == 0 {
                    in_scripts_object = true;
                    waiting_for_scripts_object = false;
                }
                idx += 1;
            }
            b'}' => {
                if in_scripts_object && brace_depth == 2 && bracket_depth == 0 {
                    break;
                }
                brace_depth = brace_depth.saturating_sub(1);
                idx += 1;
            }
            b'[' => {
                bracket_depth += 1;
                waiting_for_scripts_object = false;
                idx += 1;
            }
            b']' => {
                bracket_depth = bracket_depth.saturating_sub(1);
                idx += 1;
            }
            b'"' => {
                let (decoded, next_idx) = scan_json_string(raw_json, idx);
                idx = next_idx;

                let after_ws = skip_ws(bytes, idx);
                let is_key = after_ws < len && bytes[after_ws] == b':';

                if is_key && bracket_depth == 0 {
                    if brace_depth == 1 && !in_scripts_object {
                        waiting_for_scripts_object = decoded == "scripts";
                    } else if in_scripts_object && brace_depth == 2 {
                        result.entry(decoded).or_insert_with(|| {
                            let o = next_order;
                            next_order += 1;
                            o
                        });
                    }
                } else if waiting_for_scripts_object && brace_depth == 1 {
                    waiting_for_scripts_object = false;
                }
            }
            b':' => {
                idx += 1;
            }
            _ => {
                if waiting_for_scripts_object && brace_depth == 1 {
                    waiting_for_scripts_object = false;
                }
                idx += 1;
            }
        }
    }

    result
}

fn skip_ws(bytes: &[u8], mut idx: usize) -> usize {
    while idx < bytes.len() && matches!(bytes[idx], b' ' | b'\t' | b'\r' | b'\n') {
        idx += 1;
    }
    idx
}

fn scan_json_string(raw: &str, start_quote_idx: usize) -> (String, usize) {
    let bytes = raw.as_bytes();
    let len = bytes.len();
    let mut idx = start_quote_idx + 1;
    let mut escaped = false;

    while idx < len {
        let b = bytes[idx];
        if escaped {
            escaped = false;
            idx += 1;
            continue;
        }
        if b == b'\\' {
            escaped = true;
            idx += 1;
            continue;
        }
        if b == b'"' {
            let slice = &raw[start_quote_idx..=idx];
            let decoded = serde_json::from_str::<String>(slice)
                .unwrap_or_else(|_| raw[start_quote_idx + 1..idx].to_string());
            return (decoded, idx + 1);
        }
        idx += 1;
    }

    (raw[start_quote_idx.saturating_add(1)..].to_string(), len)
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::path::PathBuf;
    use tempfile::TempDir;

    fn write_file(path: &Path, content: &str) {
        if let Some(p) = path.parent() {
            fs::create_dir_all(p).unwrap();
        }
        fs::write(path, content).unwrap();
    }

    #[test]
    fn preserves_declaration_order_and_builds_folder_label() {
        let tmp = TempDir::new().unwrap();
        let proj = tmp.path().join("tool-commander");
        let manifest = proj.join("package.json");
        write_file(
            &manifest,
            r#"{
  "name": "tool-commander",
  "other": { "scripts": { "ignored": "nope" } },
  "scripts": {
    "ng": "ng",
    "start": "ng serve",
    "build": "ng build",
    "test:watch": "ng test",
    "check": "pnpm lint && pnpm test",
    "bad": 123
  }
}"#,
        );
        write_file(&proj.join("pnpm-lock.yaml"), "lockfileVersion: '9.0'\n");

        let info = read_package_scripts(&manifest).unwrap();
        assert_eq!(info.label, "tool-commander/package.json");
        assert_eq!(info.package_name.as_deref(), Some("tool-commander"));
        assert_eq!(info.cwd, proj.to_string_lossy());
        assert_eq!(info.package_manager, PackageManagerKind::Pnpm);
        let names: Vec<&str> = info.scripts.iter().map(|s| s.name.as_str()).collect();
        assert_eq!(names, vec!["ng", "start", "build", "test:watch", "check"]);
        assert_eq!(info.scripts[1].command, "ng serve");
    }

    #[test]
    fn preserves_order_in_single_line_json_and_with_bom() {
        let tmp = TempDir::new().unwrap();
        let manifest = tmp.path().join("package.json");
        write_file(
            &manifest,
            "\u{FEFF}{\"scripts\":{\"z\":\"echo z\",\"a\":\"echo a:b\",\"m\":\"echo m\"}}",
        );
        let info = read_package_scripts(&manifest).unwrap();
        let names: Vec<&str> = info.scripts.iter().map(|s| s.name.as_str()).collect();
        assert_eq!(names, vec!["z", "a", "m"]);
    }

    #[test]
    fn detects_package_manager_from_lockfile_field_and_monorepo_ancestor() {
        let tmp = TempDir::new().unwrap();

        // yarn lockfile in same folder
        let yarn_dir = tmp.path().join("yarn-app");
        let yarn_pkg = yarn_dir.join("package.json");
        write_file(&yarn_pkg, r#"{"scripts":{"dev":"vite"}}"#);
        write_file(&yarn_dir.join("yarn.lock"), "");
        assert_eq!(
            read_package_scripts(&yarn_pkg).unwrap().package_manager,
            PackageManagerKind::Yarn
        );

        // bun lockfile
        let bun_dir = tmp.path().join("bun-app");
        let bun_pkg = bun_dir.join("package.json");
        write_file(&bun_pkg, r#"{"scripts":{"dev":"bun run index.ts"}}"#);
        write_file(&bun_dir.join("bun.lock"), "");
        assert_eq!(
            read_package_scripts(&bun_pkg).unwrap().package_manager,
            PackageManagerKind::Bun
        );

        // packageManager field when no lockfile exists
        let field_dir = tmp.path().join("field-app");
        let field_pkg = field_dir.join("package.json");
        write_file(
            &field_pkg,
            r#"{"packageManager":"pnpm@10.28.0","scripts":{"build":"tsc"}}"#,
        );
        assert_eq!(
            read_package_scripts(&field_pkg).unwrap().package_manager,
            PackageManagerKind::Pnpm
        );

        // monorepo sub-package inherits root pnpm-lock.yaml
        let mono_root = tmp.path().join("mono");
        let sub_pkg = mono_root.join("apps").join("ide").join("package.json");
        write_file(&mono_root.join("pnpm-lock.yaml"), "");
        write_file(&sub_pkg, r#"{"scripts":{"start":"ng serve"}}"#);
        assert_eq!(
            read_package_scripts(&sub_pkg).unwrap().package_manager,
            PackageManagerKind::Pnpm
        );

        // default fallback: npm
        let plain_dir = tmp.path().join("plain");
        let plain_pkg = plain_dir.join("package.json");
        write_file(&plain_pkg, r#"{"scripts":{"test":"node --test"}}"#);
        assert_eq!(
            read_package_scripts(&plain_pkg).unwrap().package_manager,
            PackageManagerKind::Npm
        );
    }

    #[test]
    fn refuses_non_package_json_and_invalid_json() {
        let tmp = TempDir::new().unwrap();
        let other = tmp.path().join("tsconfig.json");
        write_file(&other, r#"{"scripts":{"a":"b"}}"#);
        assert_eq!(
            read_package_scripts(&other).unwrap_err().code,
            FsErrorCode::InvalidPath
        );

        let broken = tmp.path().join("package.json");
        write_file(&broken, "{not json");
        assert_eq!(
            read_package_scripts(&broken).unwrap_err().code,
            FsErrorCode::Io
        );
    }

    #[test]
    fn quotes_verified_scripts_per_shell_and_refuses_unknown_or_control_names() {
        let tmp = TempDir::new().unwrap();
        let proj = tmp.path().join("app");
        let manifest = proj.join("package.json");
        write_file(&proj.join("pnpm-lock.yaml"), "");
        write_file(
            &manifest,
            r#"{
  "scripts": {
    "tauri:dev": "tauri dev",
    "my script; touch pwned": "echo hi",
    "bad\nline": "echo no"
  }
}"#,
        );

        let posix = ShellKind::Posix {
            program: PathBuf::from("/bin/zsh"),
            fish: false,
        };
        let ps = ShellKind::PowerShell {
            program: PathBuf::from("pwsh"),
        };
        let cmd = ShellKind::Cmd {
            program: PathBuf::from("cmd.exe"),
        };

        assert_eq!(
            quote_run_script(&manifest, "tauri:dev", &posix).unwrap(),
            "pnpm run tauri:dev"
        );
        assert_eq!(
            quote_run_script(&manifest, "my script; touch pwned", &posix).unwrap(),
            "pnpm run 'my script; touch pwned'"
        );
        assert_eq!(
            quote_run_script(&manifest, "tauri:dev", &ps).unwrap(),
            "pnpm run 'tauri:dev'"
        );
        assert_eq!(
            quote_run_script(&manifest, "tauri:dev", &cmd).unwrap(),
            "pnpm run \"tauri:dev\""
        );
        // Unknown script is refused – the frontend cannot inject arbitrary commands.
        assert_eq!(
            quote_run_script(&manifest, "missing; id", &posix)
                .unwrap_err()
                .code,
            FsErrorCode::TerminalInvalidInput
        );
        // Script name with newline is refused by quoting.
        assert_eq!(
            quote_run_script(&manifest, "bad\nline", &posix)
                .unwrap_err()
                .code,
            FsErrorCode::UnquotableName
        );
    }
}
