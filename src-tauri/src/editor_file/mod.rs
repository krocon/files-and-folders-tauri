//! Reading and writing a text file for the built-in editor (design 090 E4–E6). Pure: no Tauri,
//! no window – the desktop's and the server's commands both end here.
//!
//! Reading finds out the encoding and says when it could not decode everything. Writing keeps
//! what belongs to the file besides its bytes (`meta`), replaces it in one step, and refuses if
//! the file is no longer the one that was read ([`Stamp`]). Contents are never logged.

mod encode;
mod meta;
mod save;
#[cfg(test)]
mod tests;

use crate::error::{FsError, FsErrorCode};
use crate::preview::detect::looks_binary;
use crate::preview::encoding::{self, Encoding};
use crate::preview::{HEAD_BYTES, open_regular};
use serde::{Deserialize, Serialize};
use std::fs::{self, Metadata};
use std::io::{self, Read};
use std::path::{Path, PathBuf};
use std::time::SystemTime;

/// The largest file the editor opens: the whole text is in memory of the page.
pub const MAX_LOAD_BYTES: u64 = 32 * 1024 * 1024;
/// The largest file it writes – more, so that nobody loses what was typed into a full one.
pub const MAX_SAVE_BYTES: usize = 64 * 1024 * 1024;

/// What tells whether a file is still the one that was read: size and modification time. No
/// inode – a FUSE mount (Unraid's `/mnt/user`) gives a file a new one at any time –, and no
/// change time: a Finder tag does not change the text.
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
pub struct Stamp {
    pub size: u64,
    /// Nanoseconds since 1970 – as text, a JavaScript number does not hold them.
    pub modified_ns: Option<String>,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct EditorFile {
    pub path: String,
    pub name: String,
    pub text: String,
    /// Id of [`Encoding`].
    pub encoding: &'static str,
    pub bom: bool,
    /// Some bytes mean nothing in this encoding: saving would lose them.
    pub lossy: bool,
    pub read_only: bool,
    pub stamp: Stamp,
}

#[derive(Debug, Clone, Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
pub struct SaveRequest {
    pub text: String,
    pub encoding: String,
    pub bom: bool,
    /// The stamp of the file the text comes from.
    pub expected: Stamp,
    /// Write even if the file is another one by now, or gone.
    pub overwrite: bool,
}

/// Reads `path` (links are followed). `encoding`: an id of [`Encoding`], `None` = find out.
pub fn load(path: &Path, encoding: Option<&str>) -> Result<EditorFile, FsError> {
    let failed = |e: io::Error| FsError::from_io(&e, path);
    crate::access::check_again(path).map_err(failed)?;
    let chosen = encoding.map(encoding_of).transpose()?;
    // the stamp first: what changes while we read is a change
    let mut file = open_regular(path)?;
    let stamp = stamp_of(&file.metadata().map_err(failed)?);
    let mut bytes = Vec::with_capacity(stamp.size.min(MAX_LOAD_BYTES) as usize);
    if stamp.size <= MAX_LOAD_BYTES {
        let limit = MAX_LOAD_BYTES + 1;
        let read = Read::by_ref(&mut file).take(limit).read_to_end(&mut bytes);
        read.map_err(failed)?;
    }
    if stamp.size.max(bytes.len() as u64) > MAX_LOAD_BYTES {
        return Err(too_large(path));
    }
    if looks_binary(&bytes[..bytes.len().min(HEAD_BYTES)]) {
        return Err(not_text(path));
    }
    let enc = chosen.unwrap_or_else(|| encoding::detect(&bytes, false));
    let bom = encoding::bom(&bytes).is_some_and(|(e, _)| e == enc);
    let (text, lossy) = encoding::decode(&bytes, enc, false);
    Ok(EditorFile {
        path: path.to_string_lossy().into_owned(),
        name: path
            .file_name()
            .unwrap_or_default()
            .to_string_lossy()
            .into_owned(),
        text,
        encoding: enc.id(),
        bom,
        lossy,
        read_only: !save::writable(path),
        stamp,
    })
}

/// Looks at `path` before a window is opened for it: a text file of a size the editor takes?
/// ([`load`] checks again.) Gives its physical place, all links resolved.
pub fn probe(path: &Path) -> Result<PathBuf, FsError> {
    let failed = |e: io::Error| FsError::from_io(&e, path);
    crate::access::check_again(path).map_err(failed)?;
    let file = open_regular(path)?;
    if file.metadata().map_err(failed)?.len() > MAX_LOAD_BYTES {
        return Err(too_large(path));
    }
    let mut head = Vec::with_capacity(HEAD_BYTES);
    let read = file.take(HEAD_BYTES as u64).read_to_end(&mut head);
    read.map_err(failed)?;
    if looks_binary(&head) {
        return Err(not_text(path));
    }
    fs::canonicalize(path).map_err(failed)
}

/// Writes the text and gives the stamp of the new file.
pub fn save(path: &Path, req: &SaveRequest) -> Result<Stamp, FsError> {
    let enc = encoding_of(&req.encoding)?;
    let bytes = encode::encode(&req.text, enc, req.bom).map_err(|u| {
        let text = format!("{} ({}:{})", u.ch, u.line, u.column);
        FsError::new(FsErrorCode::UnmappableChar, text, Some(path))
    })?;
    if bytes.len() > MAX_SAVE_BYTES {
        return Err(too_large(path));
    }
    let failed = |e: io::Error| FsError::from_io(&e, path);
    crate::access::check_again(path).map_err(failed)?;
    let target = target_of(path)?;
    save::write(&target, &bytes, &|| match req.overwrite {
        true => Ok(()),
        false => same_as(&target, &req.expected),
    })?;
    Ok(stamp_of(&fs::metadata(&target).map_err(failed)?))
}

/// The stamp of the file as it is now; `None` = it is gone.
pub fn check(path: &Path) -> Result<Option<Stamp>, FsError> {
    let failed = |e: io::Error| FsError::from_io(&e, path);
    match crate::access::check_again(path).and_then(|()| fs::metadata(path)) {
        Ok(m) => Ok(Some(stamp_of(&m))),
        Err(e) if e.kind() == io::ErrorKind::NotFound => Ok(None),
        Err(e) => Err(failed(e)),
    }
}

/// The file behind a link: the link stays, the file is written. A link to nowhere has none.
fn target_of(path: &Path) -> Result<PathBuf, FsError> {
    match fs::symlink_metadata(path) {
        Ok(m) if m.is_symlink() => {
            crate::access::resolve(path).map_err(|e| FsError::from_io(&e, path))
        }
        _ => Ok(path.to_path_buf()),
    }
}

fn same_as(path: &Path, expected: &Stamp) -> Result<(), FsError> {
    match check(path)? {
        Some(now) if now == *expected => Ok(()),
        _ => Err(save::changed(path)),
    }
}

fn stamp_of(meta: &Metadata) -> Stamp {
    let since_1970 = |t: SystemTime| match t.duration_since(SystemTime::UNIX_EPOCH) {
        Ok(d) => d.as_nanos().to_string(),
        Err(e) => format!("-{}", e.duration().as_nanos()),
    };
    Stamp {
        size: meta.len(),
        modified_ns: meta.modified().ok().map(since_1970),
    }
}

fn encoding_of(id: &str) -> Result<Encoding, FsError> {
    Encoding::from_id(id)
        .ok_or_else(|| FsError::new(FsErrorCode::InvalidMessage, "Unknown encoding", None))
}

fn not_text(path: &Path) -> FsError {
    FsError::new(FsErrorCode::NotText, "Not a text file", Some(path))
}

fn too_large(path: &Path) -> FsError {
    FsError::new(
        FsErrorCode::FileTooLarge,
        "The file is too large for the editor",
        Some(path),
    )
}
