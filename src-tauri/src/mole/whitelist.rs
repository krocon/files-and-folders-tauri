//! "Protect" (design 082 E6): one more line in Mole's whitelist
//! `~/.config/mole/whitelist`. An existing file replaces Mole's optional defaults, so a
//! file that is not there yet is created with the patterns the preview reported as
//! active – protecting one path must never unprotect others.

use crate::fs_atomic::write_atomic;
use std::io;
use std::path::Path;

/// The copy of the user's file made before our first change to it (never overwritten).
pub const BACKUP_NAME: &str = "whitelist.fnf-backup";

#[derive(Debug, PartialEq, Eq)]
pub enum ProtectError {
    /// Mole would not read the path as itself (wildcards, `~`, `$`, `..`, blanks at the ends …).
    NotLiteral,
    /// A single entry of the Trash: Mole would keep the whole Trash from then on.
    InTrash,
    /// No file yet and no active patterns known to start it with.
    Missing,
    /// Not a plain file at the place of the whitelist.
    Unsafe,
    Io(io::ErrorKind),
}

#[derive(Debug, PartialEq, Eq)]
pub struct Protected {
    /// `false`: the path was in the file already.
    pub added: bool,
    /// Patterns in the file now (without comments and empty lines).
    pub patterns: usize,
}

/// A whitelist larger than this is not ours to rewrite.
const MAX_FILE_BYTES: u64 = 1024 * 1024;

/// Mole trims a line, expands `~` and `$HOME`, matches `*`, `?` and `[` as wildcards and
/// refuses `//`, control characters, relative paths and two dots **anywhere** in the line
/// (also inside a name): only a path that survives all of that unchanged protects exactly
/// itself.
fn literal(path: &str) -> bool {
    path.starts_with('/')
        && path.trim() == path
        && !path.contains("//")
        && !path.contains("..")
        && !path.contains(['*', '?', '[', '$'])
        && !path.chars().any(char::is_control)
}

fn patterns_in(text: &str) -> impl Iterator<Item = &str> {
    text.lines()
        .map(str::trim)
        .filter(|l| !l.is_empty() && !l.starts_with('#'))
}

fn io_error(e: io::Error) -> ProtectError {
    ProtectError::Io(e.kind())
}

