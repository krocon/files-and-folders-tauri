//! Platform functions with one signature per OS (CLAUDE.md §4).
//! Submodules: [`volumes`] (drives, mount points), [`desktop`] (file manager, terminal),
//! [`attributes`] (permissions, attributes and times without following links, design 024).

pub mod attributes;
#[cfg(feature = "desktop")]
pub mod clipboard;
pub mod clock;
#[cfg(feature = "desktop")]
pub mod color_sampler;
pub mod desktop;
pub mod disk_usage;
#[cfg(feature = "desktop")]
pub mod drag_board;
pub mod io_hints;
pub mod origin_mark;
#[cfg(feature = "desktop")]
pub mod os_drag;
pub mod process;
pub mod terminal_run;
pub mod volumes;

use std::fs::{self, Metadata};
use std::io;
use std::path::Path;

/// Renames `from` to `to` but never replaces an existing `to` (atomic where the
/// OS offers it: Linux `renameat2(RENAME_NOREPLACE)`, macOS `renamex_np(RENAME_EXCL)`,
/// Windows `MoveFileExW` without `MOVEFILE_REPLACE_EXISTING` – also for folders, 007 #6).
/// Elsewhere – or on file systems without that flag – a regular file is hard-linked
/// (fails atomically if `to` exists) and its old name removed; folders and links
/// fall back to check + rename. Errors with `AlreadyExists` if `to` exists.
pub fn rename_noreplace(from: &Path, to: &Path) -> io::Result<()> {
    // the last step of everything that writes: never under a locked name (design 089 E4)
    crate::access::check_name(to)?;
    match native_noreplace(from, to) {
        Some(Ok(())) => return Ok(()),
        Some(Err(e)) if !unsupported(&e) => return Err(e),
        _ => {}
    }
    let meta = fs::symlink_metadata(from)?;
    if meta.is_file() {
        match fs::hard_link(from, to) {
            Ok(()) => {
                if let Err(e) = fs::remove_file(from) {
                    let _ = fs::remove_file(to); // keep exactly one name
                    return Err(e);
                }
                return Ok(());
            }
            Err(e) if e.kind() == io::ErrorKind::AlreadyExists => return Err(e),
            Err(e) if e.kind() == io::ErrorKind::CrossesDevices => return Err(e),
            Err(_) => {} // no hard links here (FAT, exFAT, some network shares)
        }
    }
    if fs::symlink_metadata(to).is_ok() {
        return Err(io::Error::new(
            io::ErrorKind::AlreadyExists,
            "The target exists",
        ));
    }
    fs::rename(from, to)
}

/// The flag is not supported by this file system or kernel.
#[allow(dead_code)]
fn unsupported(e: &io::Error) -> bool {
    #[cfg(unix)]
    {
        matches!(
            e.raw_os_error(),
            Some(libc::EINVAL) | Some(libc::ENOSYS) | Some(libc::ENOTSUP)
        )
    }
    #[cfg(windows)]
    {
        // path too long for the plain Win32 call (std adds `\\?\`), or a file system
        // that does not do it: the fallback below (it reports the real error)
        const ERROR_INVALID_FUNCTION: i32 = 1;
        const ERROR_PATH_NOT_FOUND: i32 = 3;
        const ERROR_NOT_SUPPORTED: i32 = 50;
        const ERROR_FILENAME_EXCED_RANGE: i32 = 206;
        matches!(
            e.raw_os_error(),
            Some(
                ERROR_INVALID_FUNCTION
                    | ERROR_PATH_NOT_FOUND
                    | ERROR_NOT_SUPPORTED
                    | ERROR_FILENAME_EXCED_RANGE
            )
        )
    }
    #[cfg(not(any(unix, windows)))]
    {
        let _ = e;
        true
    }
}

#[cfg(any(target_os = "linux", target_os = "android"))]
fn native_noreplace(from: &Path, to: &Path) -> Option<io::Result<()>> {
    use std::ffi::CString;
    use std::os::unix::ffi::OsStrExt;
    let (Ok(f), Ok(t)) = (
        CString::new(from.as_os_str().as_bytes()),
        CString::new(to.as_os_str().as_bytes()),
    ) else {
        return Some(Err(io::Error::from(io::ErrorKind::InvalidInput)));
    };
    // SAFETY: two valid NUL-terminated paths, AT_FDCWD for both
    let r = unsafe {
        libc::renameat2(
            libc::AT_FDCWD,
            f.as_ptr(),
            libc::AT_FDCWD,
            t.as_ptr(),
            libc::RENAME_NOREPLACE as _,
        )
    };
    Some(if r == 0 {
        Ok(())
    } else {
        Err(io::Error::last_os_error())
    })
}

