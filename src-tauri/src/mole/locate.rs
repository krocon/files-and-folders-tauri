//! Where `mo` and `brew` are (design 082): `mo` at Homebrew's two places, then in the
//! absolute folders of the login `PATH`; `brew` **only** at its two places – it installs
//! software, so it is never taken from a `PATH` something else may have extended.

use crate::url_download::tools::{find_in, run_output};
use std::path::{Path, PathBuf};
use std::time::Duration;

/// Homebrew's `bin` on Apple Silicon and on Intel.
pub const KNOWN_DIRS: [&str; 2] = ["/opt/homebrew/bin", "/usr/local/bin"];
const VERSION_TIMEOUT: Duration = Duration::from_secs(5);

#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord)]
pub struct Version(pub u32, pub u32, pub u32);

/// The oldest Mole the app was checked against (non-interactive mode, list format).
pub const MIN_VERSION: Version = Version(1, 53, 0);

impl std::fmt::Display for Version {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        write!(f, "{}.{}.{}", self.0, self.1, self.2)
    }
}

pub fn known_dirs() -> Vec<PathBuf> {
    KNOWN_DIRS.iter().map(PathBuf::from).collect()
}

/// `mo` at a known place, else in an absolute folder of the login `PATH`.
pub fn find_mole(known: &[PathBuf], path_dirs: &[PathBuf]) -> Option<PathBuf> {
    find_in(known, "mo").or_else(|| find_in(path_dirs, "mo"))
}

/// `brew` at a known place – never from the `PATH`.
pub fn find_brew(known: &[PathBuf]) -> Option<PathBuf> {
    find_in(known, "brew")
}

/// `Mole version 1.53.0` (the first line of `mo --version`).
pub fn parse_version(first_line: &str) -> Option<Version> {
    let rest = first_line.trim().strip_prefix("Mole version ")?;
    let numbers = rest
        .find(|c: char| !(c.is_ascii_digit() || c == '.'))
        .map_or(rest, |end| &rest[..end]);
    let mut parts = numbers.split('.').map(|p| p.parse::<u32>().ok());
    let version = Version(parts.next()??, parts.next()??, parts.next()??);
    parts.next().is_none().then_some(version)
}

/// Asks `mo --version`; `None` when it does not answer in time or not as expected. The
/// version is the first line that reads as one – Mole prints an empty line before it
/// when the terminal type is `dumb`.
pub fn version_of(mole: &Path, env: &[(String, String)]) -> Option<Version> {
    run_output(mole, "--version", env, VERSION_TIMEOUT)?
        .lines()
        .find_map(parse_version)
}

#[cfg(all(test, unix))]
mod tests {
    use super::*;
    use std::fs;
    use std::os::unix::fs::PermissionsExt;
    use tempfile::tempdir;

    fn program(dir: &Path, name: &str) -> PathBuf {
        fs::create_dir_all(dir).unwrap();
        let p = dir.join(name);
        fs::write(&p, "#!/bin/sh\necho \"Mole version 1.53.0\"\n").unwrap();
        fs::set_permissions(&p, fs::Permissions::from_mode(0o755)).unwrap();
        p
    }

    #[test]
    fn mole_at_a_known_place_wins_over_the_path() {
        let d = tempdir().unwrap();
        let known = d.path().join("known");
        let other = d.path().join("other");
        let want = program(&known, "mo");
        program(&other, "mo");
        assert_eq!(find_mole(&[known], &[other]), Some(want));
    }

    #[test]
    fn mole_from_the_path_when_no_known_place_has_it() {
        let d = tempdir().unwrap();
        let other = d.path().join("bin ä");
        let want = program(&other, "mo");
        assert_eq!(find_mole(&[d.path().join("none")], &[other]), Some(want));
        assert_eq!(find_mole(&[d.path().join("none")], &[]), None);
    }

    #[test]
    fn a_relative_folder_or_a_folder_named_mo_is_not_mole() {
        let d = tempdir().unwrap();
        fs::create_dir_all(d.path().join("bin/mo")).unwrap();
        assert_eq!(find_mole(&[], &[d.path().join("bin")]), None);
        assert_eq!(
            find_mole(&[], &[PathBuf::from("."), PathBuf::from("bin")]),
            None
        );
    }

    #[test]
    fn brew_only_at_the_known_places() {
        let d = tempdir().unwrap();
        let known = d.path().join("known");
        assert_eq!(find_brew(std::slice::from_ref(&known)), None);
        let want = program(&known, "brew");
        assert_eq!(find_brew(&[known]), Some(want));
    }

    #[test]
    fn versions() {
        assert_eq!(
            parse_version("Mole version 1.53.0"),
            Some(Version(1, 53, 0))
        );
        assert_eq!(
            parse_version("Mole version 1.77.0-beta"),
            Some(Version(1, 77, 0))
        );
        assert_eq!(
            parse_version("  Mole version 2.0.1  "),
            Some(Version(2, 0, 1))
        );
        for bad in [
            "mo 1",
            "",
            "Mole version 99999999999.1.1",
            "Mole version 1.2",
            "Mole version x.y.z",
            "Mole version 1.2.3.4",
            "version 1.2.3",
        ] {
            assert_eq!(parse_version(bad), None, "{bad}");
        }
        assert!(Version(1, 9, 0) < MIN_VERSION);
        assert!(Version(1, 52, 99) < MIN_VERSION);
        assert!(Version(1, 53, 0) >= MIN_VERSION);
        assert!(Version(2, 0, 0) > MIN_VERSION);
        assert_eq!(MIN_VERSION.to_string(), "1.53.0");
    }

    /// Found with the real Mole 1.53.0: with `TERM=dumb` it prints an empty line first.
    #[test]
    fn the_version_need_not_be_the_first_line() {
        let d = tempdir().unwrap();
        let mo = d.path().join("mo");
        fs::write(
            &mo,
            "#!/bin/sh\necho\necho \"Mole version 1.53.0\"\necho \"macOS: 27.3\"\n",
        )
        .unwrap();
        fs::set_permissions(&mo, fs::Permissions::from_mode(0o755)).unwrap();
        assert_eq!(version_of(&mo, &[]), Some(Version(1, 53, 0)));
    }

    #[test]
    fn asks_the_program_for_its_version() {
        let d = tempdir().unwrap();
        let mo = program(d.path(), "mo");
        assert_eq!(version_of(&mo, &[]), Some(Version(1, 53, 0)));
        assert_eq!(version_of(&d.path().join("missing"), &[]), None);
    }
}
