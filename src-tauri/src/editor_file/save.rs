//! Writing a file for the editor (after editlicious, design 033 there; same author): the whole
//! new text goes into a file next to the old one, gets what belongs to the old one (`meta`) and
//! takes its place. Breaking off at any point leaves the old file as it was – or, where the file
//! itself has to be written, the whole text beside it.
//!
//! On a server the folder may belong to others too: any name in it, also that of our temporary
//! file, can become a link to a locked folder at any time. So the file is held open from the
//! start and never looked up by its name again – it gets its rights, and is read, through the
//! handle – and it takes the place of the old one only if the name still means it.

use super::meta;
use crate::access::{self, Excluded};
use crate::error::{FsError, FsErrorCode};
use crate::platform;
use std::fs::{self, File, OpenOptions};
use std::io::{self, Read, Seek, SeekFrom, Write};
use std::path::{Path, PathBuf};

/// Short and not to be guessed; the panels never show it (`watch::batch`).
fn temp_beside(target: &Path) -> PathBuf {
    target.with_file_name(crate::jobs::temp_name("edit", 0))
}

fn io_error(path: &Path) -> impl Fn(io::Error) -> FsError + '_ {
    move |e| FsError::from_io(&e, path)
}

/// May the file's content be changed? Asked without opening it: that alone would tell every
/// program that watches the folder "written".
///
/// `AT_EACCESS`: with the rights this process works with. Plain `access` goes by the real user –
/// for the server, `nobody` who may write the files of others, that is the wrong answer.
pub fn writable(path: &Path) -> bool {
    #[cfg(unix)]
    {
        use std::os::unix::ffi::OsStrExt;
        std::ffi::CString::new(path.as_os_str().as_bytes())
            // SAFETY: a valid, NUL-terminated path
            .is_ok_and(|p| unsafe {
                libc::faccessat(libc::AT_FDCWD, p.as_ptr(), libc::W_OK, libc::AT_EACCESS) == 0
            })
    }
    #[cfg(not(unix))]
    fs::metadata(path).is_ok_and(|m| !m.permissions().readonly())
}

/// Writes `bytes` as the content of `target` – a file or a free name, never a link.
/// `unchanged` is asked right before the old content goes.
///
/// Three kinds of files are written themselves instead of being replaced, from the complete file
/// beside them: one with several names (hard links – all of them see the new text), one whose
/// owner a new file could not have, and one that may be written but not replaced.
pub fn write(
    target: &Path,
    bytes: &[u8],
    unchanged: &dyn Fn() -> Result<(), FsError>,
) -> Result<(), FsError> {
    let failed = io_error(target);
    access::check_put(target).map_err(&failed)?;
    let old = match fs::symlink_metadata(target) {
        Ok(m) if !m.is_file() => return Err(not_a_file(target)),
        Ok(m) => Some(m),
        Err(e) if e.kind() == io::ErrorKind::NotFound => None,
        Err(e) => return Err(failed(e)),
    };
    if old.is_some() && !writable(target) {
        return Err(failed(io::ErrorKind::PermissionDenied.into()));
    }
    let tmp = temp_beside(target);
    let mut opts = OpenOptions::new();
    opts.read(true).write(true).create_new(true);
    // nobody else reads the copy of a private file before it has the file's permissions
    #[cfg(unix)]
    if old.is_some() {
        use std::os::unix::fs::OpenOptionsExt;
        opts.mode(0o600);
    }
    let mut file = match opts.open(&tmp) {
        Ok(f) => f,
        // a folder that takes no new file: only the file itself is left to write to
        Err(e) if e.kind() == io::ErrorKind::PermissionDenied && old.is_some() => {
            unchanged()?;
            access::check_put(target).map_err(&failed)?;
            return overwrite_alone(target, bytes, &|to, bytes| to.write_all(bytes));
        }
        Err(e) => return Err(failed(e)),
    };
    if old.is_some() {
        meta::make_private(&file);
    }
    let result = (|| {
        file.write_all(bytes).map_err(&failed)?;
        file.sync_all().map_err(&failed)?;
        let Some(old) = &old else {
            unchanged()?;
            still_ours(&file, &tmp).map_err(&failed)?;
            return platform::rename_noreplace(&tmp, target).map_err(|e| match e.kind() {
                io::ErrorKind::AlreadyExists => changed(target),
                _ => failed(e),
            });
        };
        let names = platform::file_identity(target).map_or(1, |i| i.links);
        // through this handle its access list can be read after it lost its name (Windows carries
        // everything over by itself, and no handle of ours shall be in its way)
        let was = match cfg!(windows) {
            true => None,
            false => open_existing(target, OpenOptions::new().read(true)).ok(),
        };
        let itself = names > 1 || !meta::carry_over(was.as_ref(), old, &file).map_err(&failed)?;
        unchanged()?;
        // Windows replaces only by a file nobody has open
        let mut file = if cfg!(windows) {
            drop(file);
            None
        } else {
            Some(file)
        };
        if !itself {
            if let Some(file) = &file {
                still_ours(file, &tmp).map_err(&failed)?;
            }
            match meta::replace(was.as_ref(), file.as_ref(), &tmp, target) {
                Ok(()) => return Ok(()),
                Err(e) if is_gone(target) => return Err(interrupted(&e, &tmp)),
                Err(e) if may_only_be_written(&e) => {}
                Err(e) => return Err(failed(e)),
            }
        }
        access::check_put(target).map_err(&failed)?;
        let mut from = match file.take() {
            Some(file) => file,
            None => File::open(&tmp).map_err(io_error(&tmp))?,
        };
        overwrite_in_place(&mut from, &tmp, target, &|from, to| io::copy(from, to))
    })();
    // after breaking off in the middle of the file itself, this is the only complete text
    if !matches!(&result, Err(e) if e.code == FsErrorCode::SaveInterrupted) {
        let _ = fs::remove_file(&tmp);
    }
    result
}