#[cfg(target_os = "macos")]
fn native_noreplace(from: &Path, to: &Path) -> Option<io::Result<()>> {
    use std::ffi::CString;
    use std::os::unix::ffi::OsStrExt;
    let (Ok(f), Ok(t)) = (
        CString::new(from.as_os_str().as_bytes()),
        CString::new(to.as_os_str().as_bytes()),
    ) else {
        return Some(Err(io::Error::from(io::ErrorKind::InvalidInput)));
    };
    // SAFETY: two valid NUL-terminated paths
    let r = unsafe { libc::renamex_np(f.as_ptr(), t.as_ptr(), libc::RENAME_EXCL) };
    Some(if r == 0 {
        Ok(())
    } else {
        Err(io::Error::last_os_error())
    })
}

/// `MoveFileExW` without `MOVEFILE_REPLACE_EXISTING` (and without `COPY_ALLOWED`: no
/// copy across volumes) fails atomically with `ERROR_ALREADY_EXISTS` – files, folders and
/// links alike. A change of case only is no replacement for NTFS (`fileops` handles it).
#[cfg(windows)]
fn native_noreplace(from: &Path, to: &Path) -> Option<io::Result<()>> {
    use std::os::windows::ffi::OsStrExt;
    use windows_sys::Win32::Storage::FileSystem::MoveFileExW;
    let wide = |p: &Path| -> Vec<u16> { p.as_os_str().encode_wide().chain(Some(0)).collect() };
    let (f, t) = (wide(from), wide(to));
    if f[..f.len() - 1].contains(&0) || t[..t.len() - 1].contains(&0) {
        return Some(Err(io::Error::from(io::ErrorKind::InvalidInput)));
    }
    // SAFETY: two valid NUL-terminated wide strings that live for the call
    let ok = unsafe { MoveFileExW(f.as_ptr(), t.as_ptr(), 0) };
    Some(if ok != 0 {
        Ok(())
    } else {
        Err(io::Error::last_os_error())
    })
}

#[cfg(not(any(
    target_os = "linux",
    target_os = "android",
    target_os = "macos",
    windows
)))]
fn native_noreplace(_from: &Path, _to: &Path) -> Option<io::Result<()>> {
    None
}

/// Does the drive of `path` have a trash? Windows: only fixed drives – network shares,
/// removable and optical drives and RAM disks have no Recycle Bin, and `IFileOperation`
/// would ask in a dialog of its own (`FOF_WANTNUKEWARNING`) or delete for good (006
/// review #5). Elsewhere the trash crate finds out itself (it fails, nothing is lost).
pub fn has_trash(path: &Path) -> bool {
    #[cfg(windows)]
    {
        use std::os::windows::ffi::OsStrExt;
        use std::path::{Component, Prefix};
        #[link(name = "kernel32")]
        unsafe extern "system" {
            fn GetDriveTypeW(root: *const u16) -> u32;
        }
        let Some(Component::Prefix(prefix)) = path.components().next() else {
            return false;
        };
        let letter = match prefix.kind() {
            Prefix::Disk(l) | Prefix::VerbatimDisk(l) => l,
            _ => return false, // UNC: a network share
        };
        let root: Vec<u16> = std::ffi::OsStr::new(&format!("{}:\\", letter as char))
            .encode_wide()
            .chain(Some(0))
            .collect();
        // SAFETY: a NUL-terminated wide string; GetDriveTypeW does no I/O on the volume
        drive_type_has_trash(unsafe { GetDriveTypeW(root.as_ptr()) })
    }
    #[cfg(not(windows))]
    {
        let _ = path;
        true
    }
}

/// Windows `GetDriveTypeW` result → has a Recycle Bin (only `DRIVE_FIXED`, 3).
pub fn drive_type_has_trash(kind: u32) -> bool {
    const DRIVE_FIXED: u32 = 3;
    kind == DRIVE_FIXED
}

/// Creates a symbolic link `link` → `target` (design 031 E9). Never replaces an
/// existing `link`: `symlink(2)` and `CreateSymbolicLinkW` fail atomically with
/// `AlreadyExists`. Windows needs to know whether the link stands for a folder
/// (`dir`); std asks for unprivileged creation (developer mode) and falls back.
pub fn make_symlink(target: &Path, link: &Path, dir: bool) -> io::Result<()> {
    #[cfg(unix)]
    {
        let _ = dir;
        std::os::unix::fs::symlink(target, link)
    }
    #[cfg(windows)]
    {
        if dir {
            std::os::windows::fs::symlink_dir(target, link)
        } else {
            std::os::windows::fs::symlink_file(target, link)
        }
    }
}

/// The system refuses links here (design 031 E9): Windows without the privilege
/// or developer mode (`ERROR_PRIVILEGE_NOT_HELD`), a Unix file system without
/// symbolic links (`EPERM` from `symlink`, e.g. FAT/exFAT).
pub fn links_not_permitted(e: &io::Error) -> bool {
    #[cfg(unix)]
    {
        e.raw_os_error() == Some(libc::EPERM)
    }
    #[cfg(windows)]
    {
        const ERROR_PRIVILEGE_NOT_HELD: i32 = 1314;
        e.raw_os_error() == Some(ERROR_PRIVILEGE_NOT_HELD)
    }
}