/// Adds `path` to the whitelist `file`. `active` are the patterns Mole reported as
/// active in the preview, `home` the user's home folder.
pub fn protect(
    file: &Path,
    active: &[String],
    path: &str,
    home: &Path,
) -> Result<Protected, ProtectError> {
    if !literal(path) {
        return Err(ProtectError::NotLiteral);
    }
    let trash = home.join(".Trash");
    let target = Path::new(path);
    if target != trash && target.starts_with(&trash) {
        return Err(ProtectError::InTrash);
    }
    let meta = match std::fs::symlink_metadata(file) {
        Ok(m) => Some(m),
        Err(e) if e.kind() == io::ErrorKind::NotFound => None,
        Err(e) => return Err(io_error(e)),
    };
    let Some(meta) = meta else {
        // a new file would replace Mole's defaults: start it with what was active
        if active.is_empty() {
            return Err(ProtectError::Missing);
        }
        let mut text = String::new();
        for pattern in active.iter().map(|p| p.trim()).filter(|p| !p.is_empty()) {
            text.push_str(pattern);
            text.push('\n');
        }
        if !patterns_in(&text).any(|l| l == path) {
            text.push_str(path);
            text.push('\n');
        }
        write_atomic(file, text.as_bytes()).map_err(io_error)?;
        return Ok(Protected {
            added: true,
            patterns: patterns_in(&text).count(),
        });
    };
    if !meta.file_type().is_file() || meta.len() > MAX_FILE_BYTES {
        return Err(ProtectError::Unsafe);
    }
    let old = std::fs::read(file).map_err(io_error)?;
    let Ok(mut text) = String::from_utf8(old.clone()) else {
        return Err(ProtectError::Unsafe);
    };
    if patterns_in(&text).any(|l| l == path) {
        return Ok(Protected {
            added: false,
            patterns: patterns_in(&text).count(),
        });
    }
    let backup = file.with_file_name(BACKUP_NAME);
    if std::fs::symlink_metadata(&backup).is_err() {
        write_atomic(&backup, &old).map_err(io_error)?;
    }
    if !text.is_empty() && !text.ends_with('\n') {
        text.push('\n');
    }
    text.push_str(path);
    text.push('\n');
    write_atomic(file, text.as_bytes()).map_err(io_error)?;
    // the rewritten file keeps the rights the user gave it
    let _ = std::fs::set_permissions(file, meta.permissions());
    Ok(Protected {
        added: true,
        patterns: patterns_in(&text).count(),
    })
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::fs;
    use std::path::PathBuf;
    use tempfile::{TempDir, tempdir};

    fn setup() -> (TempDir, PathBuf, PathBuf) {
        let d = tempdir().unwrap();
        let file = d.path().join("config dir").join("whitelist");
        let home = PathBuf::from("/Users/demo");
        (d, file, home)
    }

    fn active() -> Vec<String> {
        vec![
            "/Users/demo/Library/Caches/JetBrains*".into(),
            "/b c".into(),
        ]
    }

    fn backup(file: &Path) -> PathBuf {
        file.with_file_name(BACKUP_NAME)
    }

    #[test]
    fn a_new_file_keeps_what_was_active() {
        let (_d, file, home) = setup();
        let got = protect(&file, &active(), "/x", &home).unwrap();
        assert_eq!(
            got,
            Protected {
                added: true,
                patterns: 3
            }
        );
        assert_eq!(
            fs::read_to_string(&file).unwrap(),
            "/Users/demo/Library/Caches/JetBrains*\n/b c\n/x\n"
        );
        assert!(!backup(&file).exists(), "nothing of the user's to keep");
    }

    #[test]
    fn without_active_patterns_no_file_is_made() {
        let (_d, file, home) = setup();
        assert_eq!(protect(&file, &[], "/x", &home), Err(ProtectError::Missing));
        assert!(!file.exists());
    }

    #[test]
    fn an_existing_file_is_only_appended() {
        let (_d, file, home) = setup();
        fs::create_dir_all(file.parent().unwrap()).unwrap();
        fs::write(&file, "# mine\n/a").unwrap();
        let got = protect(&file, &active(), "/x", &home).unwrap();
        assert_eq!(
            got,
            Protected {
                added: true,
                patterns: 2
            }
        );
        // the active patterns of the preview are not copied in: the file is the user's
        assert_eq!(fs::read_to_string(&file).unwrap(), "# mine\n/a\n/x\n");
        assert_eq!(fs::read_to_string(backup(&file)).unwrap(), "# mine\n/a");
    }

    #[test]
    fn the_backup_is_made_once() {
        let (_d, file, home) = setup();
        fs::create_dir_all(file.parent().unwrap()).unwrap();
        fs::write(&file, "/a\n").unwrap();
        protect(&file, &[], "/x", &home).unwrap();
        protect(&file, &[], "/y", &home).unwrap();
        assert_eq!(fs::read_to_string(backup(&file)).unwrap(), "/a\n");
        assert_eq!(fs::read_to_string(&file).unwrap(), "/a\n/x\n/y\n");
    }

    #[test]
    fn already_there() {
        let (_d, file, home) = setup();
        fs::create_dir_all(file.parent().unwrap()).unwrap();
        fs::write(&file, "# c\n\n  /x  \n/other\n").unwrap();
        let got = protect(&file, &active(), "/x", &home).unwrap();
        assert_eq!(
            got,
            Protected {
                added: false,
                patterns: 2
            }
        );
        assert_eq!(
            fs::read_to_string(&file).unwrap(),
            "# c\n\n  /x  \n/other\n"
        );
        assert!(!backup(&file).exists());
    }

    #[test]
    fn not_literal() {
        let (_d, file, home) = setup();
        for bad in [
            "/a/*",
            "/a?",
            "/a[b]",
            "/a/$HOME",
            "~/a",
            " /a",
            "/a ",
            "/a/../b",
            "/a//b",
            "a/b",
            "/a\nb",
            "/a\tb",
            "",
            "/a\u{7}",
            // review 082 #2: Mole drops every line with two dots anywhere – a name like this
            // would be "protected" and deleted all the same
            "/Users/x/Library/Caches/foo..bar",
            "/a/..hidden",
            "/a/b..",
        ] {
            assert_eq!(
                protect(&file, &active(), bad, &home),
                Err(ProtectError::NotLiteral),
                "{bad:?}"
            );
        }
        assert!(!file.exists());
    }

    #[test]
    fn the_trash() {
        let (_d, file, home) = setup();
        assert_eq!(
            protect(&file, &active(), "/Users/demo/.Trash/x", &home),
            Err(ProtectError::InTrash)
        );
        assert_eq!(
            protect(&file, &active(), "/Users/demo/.Trash/a/b", &home),
            Err(ProtectError::InTrash)
        );
        assert!(
            protect(&file, &active(), "/Users/demo/.Trash", &home)
                .unwrap()
                .added
        );
        assert!(
            fs::read_to_string(&file)
                .unwrap()
                .ends_with("/Users/demo/.Trash\n")
        );
        // another user's Trash is just a path
        assert!(
            protect(&file, &active(), "/Users/other/.Trash/x", &home)
                .unwrap()
                .added
        );
    }

    #[cfg(unix)]
    #[test]
    fn unsafe_targets() {
        let (d, file, home) = setup();
        fs::create_dir_all(file.parent().unwrap()).unwrap();
        let elsewhere = d.path().join("elsewhere");
        fs::write(&elsewhere, "/keep\n").unwrap();
        std::os::unix::fs::symlink(&elsewhere, &file).unwrap();
        assert_eq!(
            protect(&file, &active(), "/x", &home),
            Err(ProtectError::Unsafe)
        );
        assert_eq!(fs::read_to_string(&elsewhere).unwrap(), "/keep\n");
        fs::remove_file(&file).unwrap();
        fs::create_dir(&file).unwrap();
        assert_eq!(
            protect(&file, &active(), "/x", &home),
            Err(ProtectError::Unsafe)
        );
    }

    #[test]
    fn unicode_and_spaces() {
        let (_d, file, home) = setup();
        let path = "/Users/d ä/Lib 🎬/x y";
        protect(&file, &active(), path, &home).unwrap();
        assert_eq!(
            fs::read_to_string(&file).unwrap().lines().last(),
            Some(path)
        );
    }

    #[test]
    fn windows_line_ends_stay() {
        let (_d, file, home) = setup();
        fs::create_dir_all(file.parent().unwrap()).unwrap();
        fs::write(&file, "/a\r\n/x\r\n").unwrap();
        assert!(!protect(&file, &[], "/x", &home).unwrap().added);
    }
}
