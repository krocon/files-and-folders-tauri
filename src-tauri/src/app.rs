//! What the commands need besides the feature modules and that has no Tauri in it (design 089
//! E1): shared by the desktop app (`commands`) and the server (`src-tauri/server`).

use crate::error::{FsError, FsErrorCode};
use crate::model::DirectoryListing;
use crate::paths::{Danger, normalize_lexically, validate_input_path};
use std::collections::HashMap;
use std::path::PathBuf;
use std::sync::atomic::{AtomicBool, Ordering};
use std::sync::{Arc, Mutex};

/// Lists a folder or an archive (`listing_gate` calls it off the runtime threads).
pub fn list_dir(dir: &std::path::Path) -> Result<DirectoryListing, FsError> {
    crate::test_slow::listing(dir);
    let mut listing = crate::archive::list_directory_or_archive(dir)?;
    // the frontend caches listings of network drives (design 030 E6); one statfs
    listing.network = listing.archive.is_none()
        && (crate::watch::netfs::is_network(dir) || crate::test_slow::is_network(dir));
    Ok(listing)
}

/// Where a typed location leads: a folder, or a file's folder with the file selected.
#[derive(Debug, Clone, PartialEq, Eq, serde::Serialize)]
#[serde(rename_all = "camelCase")]
pub struct Location {
    pub dir: String,
    pub select: Option<String>,
}

/// A typed path → folder (+ file to select). A folder inside an archive is
/// refused with a clear message: it is no target (archives are read-only) and
/// typed virtual paths are not navigated (review 016 #7).
pub fn location_of(path: &std::path::Path) -> Result<Location, FsError> {
    let meta = match std::fs::metadata(path) {
        Ok(m) => m,
        Err(e) => {
            if crate::archive::resolve(path).is_some() {
                return Err(FsError::new(
                    FsErrorCode::ArchiveError,
                    "A folder inside an archive cannot be typed or used as a target (archives are read-only) – open the archive in the panel",
                    Some(path),
                ));
            }
            return Err(FsError::from_io(&e, path));
        }
    };
    if meta.is_dir() {
        return Ok(Location {
            dir: path.to_string_lossy().into_owned(),
            select: None,
        });
    }
    let parent = crate::paths::parent_of(path)
        .ok_or_else(|| FsError::new(FsErrorCode::NotADirectory, "No parent folder", Some(path)))?;
    Ok(Location {
        dir: parent.to_string_lossy().into_owned(),
        select: Some(listed_path(&parent, path).to_string_lossy().into_owned()),
    })
}

/// Entries of the folder looked at to find the listed name of a typed file.
const LISTED_NAME_SCAN: usize = 100_000;

/// The file at `path` under the name its folder `parent` lists it with (review 079 #1).
/// On a case-insensitive volume `README.TXT` finds `ReadMe.txt`, and a name typed in NFC
/// finds the one stored in NFD – but the listing knows only the stored name, and the
/// panel looks the entry up by its path. The entry is found by its identity (device and
/// inode / volume and file index, links not followed), never by folding names here. The
/// typed name wins if the folder lists it; whatever cannot be read leaves the typed path.
fn listed_path(parent: &std::path::Path, path: &std::path::Path) -> PathBuf {
    let typed_path = || path.to_path_buf();
    let (Some(typed), Some(id)) = (path.file_name(), crate::platform::entry_id(path)) else {
        return typed_path();
    };
    let Ok(entries) = crate::access::read_dir(parent) else {
        return typed_path();
    };
    let typed_lower = typed.to_string_lossy().to_lowercase();
    // another name of the same file; one that differs only in case is preferred (hard links)
    let mut found: Option<(std::ffi::OsString, bool)> = None;
    for entry in entries.take(LISTED_NAME_SCAN).flatten() {
        let name = entry.file_name();
        if name == typed {
            return typed_path();
        }
        let same_case = name.to_string_lossy().to_lowercase() == typed_lower;
        // cheap first: the inode from the folder itself; elsewhere only names that differ in case
        #[cfg(unix)]
        let candidate = std::os::unix::fs::DirEntryExt::ino(&entry) == id.1;
        #[cfg(not(unix))]
        let candidate = same_case;
        if !candidate
            || found.as_ref().is_some_and(|(_, best)| *best || !same_case)
            || crate::platform::entry_id(&entry.path()) != Some(id)
        {
            continue;
        }
        found = Some((name, same_case));
    }
    found.map_or_else(typed_path, |(name, _)| parent.join(name))
}