/// Deletes `rel` below `root` – a file, or (`dir`) an empty folder after the
/// `junk` files directly inside it (name and expected size: a junk file that is
/// no regular file of exactly that size any more is not removed and the call
/// fails, review 077 #4) – without following a link in any path part
/// below `root` (review 008 #3). `rel` = "" means `root` itself, which then
/// must not be a link; `root` itself may be reached through a link otherwise
/// (the panel's path). Unix: every folder is opened with
/// `O_NOFOLLOW | O_DIRECTORY` relative to the previous one and the entry is
/// removed with `unlinkat` – a folder swapped for a link after the check makes
/// this fail instead of deleting elsewhere. Elsewhere: by path (the check right
/// before stays the only guard).
pub fn remove_below(
    root: &Path,
    rel: &Path,
    dir: bool,
    junk: &[(std::ffi::OsString, u64)],
) -> io::Result<()> {
    use std::path::Component;
    let mut parts = Vec::new();
    for c in rel.components() {
        match c {
            Component::Normal(n) => parts.push(n),
            _ => return Err(io::Error::from(io::ErrorKind::InvalidInput)),
        }
    }
    let (base, parts) = match parts.split_last() {
        Some(_) => (root, parts),
        None => match (root.parent(), root.file_name()) {
            (Some(p), Some(n)) => (p, vec![n]),
            _ => return Err(io::Error::from(io::ErrorKind::InvalidInput)),
        },
    };
    remove_at(base, &parts, dir, junk)
}

#[cfg(unix)]
fn remove_at(
    base: &Path,
    parts: &[&std::ffi::OsStr],
    dir: bool,
    junk: &[(std::ffi::OsString, u64)],
) -> io::Result<()> {
    use std::ffi::{CString, OsStr};
    use std::os::fd::{AsRawFd, FromRawFd, OwnedFd, RawFd};
    use std::os::unix::ffi::OsStrExt;
    let c = |s: &OsStr| {
        CString::new(s.as_bytes()).map_err(|_| io::Error::from(io::ErrorKind::InvalidInput))
    };
    let open = |at: RawFd, name: &CString, follow: bool| -> io::Result<OwnedFd> {
        let mut flags = libc::O_RDONLY | libc::O_DIRECTORY | libc::O_CLOEXEC;
        if !follow {
            flags |= libc::O_NOFOLLOW;
        }
        // SAFETY: a valid NUL-terminated name; the fd is checked and owned
        let fd = unsafe { libc::openat(at, name.as_ptr(), flags) };
        if fd < 0 {
            Err(io::Error::last_os_error())
        } else {
            // SAFETY: a fresh descriptor nobody else owns
            Ok(unsafe { OwnedFd::from_raw_fd(fd) })
        }
    };
    let unlink = |at: RawFd, name: &CString, flags: libc::c_int| -> io::Result<()> {
        // SAFETY: a valid descriptor and NUL-terminated name
        if unsafe { libc::unlinkat(at, name.as_ptr(), flags) } == 0 {
            Ok(())
        } else {
            Err(io::Error::last_os_error())
        }
    };
    let (last, folders) = parts
        .split_last()
        .ok_or_else(|| io::Error::from(io::ErrorKind::InvalidInput))?;
    let mut cur = open(libc::AT_FDCWD, &c(base.as_os_str())?, true)?;
    for f in folders {
        cur = open(cur.as_raw_fd(), &c(f)?, false)?;
    }
    let name = c(last)?;
    if !dir {
        return unlink(cur.as_raw_fd(), &name, 0);
    }
    let inner = open(cur.as_raw_fd(), &name, false)?;
    for (j, size) in junk {
        let j = c(j)?;
        // still the regular file of the plan? A film that took the name of the
        // "sample" meanwhile is not deleted (a link is no regular file here)
        // SAFETY: a valid descriptor and name; `st` is written by the call
        let mut st: libc::stat = unsafe { std::mem::zeroed() };
        if unsafe {
            libc::fstatat(
                inner.as_raw_fd(),
                j.as_ptr(),
                &mut st,
                libc::AT_SYMLINK_NOFOLLOW,
            )
        } != 0
        {
            return Err(io::Error::last_os_error());
        }
        if (st.st_mode & libc::S_IFMT) != libc::S_IFREG || st.st_size as u64 != *size {
            return Err(io::Error::other("An extra changed after it was checked"));
        }
        // flags 0: never a folder
        unlink(inner.as_raw_fd(), &j, 0)?;
    }
    drop(inner);
    unlink(cur.as_raw_fd(), &name, libc::AT_REMOVEDIR)
}

