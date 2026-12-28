//! What a file carries besides its bytes (from editlicious, design 033 there; same author):
//! saving writes a new file next to the old one and puts it in its place, so everything that
//! hangs on the old file has to be handed to the new one – owner and group, extended attributes
//! (Finder tags, POSIX ACL, SELinux label), the macOS "hidden" flag and ACL, the creation date.
//! On Windows `ReplaceFileW` does that itself.

use std::fs::{File, Metadata};
use std::io;
use std::path::Path;

/// Nobody reads the copy of a private file: takes away the access list a new file inherits from
/// its folder. (It gets the one of the old file, if that has any.)
pub fn make_private(new: &File) {
    #[cfg(target_os = "linux")]
    let _ = xattr::remove(new, std::ffi::OsStr::new("system.posix_acl_access"));
    #[cfg(target_os = "macos")]
    macos::remove_acl(new);
    #[cfg(not(any(target_os = "macos", target_os = "linux")))]
    let _ = new;
}

/// Hands what the old file (`was`, open if it could be opened) carries to `new`, the complete
/// new file, not yet in place. `Ok(false)`: owner, group or permissions cannot be kept on a new
/// file – the caller writes in place instead. What cannot be copied otherwise (an attribute the
/// system manages, a file system without attributes) is left out; it never fails a save.
pub fn carry_over(was: Option<&File>, old: &Metadata, new: &File) -> io::Result<bool> {
    #[cfg(unix)]
    {
        use std::os::unix::fs::{MetadataExt, fchown};
        let now = new.metadata()?;
        if (now.uid(), now.gid()) != (old.uid(), old.gid())
            && fchown(new, Some(old.uid()), Some(old.gid())).is_err()
        {
            return Ok(false);
        }
        // after chown: it may clear set-user-ID bits. Some mounts (CIFS, FAT) show the same
        // permissions for all files and refuse to set any.
        if new.metadata()?.mode() != old.mode() && new.set_permissions(old.permissions()).is_err() {
            return Ok(false);
        }
    }
    #[cfg(any(target_os = "macos", target_os = "linux"))]
    if let Some(was) = was {
        xattr::copy_all(was, new);
    }
    #[cfg(target_os = "macos")]
    macos::carry_over(old, new);
    #[cfg(not(any(target_os = "macos", target_os = "linux")))]
    let _ = (was, old, new);
    Ok(true)
}

/// Puts `tmp` (open as `new`) in the place of `target` (which exists, open as `was`). Unix:
/// `rename`; on macOS the ACL of the old file follows afterwards (an ACL on the temp file could
/// forbid the rename itself). Windows: `ReplaceFileW` – the file keeps its ACL, attributes
/// ("hidden"), alternate data streams and creation date – and `rename` where that is not
/// possible (some network drives).
pub fn replace(
    was: Option<&File>,
    new: Option<&File>,
    tmp: &Path,
    target: &Path,
) -> io::Result<()> {
    crate::access::check_put(target)?;
    #[cfg(windows)]
    if windows::replace_file(tmp, target).is_ok() {
        return Ok(());
    }
    crate::access::replace(tmp, target)?;
    #[cfg(target_os = "macos")]
    if let (Some(was), Some(new)) = (was, new) {
        macos::copy_acl(was, new);
    }
    #[cfg(not(target_os = "macos"))]
    let _ = (was, new);
    Ok(())
}

/// Extended attributes of an open file.
#[cfg(any(target_os = "macos", target_os = "linux"))]
pub mod xattr {
    use std::ffi::{CString, OsStr, OsString};
    use std::fs::File;
    use std::io;
    use std::os::fd::AsRawFd;
    use std::os::unix::ffi::{OsStrExt, OsStringExt};

    /// Larger attributes are copied piece by piece (macOS resource forks can be huge).
    #[cfg(target_os = "macos")]
    const PIECE: usize = 1 << 20;
    #[cfg(target_os = "macos")]
    const RESOURCE_FORK: &str = "com.apple.ResourceFork";

    fn c_name(name: &OsStr) -> io::Result<CString> {
        CString::new(name.as_bytes()).map_err(io::Error::other)
    }

    fn check(n: libc::ssize_t) -> io::Result<usize> {
        if n < 0 {
            Err(io::Error::last_os_error())
        } else {
            Ok(n as usize)
        }
    }

    unsafe fn raw_list(file: &File, buf: *mut libc::c_char, len: usize) -> libc::ssize_t {
        #[cfg(target_os = "macos")]
        // SAFETY: an open file; the caller passes a buffer of `len` bytes (or null and 0)
        unsafe {
            libc::flistxattr(file.as_raw_fd(), buf, len, 0)
        }
        #[cfg(target_os = "linux")]
        // SAFETY: as above
        unsafe {
            libc::flistxattr(file.as_raw_fd(), buf, len)
        }
    }