/// Cancel tokens of running clean-folders searches, by the frontend's scan id
/// (review 008 #2). A cancel that arrives before its search leaves a set token.
#[derive(Default)]
pub struct CleanScanState {
    tokens: Mutex<HashMap<String, Arc<AtomicBool>>>,
}

/// Most search ids kept; a cancel without its search is the only way to grow.
const MAX_SCAN_TOKENS: usize = 64;

impl CleanScanState {
    fn lock(&self) -> std::sync::MutexGuard<'_, HashMap<String, Arc<AtomicBool>>> {
        self.tokens.lock().unwrap_or_else(|e| e.into_inner())
    }

    /// The token of `id` (a cancel may have come first).
    pub fn begin(&self, id: &str) -> Arc<AtomicBool> {
        self.lock().entry(id.to_string()).or_default().clone()
    }

    pub fn end(&self, id: &str) {
        self.lock().remove(id);
    }

    pub fn cancel(&self, id: &str) {
        let mut tokens = self.lock();
        if !tokens.contains_key(id) && tokens.len() >= MAX_SCAN_TOKENS {
            tokens.retain(|_, t| !t.load(Ordering::SeqCst));
        }
        tokens
            .entry(id.to_string())
            .or_default()
            .store(true, Ordering::SeqCst);
    }
}

#[derive(Debug, Clone, PartialEq, Eq, serde::Serialize)]
#[serde(rename_all = "camelCase")]
pub struct PathCheck {
    pub path: String,
    pub danger: Option<Danger>,
}

/// Paths and folders of one `classify_paths` call.
pub const MAX_CLASSIFY_PATHS: usize = 2_000_000;
pub const MAX_CLASSIFY_FOLDERS: usize = 32;

fn too_many(what: &str) -> FsError {
    FsError::new(FsErrorCode::TooMany, format!("Too many {what}"), None)
}

/// `result[i][j]`: path `i` lies in folder `j` (or below) – purely lexical (design 042 E2a).
pub fn classify_paths(paths: &[String], folders: &[String]) -> Result<Vec<Vec<bool>>, FsError> {
    if paths.len() > MAX_CLASSIFY_PATHS {
        return Err(too_many("paths"));
    }
    if folders.len() > MAX_CLASSIFY_FOLDERS {
        return Err(too_many("folders"));
    }
    let folders: Vec<PathBuf> = folders
        .iter()
        .map(|f| validate_input_path(f).map(|p| fold(&normalize_lexically(&p))))
        .collect::<Result<_, _>>()?;
    Ok(classify(paths, &folders))
}

/// Case folding of the platforms whose file systems ignore case.
fn fold(p: &std::path::Path) -> PathBuf {
    if cfg!(any(target_os = "macos", windows)) {
        PathBuf::from(p.to_string_lossy().to_lowercase())
    } else {
        p.to_path_buf()
    }
}

fn classify(paths: &[String], folders: &[PathBuf]) -> Vec<Vec<bool>> {
    paths
        .iter()
        .map(|p| {
            let p = fold(&normalize_lexically(std::path::Path::new(p)));
            folders.iter().map(|f| p.starts_with(f)).collect()
        })
        .collect()
}