#[cfg(not(unix))]
fn remove_at(
    base: &Path,
    parts: &[&std::ffi::OsStr],
    dir: bool,
    junk: &[(std::ffi::OsString, u64)],
) -> io::Result<()> {
    let mut path = base.to_path_buf();
    path.extend(parts);
    if !dir {
        return fs::remove_file(&path);
    }
    for (j, size) in junk {
        let file = path.join(j);
        let meta = fs::symlink_metadata(&file)?;
        if !meta.is_file() || meta.len() != *size {
            return Err(io::Error::other("An extra changed after it was checked"));
        }
        fs::remove_file(file)?;
    }
    fs::remove_dir(&path)
}

/// Opens a regular file for reading without ever blocking on it: Unix opens with
/// `O_NONBLOCK` (a FIFO or device swapped in after the listing does not hang),
/// then checks the opened handle (`fstat`) – anything but a regular file is
/// refused. Elsewhere: a plain open plus the same check.
pub fn open_regular_file(path: &Path) -> io::Result<fs::File> {
    open_regular(path, false)
}

/// [`open_regular_file`] that also refuses a link as the last component (Unix
/// `O_NOFOLLOW`): packing must not follow a link swapped in after the planning
/// (review 016 #5). Windows: a plain open (links were reported at planning).
pub fn open_regular_file_no_follow(path: &Path) -> io::Result<fs::File> {
    open_regular(path, true)
}

fn open_regular(path: &Path, no_follow: bool) -> io::Result<fs::File> {
    let mut options = fs::OpenOptions::new();
    options.read(true);
    #[cfg(unix)]
    {
        use std::os::unix::fs::OpenOptionsExt;
        let mut flags = libc::O_NONBLOCK | libc::O_NOCTTY;
        if no_follow {
            flags |= libc::O_NOFOLLOW;
        }
        options.custom_flags(flags);
    }
    #[cfg(not(unix))]
    let _ = no_follow;
    let file = options.open(path)?;
    if !file.metadata()?.is_file() {
        return Err(io::Error::new(
            io::ErrorKind::InvalidInput,
            "not a regular file",
        ));
    }
    Ok(file)
}

/// Identity of a file system entry (device + inode) – to notice that a path
/// now names another entry than at planning time (e.g. a folder replaced by a
/// link). `None` where std offers no stable id (Windows).
pub fn file_id(meta: &Metadata) -> Option<(u64, u64)> {
    #[cfg(unix)]
    {
        use std::os::unix::fs::MetadataExt;
        Some((meta.dev(), meta.ino()))
    }
    #[cfg(not(unix))]
    {
        let _ = meta;
        None
    }
}

/// Identity of the entry at `path` (links not followed): Unix device + inode;
/// Windows volume serial number + file index from `GetFileInformationByHandle`
/// (external review 031 #10 – std's `Metadata` has no stable id there). `None`
/// if it cannot be read.
pub fn entry_id(path: &Path) -> Option<(u64, u64)> {
    file_identity(path).map(|i| i.id)
}

/// Identity and hard-link count of an entry (links not followed).
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct FileIdentity {
    /// Unix device + inode; Windows volume serial number + file index.
    pub id: (u64, u64),
    /// Names of the file (hard links); 1 for an ordinary file.
    pub links: u32,
}

/// [`FileIdentity`] of the entry at `path` (design 042 E4: hard links are the same
/// file – also on Windows, where std's `Metadata` has neither id nor link count).
pub fn file_identity(path: &Path) -> Option<FileIdentity> {
    #[cfg(unix)]
    {
        use std::os::unix::fs::MetadataExt;
        let meta = fs::symlink_metadata(path).ok()?;
        Some(FileIdentity {
            id: (meta.dev(), meta.ino()),
            links: u32::try_from(meta.nlink()).unwrap_or(u32::MAX),
        })
    }
    #[cfg(windows)]
    {
        use std::os::windows::fs::OpenOptionsExt;
        use std::os::windows::io::AsRawHandle;
        use windows_sys::Win32::Storage::FileSystem::{
            BY_HANDLE_FILE_INFORMATION, GetFileInformationByHandle,
        };
        const FILE_READ_ATTRIBUTES: u32 = 0x80;
        const FILE_FLAG_BACKUP_SEMANTICS: u32 = 0x0200_0000;
        const FILE_FLAG_OPEN_REPARSE_POINT: u32 = 0x0020_0000;
        // std adds `\\?\` for long paths; folders need backup semantics; a link is opened itself
        let file = fs::OpenOptions::new()
            .access_mode(FILE_READ_ATTRIBUTES)
            .custom_flags(FILE_FLAG_BACKUP_SEMANTICS | FILE_FLAG_OPEN_REPARSE_POINT)
            .open(path)
            .ok()?;
        let mut info = BY_HANDLE_FILE_INFORMATION::default();
        // SAFETY: the handle is open for the call; info is a valid out-pointer
        let ok = unsafe { GetFileInformationByHandle(file.as_raw_handle() as _, &mut info) };
        let index = (u64::from(info.nFileIndexHigh) << 32) | u64::from(info.nFileIndexLow);
        // some SMB servers answer 0 for every file: no identity (review 042 #10)
        (ok != 0 && index != 0).then(|| FileIdentity {
            id: (u64::from(info.dwVolumeSerialNumber), index),
            links: info.nNumberOfLinks.max(1),
        })
    }
    #[cfg(not(any(unix, windows)))]
    {
        let _ = path;
        None
    }
}