    /// `at`: offset in the value – only the macOS resource fork has one, else 0.
    unsafe fn raw_get(
        file: &File,
        name: &CString,
        buf: *mut libc::c_void,
        len: usize,
        at: u32,
    ) -> libc::ssize_t {
        #[cfg(target_os = "macos")]
        // SAFETY: valid strings and a buffer of `len` bytes (or null and 0)
        unsafe {
            libc::fgetxattr(file.as_raw_fd(), name.as_ptr(), buf, len, at, 0)
        }
        #[cfg(target_os = "linux")]
        // SAFETY: as above
        unsafe {
            let _ = at;
            libc::fgetxattr(file.as_raw_fd(), name.as_ptr(), buf, len)
        }
    }

    unsafe fn raw_set(file: &File, name: &CString, value: &[u8], at: u32) -> libc::c_int {
        let ptr = value.as_ptr().cast::<libc::c_void>();
        #[cfg(target_os = "macos")]
        // SAFETY: valid strings and `value.len()` readable bytes
        unsafe {
            libc::fsetxattr(file.as_raw_fd(), name.as_ptr(), ptr, value.len(), at, 0)
        }
        #[cfg(target_os = "linux")]
        // SAFETY: as above
        unsafe {
            let _ = at;
            libc::fsetxattr(file.as_raw_fd(), name.as_ptr(), ptr, value.len(), 0)
        }
    }

    /// The names of the attributes of `file`.
    pub fn list(file: &File) -> io::Result<Vec<OsString>> {
        loop {
            // SAFETY: null buffer of length 0 asks for the size
            let len = check(unsafe { raw_list(file, std::ptr::null_mut(), 0) })?;
            if len == 0 {
                return Ok(Vec::new());
            }
            let mut buf = vec![0u8; len];
            // SAFETY: `buf` has `len` writable bytes
            match check(unsafe { raw_list(file, buf.as_mut_ptr().cast(), len) }) {
                Ok(n) => {
                    buf.truncate(n);
                    return Ok(buf
                        .split(|&b| b == 0)
                        .filter(|n| !n.is_empty())
                        .map(|n| OsString::from_vec(n.to_vec()))
                        .collect());
                }
                // an attribute was added meanwhile: ask again
                Err(e) if e.raw_os_error() == Some(libc::ERANGE) => {}
                Err(e) => return Err(e),
            }
        }
    }

    fn size(file: &File, name: &CString) -> io::Result<usize> {
        // SAFETY: null buffer of length 0 asks for the size
        check(unsafe { raw_get(file, name, std::ptr::null_mut(), 0, 0) })
    }

    /// The value of the attribute `name`.
    pub fn get(file: &File, name: &OsStr) -> io::Result<Vec<u8>> {
        let name = c_name(name)?;
        loop {
            let len = size(file, &name)?;
            let mut buf = vec![0u8; len];
            // SAFETY: `buf` has `len` writable bytes
            match check(unsafe { raw_get(file, &name, buf.as_mut_ptr().cast(), len, 0) }) {
                Ok(n) => {
                    buf.truncate(n);
                    return Ok(buf);
                }
                Err(e) if e.raw_os_error() == Some(libc::ERANGE) => {}
                Err(e) => return Err(e),
            }
        }
    }

    /// Sets the attribute `name` to `value`.
    pub fn set(file: &File, name: &OsStr, value: &[u8]) -> io::Result<()> {
        let name = c_name(name)?;
        // SAFETY: valid strings and a readable slice
        if unsafe { raw_set(file, &name, value, 0) } != 0 {
            return Err(io::Error::last_os_error());
        }
        Ok(())
    }

    /// Removes the attribute `name`.
    #[cfg(target_os = "linux")]
    pub fn remove(file: &File, name: &OsStr) -> io::Result<()> {
        let name = c_name(name)?;
        // SAFETY: an open file and a valid string
        if unsafe { libc::fremovexattr(file.as_raw_fd(), name.as_ptr()) } != 0 {
            return Err(io::Error::last_os_error());
        }
        Ok(())
    }

