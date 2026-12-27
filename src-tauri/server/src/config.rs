//! The settings of the server (design 089 E2/E4/E7): read once from the environment, checked
//! strictly – a container that starts with a typo in a variable says so instead of running
//! open or with a folder unlocked.

use std::net::IpAddr;
use std::path::{Component, Path, PathBuf};

pub const DEFAULT_PORT: u16 = 8080;
/// A shorter password is accepted with a warning: it is the only fence before all shares.
pub const SHORT_PASSWORD: usize = 10;

/// Host names the server answers to (DNS rebinding).
#[derive(Debug, Clone, PartialEq, Eq)]
pub enum AllowedHosts {
    /// Addresses, `localhost`, names without a dot and private suffixes – plus these names.
    Private(Vec<String>),
    /// `FNF_ALLOWED_HOSTS=*`: no check.
    Any,
}

#[derive(Clone, PartialEq, Eq)]
pub struct Config {
    pub bind: IpAddr,
    pub port: u16,
    /// `settings.json`, `keymap.json`, … and the cache.
    pub config_dir: PathBuf,
    /// Where the host's folders are mounted: `<data_dir>/mnt` is Unraid's `/mnt`.
    pub data_dir: PathBuf,
    /// The built frontend.
    pub web_dir: PathBuf,
    pub password: String,
    pub allowed_hosts: AllowedHosts,
    /// Further locked folders, as Unraid writes them (`/mnt/user/Backup`).
    pub exclude: Vec<String>,
    /// Folders to unlock that are locked by default.
    pub show: Vec<String>,
    /// Show single disks and pools.
    pub show_disks: bool,
}

fn absolute(name: &str, value: &str) -> Result<PathBuf, String> {
    let path = PathBuf::from(value.trim());
    if !path.is_absolute() {
        return Err(format!("{name}: {value:?} is not an absolute path"));
    }
    if path.components().any(|c| matches!(c, Component::ParentDir)) {
        return Err(format!("{name}: {value:?} must not contain \"..\""));
    }
    // no trailing separator, no `.` segments
    Ok(path.components().collect())
}

/// Folders in one line. A comma, semicolon, colon or line break separates two of them only
/// when a `/` follows: folder names may contain these characters.
fn folders(value: &str) -> Vec<String> {
    let mut out = vec![String::new()];
    let mut chars = value.chars().peekable();
    while let Some(c) = chars.next() {
        if matches!(c, ',' | ';' | ':' | '\n') {
            let mut blanks = String::new();
            while let Some(b) = chars.next_if(|b| b.is_whitespace()) {
                blanks.push(b);
            }
            if chars.peek().is_none_or(|n| *n == '/') {
                out.push(String::new());
            } else if let Some(last) = out.last_mut() {
                last.push(c);
                last.push_str(&blanks);
            }
        } else if let Some(last) = out.last_mut() {
            last.push(c);
        }
    }
    out.iter()
        .map(|f| f.trim().to_owned())
        .filter(|f| !f.is_empty())
        .collect()
}

fn yes_no(name: &str, value: &str) -> Result<bool, String> {
    match value.trim().to_ascii_lowercase().as_str() {
        "yes" | "true" | "1" | "on" => Ok(true),
        "no" | "false" | "0" | "off" => Ok(false),
        _ => Err(format!("{name}: {value:?} is neither yes nor no")),
    }
}