/// Identity plus what a copy on another mount of the same share would share with it
/// (review 042 #1): file number, size, modification and change time.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct FileStamp {
    pub id: (u64, u64),
    pub size: u64,
    pub modified_ns: Option<i128>,
    /// Unix ctime (metadata change); `None` on Windows.
    pub changed_ns: Option<i128>,
}

fn nanos_of(t: io::Result<std::time::SystemTime>) -> Option<i128> {
    let t = t.ok()?;
    Some(match t.duration_since(std::time::UNIX_EPOCH) {
        Ok(d) => d.as_nanos() as i128,
        Err(e) => -(e.duration().as_nanos() as i128),
    })
}

/// [`FileStamp`] of the entry at `path` (links not followed); `None` without an identity.
pub fn file_stamp(path: &Path) -> Option<FileStamp> {
    let meta = fs::symlink_metadata(path).ok()?;
    let id = file_identity(path)?.id;
    #[cfg(unix)]
    let changed_ns = {
        use std::os::unix::fs::MetadataExt;
        Some(i128::from(meta.ctime()) * 1_000_000_000 + i128::from(meta.ctime_nsec()))
    };
    #[cfg(not(unix))]
    let changed_ns = None;
    Some(FileStamp {
        id,
        size: meta.len(),
        modified_ns: nanos_of(meta.modified()),
        changed_ns,
    })
}

/// The two stamps may name the same file: the same identity – or (another mount of the
/// same share, a FUSE mirror) the same file number, size and times on another device.
/// Errs on the side of "same": used to refuse deleting one against the other.
pub fn possibly_same_file(a: &FileStamp, b: &FileStamp) -> bool {
    a.id == b.id
        || (a.id.1 == b.id.1
            && a.id.1 != 0
            && a.size == b.size
            && a.modified_ns.is_some()
            && a.modified_ns == b.modified_ns)
}

/// What tells an entry apart from a new one under the same name later (undo,
/// design 007 review R1). Unix: device + inode + birth time (inode numbers are
/// reused at once after a delete; without a birth time – file system or kernel
/// without `statx` btime – device + inode alone). Elsewhere (Windows – std
/// offers no stable file index): size + modification time as a fallback.
/// None of these change on a rename.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct EntryStamp(u64, u64, u128);

fn nanos(t: io::Result<std::time::SystemTime>) -> u128 {
    t.ok()
        .and_then(|t| t.duration_since(std::time::UNIX_EPOCH).ok())
        .map_or(0, |d| d.as_nanos())
}

pub fn entry_stamp(meta: &Metadata) -> EntryStamp {
    #[cfg(unix)]
    {
        use std::os::unix::fs::MetadataExt;
        EntryStamp(meta.dev(), meta.ino(), nanos(meta.created()))
    }
    #[cfg(not(unix))]
    {
        EntryStamp(meta.len(), 0, nanos(meta.modified()))
    }
}

/// Number of hard links of an entry (`None` where std does not tell – Windows).
/// Two names of one inode look like "the same entry" to a case check.
pub fn link_count(meta: &Metadata) -> Option<u64> {
    #[cfg(unix)]
    {
        use std::os::unix::fs::MetadataExt;
        Some(meta.nlink())
    }
    #[cfg(not(unix))]
    {
        let _ = meta;
        None
    }
}

/// Makes a write-protected entry writable for its owner only (Unix: `u+w`, never
/// world-writable); Windows: clears the read-only attribute.
pub fn make_writable(path: &Path, meta: &Metadata) -> io::Result<()> {
    #[cfg(unix)]
    {
        use std::os::unix::fs::PermissionsExt;
        let mode = meta.permissions().mode() | 0o200;
        fs::set_permissions(path, fs::Permissions::from_mode(mode))
    }
    #[cfg(not(unix))]
    {
        let mut perm = meta.permissions();
        #[allow(clippy::permissions_set_readonly_false)]
        perm.set_readonly(false);
        fs::set_permissions(path, perm)
    }
}