/// The answer for an image request, whatever carries it (a URI scheme or HTTP).
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct ImageReply {
    pub status: u16,
    pub headers: Vec<(&'static str, &'static str)>,
    pub body: Vec<u8>,
}

impl ImageReply {
    /// All serve slots are taken (review 2).
    pub fn busy() -> Self {
        Self {
            status: 503,
            headers: vec![("Cache-Control", "no-store"), ("Retry-After", "1")],
            body: Vec::new(),
        }
    }
}

/// The image of a preview token (design 010 E3) or a thumbnail of the duplicate search (042).
pub fn preview_reply(tokens: &crate::preview::ImageTokens, uri_path: &str) -> ImageReply {
    let token = uri_path.trim_start_matches('/');
    let mut headers = vec![
        ("X-Content-Type-Options", "nosniff"),
        ("Cache-Control", "no-store"),
    ];
    // thumbnails of the duplicate search (design 042 E6.5): `t` + 32 hex, made in memory
    let found = if crate::duplicates::thumbs::is_token(token) {
        crate::duplicates::thumbs::serve(token).map(|bytes| (bytes, "image/jpeg"))
    } else if token.len() == 32 && token.bytes().all(|b| b.is_ascii_hexdigit()) {
        crate::preview::serve_image(tokens, token)
    } else {
        None
    };
    let Some((body, mime)) = found else {
        return ImageReply {
            status: 404,
            headers,
            body: Vec::new(),
        };
    };
    headers.push(("Content-Type", mime));
    if mime == "image/svg+xml" {
        headers.push((
            "Content-Security-Policy",
            "default-src 'none'; style-src 'unsafe-inline'",
        ));
    }
    ImageReply {
        status: 200,
        headers,
        body,
    }
}

/// One thumbnail of the image overview (design 074).
pub fn thumb_reply(answer: &crate::image_overview::Answer) -> ImageReply {
    let nosniff = ("X-Content-Type-Options", "nosniff");
    match answer.as_ref() {
        Ok(bytes) => ImageReply {
            status: 200,
            headers: vec![
                nosniff,
                ("Content-Type", "image/jpeg"),
                // the URL carries `?v=<mtime>`: a changed image has another URL
                ("Cache-Control", "max-age=31536000, immutable"),
            ],
            body: bytes.clone(),
        },
        Err(status) => ImageReply {
            status: *status,
            headers: vec![nosniff, ("Cache-Control", "no-store")],
            body: Vec::new(),
        },
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::path::Path;

    #[test]
    fn classify_by_folder() {
        let folders = vec![
            fold(Path::new("/h/Archiv")),
            fold(Path::new("/h/Fotos/2024")),
        ];
        let r = classify(
            &[
                "/h/Archiv/a.jpg".into(),
                "/h/Archiv2/a.jpg".into(),
                "/h/Fotos/2024/x/y.jpg".into(),
                "/h/archiv/b.jpg".into(),
            ],
            &folders,
        );
        assert_eq!(r[0], vec![true, false]);
        assert_eq!(
            r[1],
            vec![false, false],
            "a name that only starts like the folder"
        );
        assert_eq!(r[2], vec![false, true]);
        // macOS/Windows: without case
        assert_eq!(r[3][0], cfg!(any(target_os = "macos", windows)));
    }

    /// Review 008 #2: a cancel reaches a running search and one not started yet.
    #[test]
    fn clean_scan_tokens() {
        let st = CleanScanState::default();
        let a = st.begin("a");
        assert!(!a.load(Ordering::SeqCst));
        st.cancel("a");
        assert!(a.load(Ordering::SeqCst));
        st.end("a");
        st.cancel("b"); // before its search
        assert!(st.begin("b").load(Ordering::SeqCst));
        st.end("b");
        for i in 0..200 {
            st.cancel(&format!("late {i}")); // after the search ended: bounded
        }
        assert!(st.lock().len() <= MAX_SCAN_TOKENS);
    }
}