impl Config {
    /// Reads the settings. `get` returns a variable (unset or empty = `None`), `exe_dir` is the
    /// folder of the program (the frontend lies next to it unless `FNF_WEB_DIR` says otherwise).
    pub fn from_env(
        get: &dyn Fn(&str) -> Option<String>,
        exe_dir: Option<&Path>,
    ) -> Result<Config, String> {
        let var = |name: &str| get(name).filter(|v| !v.trim().is_empty());
        let config_dir = absolute(
            "FNF_CONFIG_DIR",
            &var("FNF_CONFIG_DIR")
                .ok_or("FNF_CONFIG_DIR is not set (the folder of the settings)")?,
        )?;
        let data_dir = absolute(
            "FNF_DATA_DIR",
            &var("FNF_DATA_DIR")
                .ok_or("FNF_DATA_DIR is not set (the folder that holds the server's /mnt)")?,
        )?;
        let web_dir = match var("FNF_WEB_DIR") {
            Some(v) => absolute("FNF_WEB_DIR", &v)?,
            None => exe_dir
                .map(|d| d.join("web"))
                .ok_or("FNF_WEB_DIR is not set (the folder of the built frontend)")?,
        };
        let shares = data_dir.join("mnt");
        for (name, dir) in [("FNF_CONFIG_DIR", &config_dir), ("FNF_WEB_DIR", &web_dir)] {
            if dir.starts_with(&shares) || shares.starts_with(dir) {
                return Err(format!(
                    "{name} and the shares ({}) overlap: the server needs a folder of its own",
                    shares.display()
                ));
            }
        }
        let bind: IpAddr = match var("FNF_BIND") {
            Some(v) => v
                .trim()
                .parse()
                .map_err(|_| format!("FNF_BIND: {v:?} is not an IP address"))?,
            None => IpAddr::from([127, 0, 0, 1]),
        };
        let port = match var("FNF_PORT") {
            Some(v) => v
                .trim()
                .parse::<u16>()
                .ok()
                .filter(|p| *p != 0)
                .ok_or_else(|| format!("FNF_PORT: {v:?} is not a port (1–65535)"))?,
            None => DEFAULT_PORT,
        };
        let allowed_hosts = match var("FNF_ALLOWED_HOSTS") {
            Some(v) => {
                let names: Vec<String> = v
                    .split([',', ' ', ';'])
                    .map(|n| n.trim().trim_end_matches('.').to_ascii_lowercase())
                    .filter(|n| !n.is_empty())
                    .collect();
                if names.iter().any(|n| n == "*") {
                    AllowedHosts::Any
                } else {
                    if let Some(bad) = names.iter().find(|n| !valid_host_name(n)) {
                        return Err(format!(
                            "FNF_ALLOWED_HOSTS: {bad:?} is not a host name (no scheme, no port, no path)"
                        ));
                    }
                    AllowedHosts::Private(names)
                }
            }
            None => AllowedHosts::Private(Vec::new()),
        };
        // not trimmed: a password may begin or end with a blank. Fail closed: whoever reaches
        // the port could delete every share otherwise
        let password = get("FNF_PASSWORD")
            .filter(|p| !p.trim().is_empty())
            .ok_or("FNF_PASSWORD is not set: the server gives access to all shares and does not start without a password")?;
        Ok(Config {
            bind,
            port,
            config_dir,
            data_dir,
            web_dir,
            password,
            allowed_hosts,
            exclude: var("FNF_EXCLUDE").map_or_else(Vec::new, |v| folders(&v)),
            show: var("FNF_SHOW").map_or_else(Vec::new, |v| folders(&v)),
            show_disks: match var("FNF_SHOW_DISKS") {
                Some(v) => yes_no("FNF_SHOW_DISKS", &v)?,
                None => false,
            },
        })
    }

    pub fn cache_dir(&self) -> PathBuf {
        self.config_dir.join("cache")
    }
}

/// Letters, digits, `-` and `.` – what a DNS name is made of.
pub fn valid_host_name(name: &str) -> bool {
    !name.is_empty()
        && name.len() <= 253
        && name
            .bytes()
            .all(|b| b.is_ascii_alphanumeric() || b == b'-' || b == b'.')
        && !name.starts_with(['.', '-'])
        && !name.contains("..")
}

// the settings of a Linux container: `/config` is no absolute path on Windows
#[cfg(all(test, unix))]
mod tests {
    use super::*;
    use std::collections::HashMap;

    /// The settings of the container image.
    const IMAGE: &[(&str, &str)] = &[
        ("FNF_CONFIG_DIR", "/config"),
        ("FNF_DATA_DIR", "/data"),
        ("FNF_BIND", "0.0.0.0"),
        ("FNF_WEB_DIR", "/app/web"),
        ("FNF_PASSWORD", "langes passwort"),
    ];

    fn with(extra: &[(&str, &str)]) -> Result<Config, String> {
        let map: HashMap<String, String> = IMAGE
            .iter()
            .chain(extra)
            .map(|(k, v)| ((*k).to_owned(), (*v).to_owned()))
            .collect();
        Config::from_env(&|name| map.get(name).cloned(), Some(Path::new("/app")))
    }