/// Calls a `get*_r` function with a buffer that doubles on `ERANGE` (up to 1 MiB).
#[cfg(unix)]
fn with_name_buffer(
    start: usize,
    mut call: impl FnMut(&mut [libc::c_char]) -> (libc::c_int, Option<String>),
) -> Option<String> {
    const MAX: usize = 1024 * 1024;
    let mut len = start.max(1);
    loop {
        let mut buf = vec![0 as libc::c_char; len];
        let (rc, name) = call(&mut buf);
        if rc == libc::ERANGE && len < MAX {
            len = (len * 2).min(MAX);
            continue;
        }
        return if rc == 0 { name } else { None };
    }
}

/// Login name of a user id (`getpwuid_r`), `None` if unknown.
#[cfg(unix)]
pub fn user_name(uid: u32) -> Option<String> {
    user_name_with(uid, 16 * 1024)
}

#[cfg(unix)]
fn user_name_with(uid: u32, start: usize) -> Option<String> {
    with_name_buffer(start, |buf| {
        // SAFETY: zeroed passwd is a valid out-parameter; buf outlives the read of pw_name
        let mut pwd: libc::passwd = unsafe { std::mem::zeroed() };
        let mut result: *mut libc::passwd = std::ptr::null_mut();
        let rc =
            unsafe { libc::getpwuid_r(uid, &mut pwd, buf.as_mut_ptr(), buf.len(), &mut result) };
        if rc != 0 || result.is_null() || pwd.pw_name.is_null() {
            return (rc, None);
        }
        // SAFETY: getpwuid_r succeeded, pw_name points into buf (NUL-terminated)
        let name = unsafe { std::ffi::CStr::from_ptr(pwd.pw_name) };
        (0, Some(name.to_string_lossy().into_owned()))
    })
}

/// Group name of a group id (`getgrgid_r`), `None` if unknown.
#[cfg(unix)]
pub fn group_name(gid: u32) -> Option<String> {
    group_name_with(gid, 16 * 1024)
}

#[cfg(unix)]
fn group_name_with(gid: u32, start: usize) -> Option<String> {
    with_name_buffer(start, |buf| {
        // SAFETY: as in `user_name_with`
        let mut grp: libc::group = unsafe { std::mem::zeroed() };
        let mut result: *mut libc::group = std::ptr::null_mut();
        let rc =
            unsafe { libc::getgrgid_r(gid, &mut grp, buf.as_mut_ptr(), buf.len(), &mut result) };
        if rc != 0 || result.is_null() || grp.gr_name.is_null() {
            return (rc, None);
        }
        // SAFETY: getgrgid_r succeeded, gr_name points into buf
        let name = unsafe { std::ffi::CStr::from_ptr(grp.gr_name) };
        (0, Some(name.to_string_lossy().into_owned()))
    })
}

/// Windows file attributes (`FILE_ATTRIBUTE_*`).
#[cfg(windows)]
pub fn file_attributes(meta: &Metadata) -> u32 {
    use std::os::windows::fs::MetadataExt;
    meta.file_attributes()
}

#[cfg(test)]
mod tests {
    use super::*;
    use tempfile::tempdir;

    /// Review 009 #6: a FIFO (or a device) never blocks the reader – it is refused.
    #[cfg(unix)]
    #[test]
    fn open_regular_file_refuses_fifos_without_blocking() {
        let t = tempdir().unwrap();
        let fifo = t.path().join("pipe");
        let c = std::ffi::CString::new(fifo.to_string_lossy().as_bytes()).unwrap();
        assert_eq!(unsafe { libc::mkfifo(c.as_ptr(), 0o600) }, 0);
        let start = std::time::Instant::now();
        assert!(open_regular_file(&fifo).is_err());
        assert!(start.elapsed() < std::time::Duration::from_secs(1));
        let file = t.path().join("f.txt");
        fs::write(&file, b"abc").unwrap();
        let mut s = String::new();
        use std::io::Read;
        open_regular_file(&file)
            .unwrap()
            .read_to_string(&mut s)
            .unwrap();
        assert_eq!(s, "abc");
        assert!(open_regular_file(t.path()).is_err(), "a folder is no file");
    }

    /// Review 016 #5: packing never follows a link swapped in after planning.
    #[cfg(unix)]
    #[test]
    fn open_regular_file_no_follow_refuses_links() {
        let t = tempdir().unwrap();
        let secret = t.path().join("geheim.txt");
        fs::write(&secret, b"secret").unwrap();
        let file = t.path().join("datei.txt");
        fs::write(&file, b"abc").unwrap();
        assert!(open_regular_file_no_follow(&file).is_ok());
        fs::remove_file(&file).unwrap();
        std::os::unix::fs::symlink(&secret, &file).unwrap();
        assert!(open_regular_file_no_follow(&file).is_err());
        assert!(
            open_regular_file(&file).is_ok(),
            "the plain open still follows"
        );
    }