    /// The macOS resource fork is the one attribute read and written at an offset: copied in
    /// pieces, so a fork of hundreds of megabytes is never in memory at once.
    #[cfg(target_os = "macos")]
    fn copy_in_pieces(from: &File, to: &File, name: &CString, len: usize) -> io::Result<()> {
        let mut buf = vec![0u8; PIECE.min(len)];
        let mut at = 0usize;
        while at < len {
            let want = buf.len().min(len - at);
            // SAFETY: `buf` has at least `want` writable bytes
            let n =
                check(unsafe { raw_get(from, name, buf.as_mut_ptr().cast(), want, at as u32) })?;
            if n == 0 {
                break;
            }
            // SAFETY: the first `n` bytes of `buf` were just written
            if unsafe { raw_set(to, name, &buf[..n], at as u32) } != 0 {
                return Err(io::Error::last_os_error());
            }
            at += n;
        }
        Ok(())
    }

    fn copy_one(from: &File, to: &File, name: &OsStr) -> io::Result<()> {
        #[cfg(target_os = "macos")]
        if name == RESOURCE_FORK {
            let n = c_name(name)?;
            let len = size(from, &n)?;
            if len > PIECE {
                return copy_in_pieces(from, to, &n, len);
            }
        }
        set(to, name, &get(from, name)?)
    }

    /// Copies every attribute of `from` to `to`. One that cannot be read or set (managed by
    /// the system like `com.apple.provenance`, `security.*` without the right) is skipped, and
    /// so is everything on a file system without attributes.
    pub fn copy_all(from: &File, to: &File) {
        for name in list(from).unwrap_or_default() {
            let _ = copy_one(from, to, &name);
        }
    }
}

#[cfg(target_os = "macos")]
mod macos {
    use std::fs::{File, FileTimes, Metadata};
    use std::os::fd::AsRawFd;
    use std::os::macos::fs::{FileTimesExt, MetadataExt};

    /// Flags a new file may take over: "hidden" (Finder) and "no dump". Never the immutable
    /// and append-only ones – the new file still has to be renamed.
    const CARRIED_FLAGS: u32 = libc::UF_HIDDEN | libc::UF_NODUMP;

    unsafe extern "C" {
        fn acl_init(count: libc::c_int) -> *mut libc::c_void;
        fn acl_set_fd(fd: libc::c_int, acl: *mut libc::c_void) -> libc::c_int;
        fn acl_free(acl: *mut libc::c_void) -> libc::c_int;
    }

    /// Flags and creation date; each on its own, none fails the save.
    pub fn carry_over(old: &Metadata, new: &File) {
        let flags = old.st_flags() & CARRIED_FLAGS;
        if flags != 0 {
            // SAFETY: an open file
            unsafe {
                libc::fchflags(new.as_raw_fd(), flags);
            }
        }
        if let Ok(created) = old.created() {
            let _ = new.set_times(FileTimes::new().set_created(created));
        }
    }

    /// An empty access list instead of the inherited one.
    pub fn remove_acl(file: &File) {
        // SAFETY: an open file and a list made here, freed once
        unsafe {
            let empty = acl_init(1);
            if !empty.is_null() {
                acl_set_fd(file.as_raw_fd(), empty);
                acl_free(empty);
            }
        }
    }

    /// Copies the ACL of `old` (maybe without a name by now) to `new`.
    pub fn copy_acl(old: &File, new: &File) {
        // SAFETY: two open descriptors; no state object is needed for copying the ACL
        unsafe {
            libc::fcopyfile(
                old.as_raw_fd(),
                new.as_raw_fd(),
                std::ptr::null_mut(),
                libc::COPYFILE_ACL,
            );
        }
    }
}

#[cfg(windows)]
mod windows {
    use std::io;
    use std::os::windows::ffi::OsStrExt;
    use std::path::Path;
    use windows_sys::Win32::Storage::FileSystem::{
        REPLACEFILE_IGNORE_ACL_ERRORS, REPLACEFILE_IGNORE_MERGE_ERRORS, ReplaceFileW,
    };

    fn wide(path: &Path) -> Vec<u16> {
        path.as_os_str().encode_wide().chain(Some(0)).collect()
    }

    /// `ReplaceFileW`: `target` keeps its identity (ACL, attributes, streams, creation date)
    /// and gets the content of `tmp`, which is gone afterwards.
    pub fn replace_file(tmp: &Path, target: &Path) -> io::Result<()> {
        let (to, from) = (wide(target), wide(tmp));
        // SAFETY: two NUL-terminated wide strings; no backup file, the reserved arguments null
        let ok = unsafe {
            ReplaceFileW(
                to.as_ptr(),
                from.as_ptr(),
                std::ptr::null(),
                REPLACEFILE_IGNORE_MERGE_ERRORS | REPLACEFILE_IGNORE_ACL_ERRORS,
                std::ptr::null(),
                std::ptr::null(),
            )
        };
        if ok == 0 {
            return Err(io::Error::last_os_error());
        }
        Ok(())
    }
}