    fn error(extra: &[(&str, &str)]) -> String {
        with(extra).err().unwrap_or_else(|| panic!("{extra:?}"))
    }

    #[test]
    fn the_image_defaults() {
        let c = with(&[]).unwrap_or_else(|e| panic!("{e}"));
        assert_eq!((c.bind.to_string().as_str(), c.port), ("0.0.0.0", 8080));
        assert_eq!(c.config_dir, Path::new("/config"));
        assert_eq!(c.cache_dir(), Path::new("/config/cache"));
        assert_eq!(c.data_dir, Path::new("/data"));
        assert_eq!(c.allowed_hosts, AllowedHosts::Private(vec![]));
        assert!(c.exclude.is_empty() && c.show.is_empty() && !c.show_disks);
        // without FNF_BIND only this computer is answered
        assert!(with(&[("FNF_BIND", "")]).is_ok_and(|c| c.bind.is_loopback()));
    }

    #[test]
    fn no_start_without_a_password() {
        for none in ["", "   "] {
            assert!(error(&[("FNF_PASSWORD", none)]).contains("FNF_PASSWORD"));
        }
        let c = with(&[("FNF_PASSWORD", " s3cret: ")]).unwrap_or_else(|e| panic!("{e}"));
        assert_eq!(c.password, " s3cret: ");
    }

    #[test]
    fn mistakes_are_named() {
        for (name, bad) in [
            ("FNF_CONFIG_DIR", ""),
            ("FNF_CONFIG_DIR", "config"),
            ("FNF_CONFIG_DIR", "/config/../etc"),
            ("FNF_CONFIG_DIR", "/data/mnt/user/appdata/fnf"),
            ("FNF_CONFIG_DIR", "/data"),
            ("FNF_CONFIG_DIR", "/"),
            ("FNF_WEB_DIR", "/data/mnt/user/web"),
            ("FNF_DATA_DIR", ""),
            ("FNF_DATA_DIR", "data"),
            ("FNF_PORT", "0"),
            ("FNF_PORT", "65536"),
            ("FNF_PORT", "80 80"),
            ("FNF_BIND", "tower"),
            ("FNF_SHOW_DISKS", "maybe"),
            ("FNF_ALLOWED_HOSTS", "https://nas.example.com"),
            ("FNF_ALLOWED_HOSTS", "tower:8080"),
        ] {
            let e = error(&[(name, bad)]);
            assert!(e.contains(name), "{name}={bad:?}: {e}");
        }
    }

    #[test]
    fn lists_of_folders() {
        for (value, expected) in [
            ("/mnt/user/A", vec!["/mnt/user/A"]),
            (
                "/mnt/user/A, /mnt/user/B;/mnt/user/C:/mnt/user/D\n/mnt/user/E,",
                vec![
                    "/mnt/user/A",
                    "/mnt/user/B",
                    "/mnt/user/C",
                    "/mnt/user/D",
                    "/mnt/user/E",
                ],
            ),
            // separators in a name
            (
                "/mnt/user/Fotos, privat, /mnt/user/Teil: 2",
                vec!["/mnt/user/Fotos, privat", "/mnt/user/Teil: 2"],
            ),
            (" , ", vec![]),
        ] {
            assert_eq!(folders(value), expected, "{value:?}");
        }
        let c = with(&[("FNF_EXCLUDE", "/mnt/user/B"), ("FNF_SHOW_DISKS", "Yes")]);
        assert!(c.is_ok_and(|c| c.exclude == ["/mnt/user/B"] && c.show_disks));
    }

    #[test]
    fn hosts() {
        let hosts = |v| with(&[("FNF_ALLOWED_HOSTS", v)]).map(|c| c.allowed_hosts);
        assert_eq!(
            hosts("Files.Example.com, tower.fritz.box."),
            Ok(AllowedHosts::Private(vec![
                "files.example.com".into(),
                "tower.fritz.box".into()
            ]))
        );
        assert_eq!(hosts("a.example, *"), Ok(AllowedHosts::Any));
    }
}