    /// 006 review #5: only fixed drives have a Recycle Bin on Windows.
    #[test]
    fn only_fixed_drives_have_a_trash() {
        // unknown, no root, removable, fixed, remote, optical, RAM disk
        let has: Vec<bool> = (0..=6).map(drive_type_has_trash).collect();
        assert_eq!(has, [false, false, false, true, false, false, false]);
        // a local temp folder has one on every system (CI: C:\ on Windows)
        assert!(has_trash(&std::env::temp_dir()));
        #[cfg(windows)]
        assert!(!has_trash(Path::new(r"\\server\share\x")));
    }

    #[test]
    fn rename_noreplace_never_replaces() {
        let t = tempdir().unwrap();
        let (a, b) = (t.path().join("a"), t.path().join("b"));
        fs::write(&a, "A").unwrap();
        fs::write(&b, "B").unwrap();
        assert_eq!(
            rename_noreplace(&a, &b).unwrap_err().kind(),
            io::ErrorKind::AlreadyExists
        );
        assert_eq!(fs::read_to_string(&b).unwrap(), "B");
        fs::create_dir(t.path().join("d")).unwrap();
        assert!(rename_noreplace(&t.path().join("d"), &b).is_err());
        rename_noreplace(&a, &t.path().join("c")).unwrap();
        assert!(!a.exists());
        rename_noreplace(&t.path().join("d"), &t.path().join("e")).unwrap();
        assert!(t.path().join("e").is_dir());
        // a folder never replaces a folder (Windows: MoveFileExW without REPLACE, 007 #6)
        fs::create_dir(t.path().join("f")).unwrap();
        fs::write(t.path().join("f").join("inner"), "x").unwrap();
        assert_eq!(
            rename_noreplace(&t.path().join("e"), &t.path().join("f"))
                .unwrap_err()
                .kind(),
            io::ErrorKind::AlreadyExists
        );
        assert!(t.path().join("e").is_dir() && t.path().join("f/inner").is_file());
        // a file never replaces a folder
        assert!(rename_noreplace(&t.path().join("c"), &t.path().join("f")).is_err());
        assert!(t.path().join("c").is_file());
        // names with spaces and Unicode
        let u = t.path().join("Grüße 🎉");
        rename_noreplace(&t.path().join("c"), &u).unwrap();
        assert_eq!(fs::read_to_string(&u).unwrap(), "A");
    }

    /// External review 031 #10: two identical copies are two entries – also on Windows.
    #[test]
    fn entry_id_tells_identical_copies_apart() {
        let t = tempdir().unwrap();
        let (a, b) = (t.path().join("a ä"), t.path().join("b"));
        fs::write(&a, "same").unwrap();
        fs::copy(&a, &b).unwrap();
        let m = fs::metadata(&a).unwrap().modified().unwrap();
        fs::File::options()
            .write(true)
            .open(&b)
            .unwrap()
            .set_modified(m)
            .unwrap();
        let (ia, ib) = (entry_id(&a), entry_id(&b));
        assert!(ia.is_some());
        assert_ne!(ia, ib);
        assert_eq!(entry_id(&t.path().join(".").join("a ä")), ia);
        assert_eq!(entry_id(&t.path().join("missing")), None);
    }

    /// Review 042 #1: the same share mounted twice – other device, same file number, size, time.
    #[test]
    fn possibly_same_file_across_mounts() {
        let a = FileStamp {
            id: (1, 77),
            size: 5,
            modified_ns: Some(10),
            changed_ns: Some(11),
        };
        assert!(possibly_same_file(&a, &a));
        assert!(possibly_same_file(&a, &FileStamp { id: (2, 77), ..a }));
        assert!(!possibly_same_file(&a, &FileStamp { id: (2, 78), ..a }));
        assert!(!possibly_same_file(
            &a,
            &FileStamp {
                id: (2, 77),
                size: 6,
                ..a
            }
        ));
        assert!(!possibly_same_file(
            &a,
            &FileStamp {
                id: (2, 77),
                modified_ns: Some(9),
                ..a
            }
        ));
        let t = tempdir().unwrap();
        let (p, q) = (t.path().join("p"), t.path().join("q"));
        fs::write(&p, "x").unwrap();
        fs::hard_link(&p, &q).unwrap();
        let (sp, sq) = (file_stamp(&p).unwrap(), file_stamp(&q).unwrap());
        assert!(possibly_same_file(&sp, &sq));
        fs::write(t.path().join("r"), "x").unwrap();
        assert!(!possibly_same_file(
            &sp,
            &file_stamp(&t.path().join("r")).unwrap()
        ));
    }