/// An access rule of the file denies deleting it – but not a folder the server has locked.
fn may_only_be_written(e: &io::Error) -> bool {
    e.kind() == io::ErrorKind::PermissionDenied && !e.get_ref().is_some_and(|e| e.is::<Excluded>())
}

fn not_a_file(path: &Path) -> FsError {
    FsError::new(FsErrorCode::NotAFile, "Not a regular file", Some(path))
}

pub fn changed(path: &Path) -> FsError {
    FsError::new(
        FsErrorCode::ChangedOnDisk,
        "The file changed since it was read",
        Some(path),
    )
}

/// Is `tmp` still the name of the file that is open here? Size and time decide, as in
/// [`super::Stamp`]: a FUSE mount gives a file a new number at any time.
fn still_ours(file: &File, tmp: &Path) -> io::Result<()> {
    let (ours, named) = (file.metadata()?, fs::symlink_metadata(tmp)?);
    let same = named.is_file()
        && named.len() == ours.len()
        && named.modified().ok() == ours.modified().ok();
    match same {
        true => Ok(()),
        false => Err(io::Error::other(
            "Another program replaced the temporary file",
        )),
    }
}

/// Replacing can fail half way (Windows): the old file is gone, the new one not in its place.
fn is_gone(target: &Path) -> bool {
    matches!(fs::symlink_metadata(target), Err(e) if e.kind() == io::ErrorKind::NotFound)
}

/// `tmp` holds the only complete text and stays.
fn interrupted(e: &io::Error, tmp: &Path) -> FsError {
    FsError::new(FsErrorCode::SaveInterrupted, e.to_string(), Some(tmp))
}

/// Opens an existing file as it is – never through a link that took its name.
fn open_existing(path: &Path, opts: &mut OpenOptions) -> io::Result<File> {
    #[cfg(unix)]
    {
        use std::os::unix::fs::OpenOptionsExt;
        opts.custom_flags(libc::O_NOFOLLOW | libc::O_NONBLOCK);
    }
    opts.open(path)
}

/// Copies the complete text from the open file `from` (its name: `tmp`) over `target`, which
/// stays the same file. If that breaks off, `target` is incomplete and the error names `tmp`.
pub fn overwrite_in_place(
    from: &mut File,
    tmp: &Path,
    target: &Path,
    copy: &dyn Fn(&mut File, &mut File) -> io::Result<u64>,
) -> Result<(), FsError> {
    let mut to = open_existing(target, OpenOptions::new().write(true)).map_err(io_error(target))?;
    from.seek(SeekFrom::Start(0))
        .and_then(|_| to.set_len(0))
        .and_then(|()| copy(from, &mut to))
        .and_then(|_| to.sync_all())
        .map_err(|e| interrupted(&e, tmp))
}

/// Writes `bytes` over `target` where no other file can lie beside it. If that breaks off, the
/// old content goes back; if that fails too, the error says that the file is incomplete.
pub fn overwrite_alone(
    target: &Path,
    bytes: &[u8],
    write: &dyn Fn(&mut File, &[u8]) -> io::Result<()>,
) -> Result<(), FsError> {
    let failed = io_error(target);
    let mut opts = OpenOptions::new();
    let mut file = open_existing(target, opts.read(true).write(true)).map_err(&failed)?;
    let was = file.metadata().map_err(&failed)?;
    if was.len() > super::MAX_SAVE_BYTES as u64 {
        return Err(super::too_large(target)); // more than is kept in memory
    }
    let mut old = Vec::with_capacity(was.len() as usize);
    file.read_to_end(&mut old).map_err(&failed)?;
    // cut off last: until then the file keeps the room it has, also on a full disk
    let put = |file: &mut File, bytes: &[u8]| {
        file.seek(SeekFrom::Start(0))?;
        write(file, bytes)?;
        file.set_len(bytes.len() as u64)?;
        file.sync_all()
    };
    let Err(e) = put(&mut file, bytes) else {
        return Ok(());
    };
    put(&mut file, &old).map_err(|_| {
        FsError::new(
            FsErrorCode::SaveIncomplete,
            "Saving broke off and the file is incomplete",
            Some(target),
        )
    })?;
    if let Ok(modified) = was.modified() {
        let _ = file.set_modified(modified); // it is the file that was read
    }
    Err(failed(e))
}