    /// Design 042 E4: a hard link is the same file (also on Windows, where `file_id` is
    /// `None`), and its link count tells that deleting one name frees nothing.
    #[test]
    fn file_identity_knows_hard_links() {
        let t = tempdir().unwrap();
        let (a, b, c) = (
            t.path().join("orig ä"),
            t.path().join("hard 🎉"),
            t.path().join("copy"),
        );
        fs::write(&a, "same").unwrap();
        fs::hard_link(&a, &b).unwrap();
        fs::write(&c, "same").unwrap();
        let (ia, ib, ic) = (
            file_identity(&a).unwrap(),
            file_identity(&b).unwrap(),
            file_identity(&c).unwrap(),
        );
        assert_eq!(ia.id, ib.id);
        assert_ne!(ia.id, ic.id);
        assert_eq!((ia.links, ib.links, ic.links), (2, 2, 1));
        assert_eq!(entry_id(&a), Some(ia.id));
    }

    #[test]
    fn entry_stamp_survives_a_rename_but_not_a_replacement() {
        let t = tempdir().unwrap();
        let (a, b) = (t.path().join("a"), t.path().join("b"));
        fs::write(&a, "A").unwrap();
        let before = entry_stamp(&fs::symlink_metadata(&a).unwrap());
        fs::rename(&a, &b).unwrap();
        assert_eq!(entry_stamp(&fs::symlink_metadata(&b).unwrap()), before);
        fs::remove_file(&b).unwrap();
        std::thread::sleep(std::time::Duration::from_millis(20));
        fs::write(&b, "neu!").unwrap(); // may get the same inode number
        assert_ne!(entry_stamp(&fs::symlink_metadata(&b).unwrap()), before);
    }

    #[cfg(unix)]
    #[test]
    fn make_writable_adds_owner_write_only() {
        use std::os::unix::fs::PermissionsExt;
        let t = tempdir().unwrap();
        let d = t.path().join("d");
        fs::create_dir(&d).unwrap();
        fs::set_permissions(&d, fs::Permissions::from_mode(0o555)).unwrap();
        make_writable(&d, &fs::metadata(&d).unwrap()).unwrap();
        assert_eq!(
            fs::metadata(&d).unwrap().permissions().mode() & 0o777,
            0o755
        );
    }

    /// Review 008 #3: a folder on the way swapped for a link after the check –
    /// the delete must not reach through it.
    #[cfg(unix)]
    #[test]
    fn remove_below_never_follows_a_link_on_the_way() {
        let t = tempfile::tempdir().unwrap();
        let root = t.path().join("start");
        let outside = t.path().join("outside");
        fs::create_dir_all(root.join("a/leer")).unwrap();
        fs::write(root.join("a/x.bak"), "x").unwrap();
        fs::create_dir_all(outside.join("leer")).unwrap();
        fs::write(outside.join("x.bak"), "keep").unwrap();
        fs::write(outside.join("leer/.DS_Store"), "keep").unwrap();
        // swap `a` for a link to `outside`
        fs::rename(root.join("a"), t.path().join("a old")).unwrap();
        std::os::unix::fs::symlink(&outside, root.join("a")).unwrap();
        let junk = [(std::ffi::OsString::from(".DS_Store"), 4)];
        assert!(remove_below(&root, Path::new("a/x.bak"), false, &[]).is_err());
        assert!(remove_below(&root, Path::new("a/leer"), true, &junk).is_err());
        // the link itself is no folder to remove either
        assert!(remove_below(&root, Path::new("a"), true, &[]).is_err());
        assert!(outside.join("x.bak").exists());
        assert!(outside.join("leer/.DS_Store").exists());
        assert!(root.join("a").exists());
        // the real thing works: file, folder with junk, the start folder itself
        let real = t.path().join("a old");
        fs::write(real.join("leer/.DS_Store"), "x").unwrap();
        remove_below(&real, Path::new("x.bak"), false, &[]).unwrap();
        // review 077 #4: a junk file of another size than planned is not the planned file
        assert!(remove_below(&real, Path::new("leer"), true, &junk).is_err());
        assert!(real.join("leer/.DS_Store").exists());
        fs::write(real.join("leer/.DS_Store"), "four").unwrap();
        remove_below(&real, Path::new("leer"), true, &junk).unwrap();
        assert!(!real.join("x.bak").exists() && !real.join("leer").exists());
        remove_below(&real, Path::new(""), true, &[]).unwrap();
        assert!(!real.exists());
        // `..` or an absolute part is refused
        assert!(remove_below(&root, Path::new("../outside/x.bak"), false, &[]).is_err());
    }

    #[cfg(unix)]
    #[test]
    fn review6_names_grow_the_buffer_on_erange() {
        // 8 bytes are too small for any passwd/group record: ERANGE → retry
        assert_eq!(user_name_with(0, 8).as_deref(), Some("root"));
        let g = group_name_with(0, 8);
        assert!(g.is_some());
        assert_eq!(g, group_name(0));
        assert_eq!(user_name_with(u32::MAX - 7, 8), None);
    }
}
