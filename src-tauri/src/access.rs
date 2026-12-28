//! Which folders a server shows and touches (design 089 E4/E5).
//!
//! The desktop app installs no [`Policy`]: every function here then passes through and the
//! app behaves as without this module. The server installs exactly one. It works on **host
//! paths** as Unraid writes them (`/mnt/user/Filme`), whatever they are called in the
//! container, and judges the path as given **and** where it physically leads: a link into a
//! locked folder is locked as well.
//!
//! Three levels: *locked* (everything outside `/mnt`, single disks and pools unless shown,
//! the server's own folder, `FNF_EXCLUDE`) – not listed, not reachable, no source and no
//! target; *fixed* (`/mnt` and what is mounted right below it) – visible, but nothing is
//! created, renamed or deleted at that level; *protected* (shares, `appdata/*`, `domains/*`)
//! – needs the second confirmation (`paths::Danger`).
//!
//! Behind this module there is no second fence: the server runs with the file rights of root.
//! That is why it is asked in four places that do not rely on each other – when a path comes
//! in (`paths::validate_input_path` and the server's API), when a job is queued and again when
//! it runs ([`check_job`]), whenever a folder is read ([`read_dir`]) and right before anything
//! is created, replaced, renamed or deleted ([`check_put`], [`check_remove`]).

use crate::error::{FsError, FsErrorCode};
use crate::jobs::{DeleteMode, JobSpec};
use crate::paths::{Danger, normalize_lexically};
use crate::platform::volumes::{Candidate, VolumeKind};
use std::collections::BTreeSet;
use std::ffi::{OsStr, OsString};
use std::fs;
use std::io;
use std::path::{Component, Path, PathBuf};
use std::sync::{Arc, RwLock};

/// Locked from the start: Docker's and the VM manager's images. `FNF_SHOW` unlocks it.
const LOCKED: [&str; 1] = ["/mnt/user/system"];
/// Shares whose first level needs the second confirmation: one folder per container or VM.
const PROTECTED_SHARES: [&str; 2] = ["appdata", "domains"];
/// Folders right below `/mnt` that are neither the user shares nor a disk or pool.
const OTHER_MOUNTS: [&str; 3] = ["disks", "remotes", "addons"];

#[derive(Debug, Clone)]
pub struct Settings {
    /// Where the host's `/` is mounted in the container (`/data`).
    pub root: PathBuf,
    /// Below which the app shows it (`/`: a link `/mnt → /data/mnt` gives both names).
    pub view: PathBuf,
    /// Further locked folders, as host paths (`FNF_EXCLUDE`).
    pub exclude: Vec<String>,
    /// Folders of [`LOCKED`] to unlock (`FNF_SHOW`).
    pub show: Vec<String>,
    /// Show single disks and pools (`FNF_SHOW_DISKS`).
    pub show_disks: bool,
    /// Host paths of the server's own folder – locked for good.
    pub own: Vec<PathBuf>,
    /// The same folder by its name in the container (`/config`): the server's own code writes
    /// settings and caches there; a path from outside is refused all the same.
    pub private: Vec<PathBuf>,
}

/// Where a path lies. The same file can be reached through two of the first three – mixing
/// them in one task can destroy it (Unraid: never copy between a disk and a user share).
#[derive(Debug, Clone, Copy, PartialEq, Eq, Hash, PartialOrd, Ord)]
pub enum Class {
    /// `/mnt/user`: the shares over all disks.
    User,
    /// `/mnt/user0`: the same without the pools.
    Array,
    /// A single disk or a pool.
    Disk,
    /// `/mnt/disks`, `/mnt/remotes`, `/mnt/addons`, and `/mnt` itself.
    Other,
}

/// What counts: where a link leads, or the entry itself.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Follow {
    /// Reading, listing, writing into.
    Yes,
    /// The entry itself – a selected link is the link.
    No,
}

#[derive(Debug)]
pub struct Policy {
    root: PathBuf,
    view: PathBuf,
    /// Locked folders as components below `/`.
    locked: Vec<Vec<OsString>>,
    show_disks: bool,
    private: Vec<PathBuf>,
}

/// The payload of an `io::Error` for a locked folder – [`FsError::from_io`] turns it into
/// `path_excluded`.
#[derive(Debug)]
pub struct Excluded;

impl std::fmt::Display for Excluded {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        f.write_str("This folder is locked on the server")
    }
}
impl std::error::Error for Excluded {}

fn excluded(path: &Path) -> FsError {
    FsError::new(FsErrorCode::PathExcluded, Excluded.to_string(), Some(path))
}

fn refused(path: &Path, why: &str) -> FsError {
    FsError::new(FsErrorCode::PathExcluded, why, Some(path))
}

fn parts(host: &Path) -> Vec<OsString> {
    host.components()
        .filter_map(|c| match c {
            Component::Normal(n) => Some(n.to_os_string()),
            _ => None,
        })
        .collect()
}

fn class_of_name(name: &OsStr) -> Class {
    match name.to_str() {
        Some("user") => Class::User,
        Some("user0") => Class::Array,
        Some(n) if OTHER_MOUNTS.contains(&n) => Class::Other,
        _ => Class::Disk,
    }
}

fn class_of(host: &[OsString]) -> Class {
    host.get(1).map_or(Class::Other, |n| class_of_name(n))
}

impl Policy {
    /// The error names the setting and the number of the entry, never the path.
    pub fn new(settings: Settings) -> Result<Self, String> {
        let mut policy = Self {
            root: normalize_lexically(&settings.root),
            view: normalize_lexically(&settings.view),
            locked: Vec::new(),
            show_disks: settings.show_disks,
            private: settings.private.clone(),
        };
        let mut defaults: Vec<Vec<OsString>> = LOCKED.iter().map(|p| parts(Path::new(p))).collect();
        for (i, raw) in settings.show.iter().enumerate() {
            let entry = policy.setting("FNF_SHOW", i, raw)?;
            let before = defaults.len();
            defaults.retain(|d| *d != entry);
            if defaults.len() == before {
                return Err(format!(
                    "FNF_SHOW: entry {} is not a folder that is locked by default ({})",
                    i + 1,
                    LOCKED.join(", ")
                ));
            }
        }
        policy.locked = defaults;
        for (i, raw) in settings.exclude.iter().enumerate() {
            let entry = policy.setting("FNF_EXCLUDE", i, raw)?;
            let found = policy
                .as_spelled(&entry)
                .map_err(|why| format!("FNF_EXCLUDE: entry {} {why}", i + 1))?;
            policy.locked.extend(found);
            policy.locked.push(entry);
        }
        for own in &settings.own {
            policy.locked.push(parts(own));
        }
        Ok(policy)
    }

    /// Which entries of `FNF_EXCLUDE` do not exist (by index): usually a typo, and then the
    /// folder that was meant is open.
    pub fn missing(&self, exclude: &[String]) -> Vec<usize> {
        (0..exclude.len())
            .filter(|i| {
                self.setting("FNF_EXCLUDE", *i, &exclude[*i])
                    .is_ok_and(|entry| {
                        let path = entry.iter().fold(self.root.clone(), |p, n| p.join(n));
                        fs::symlink_metadata(path).is_err()
                    })
            })
            .collect()
    }

    /// `entry` as the disk spells it, if that differs: a name typed in one piece (`ü`) and
    /// written by a Mac in two (`u` + dots) look the same. Upper and lower case are two names
    /// on a server – there the entry would lock nothing, so the server does not start.
    fn as_spelled(&self, entry: &[OsString]) -> Result<Option<Vec<OsString>>, &'static str> {
        use crate::compare::key;
        let mut found: Vec<OsString> = Vec::new();
        let mut dir = self.root.clone();
        for name in entry {
            let mut real = name.clone();
            if fs::symlink_metadata(dir.join(name)).is_err() {
                let same = |ignore_case: bool| {
                    let wanted = key(&name.to_string_lossy(), ignore_case);
                    fs::read_dir(&dir)
                        .into_iter()
                        .flatten()
                        .filter_map(|e| e.ok().map(|e| e.file_name()))
                        .find(|n| key(&n.to_string_lossy(), ignore_case) == wanted)
                };
                match same(false) {
                    Some(n) => real = n,
                    None if same(true).is_some() => {
                        return Err(
                            "differs from the folder on the server in upper and lower case",
                        );
                    }
                    // not there (yet)
                    None => return Ok(None),
                }
            }
            dir.push(&real);
            found.push(real);
        }
        Ok((found != entry).then_some(found))
    }

    /// One entry of `FNF_EXCLUDE`/`FNF_SHOW`: a folder below a folder of `/mnt`.
    fn setting(&self, name: &str, index: usize, raw: &str) -> Result<Vec<OsString>, String> {
        let bad = |why: &str| Err(format!("{name}: entry {} {why}", index + 1));
        if raw.trim().contains(" /mnt/") {
            return bad("holds two folders – a comma goes between them");
        }
        let path = Path::new(raw.trim());
        if path.components().any(|c| c == Component::ParentDir) {
            return bad("must not contain \"..\"");
        }
        // as Unraid names it, or as the container does (`/data/mnt/user/…`)
        let host = match path.strip_prefix(&self.root) {
            Ok(rest) if self.root != self.view => Path::new("/").join(rest),
            _ => normalize_lexically(path),
        };
        let entry = parts(&host);
        if !host.has_root() || entry.first().is_none_or(|n| n != "mnt") || entry.len() < 3 {
            return bad("must be a folder like /mnt/user/Backup");
        }
        Ok(entry)
    }

    /// The path as the host names it; `None` = outside of what is mapped.
    fn host(&self, path: &Path) -> Option<PathBuf> {
        let rest = path
            .strip_prefix(&self.root)
            .or_else(|_| path.strip_prefix(&self.view))
            .ok()?;
        Some(Path::new("/").join(rest))
    }

    /// The name the app uses for a path given with the container's name.
    fn in_view(&self, path: &Path) -> PathBuf {
        match path.strip_prefix(&self.root) {
            Ok(rest) if self.root != self.view => self.view.join(rest),
            _ => path.to_path_buf(),
        }
    }

    fn holds(&self, path: &Path) -> bool {
        path.starts_with(&self.root) || path.starts_with(&self.view)
    }

    /// Not the server's own folder – that one is no business of [`check_put`] and its like.
    fn guards(&self, path: &Path) -> bool {
        let path = normalize_lexically(path);
        !self.private.iter().any(|own| path.starts_with(own))
    }

    /// Is `host` one of the locked folders or below one? By name only.
    fn is_locked(&self, host: &[OsString]) -> bool {
        if host.first().is_none_or(|n| n != "mnt") {
            return true;
        }
        if !self.show_disks && matches!(class_of(host), Class::Disk | Class::Array) {
            return true;
        }
        self.on_list(host)
    }

    /// Like [`Self::is_locked`], but not for the hidden disks.
    fn on_list(&self, host: &[OsString]) -> bool {
        self.locked
            .iter()
            .any(|lock| lock_rest(lock, host).is_some_and(|rest| rest.is_empty()))
    }

    /// Locked folders below `host` that exist there.
    fn locked_below(&self, path: &Path, host: &[OsString]) -> bool {
        self.locked.iter().any(|lock| {
            lock_rest(lock, host).is_some_and(|rest| {
                let below = rest.iter().fold(path.to_path_buf(), |p, n| p.join(n));
                // anything but "not there" counts as there
                !matches!(fs::symlink_metadata(&below), Err(e) if is_missing(&e))
            })
        })
    }

    /// `/mnt/cache/appdata/x` → `/mnt/user/appdata/x` if the share lives on that pool only:
    /// Unraid makes `/mnt/user/appdata` a link to it ("exclusive access").
    fn exclusive(&self, host: &[OsString]) -> Option<Vec<OsString>> {
        let [mnt, pool, share, ..] = host else {
            return None;
        };
        let shares = self.root.join(mnt).join("user");
        let link = shares.join(share);
        if !fs::symlink_metadata(&link).ok()?.file_type().is_symlink() {
            return None;
        }
        let there = fs::canonicalize(&link).ok()?;
        let here = fs::canonicalize(self.root.join(mnt).join(pool)).ok()?;
        (there == here.join(share)).then(|| {
            let mut user = host.to_vec();
            user[1] = "user".into();
            user
        })
    }

    /// `real`, where `path` leads, by the name the app may use: a share with exclusive access is
    /// the share, not the hidden pool it lies on – unless `path` names the pool itself.
    fn named(&self, path: &Path, real: &Path) -> PathBuf {
        let host = |p: &Path| self.host(p).map(|h| parts(&h));
        let on_disk = |h: &[OsString]| class_of(h) == Class::Disk;
        match (host(path), host(real)) {
            (Some(given), Some(found)) if on_disk(&found) && !on_disk(&given) => {
                match self.exclusive(&found) {
                    Some(user) => user.iter().fold(self.view.clone(), |p, n| p.join(n)),
                    None => self.in_view(real),
                }
            }
            _ => self.in_view(real),
        }
    }

    /// Both views of a path: as given and where it physically is, each as host path – the
    /// second one named as a user share where that is what it is.
    fn both(&self, path: &Path, follow: Follow) -> Result<(Vec<OsString>, Vec<OsString>), FsError> {
        let path = normalize_lexically(path);
        let host = parts(&self.host(&path).ok_or_else(|| excluded(&path))?);
        let real = match (follow, path.parent(), path.file_name()) {
            (Follow::No, Some(parent), Some(name)) => {
                crate::mcp::scope::physical(parent).map(|p| p.join(name))
            }
            _ => {
                // a link to nowhere: creating something there would create its target
                if fs::symlink_metadata(&path).is_ok_and(|m| m.file_type().is_symlink())
                    && let Err(e) = fs::metadata(&path)
                {
                    return Err(FsError::from_io(&e, &path));
                }
                crate::mcp::scope::physical(&path)
            }
        }
        .ok_or_else(|| excluded(&path))?;
        let real = parts(&self.host(&real).ok_or_else(|| excluded(&path))?);
        if real == host {
            return Ok((host.clone(), host));
        }
        let (given, found) = (class_of(&host), class_of(&real));
        if found == Class::Disk && given != Class::Disk {
            // an exclusive share is the share; any other way onto a disk is not a user's path
            let user = self.exclusive(&real).ok_or_else(|| excluded(&path))?;
            return Ok((host, user));
        }
        // a link must not lead from a disk to the shares or back: same file, two names
        if given != found && given != Class::Other && found != Class::Other {
            return Err(excluded(&path));
        }
        Ok((host, real))
    }

    fn check(&self, path: &Path, follow: Follow) -> Result<(), FsError> {
        let host = self.host(&normalize_lexically(path)).map(|h| parts(&h));
        if host.is_none_or(|h| self.is_locked(&h)) {
            return Err(excluded(path));
        }
        let (_, real) = self.both(path, follow)?;
        if self.is_locked(&real) {
            return Err(excluded(path));
        }
        Ok(())
    }

    /// `/mnt` and what is mounted right below it: nothing is created or changed there.
    /// A new folder in `/mnt` would lie in the server's memory, one in `/mnt/user` is a share.
    fn check_fixed(&self, path: &Path, follow: Follow) -> Result<(), FsError> {
        let (host, real) = self.both(path, follow)?;
        if host.len() < 3 || real.len() < 3 {
            return Err(refused(path, MANAGED_ELSEWHERE));
        }
        Ok(())
    }

    fn check_change(&self, path: &Path) -> Result<(), FsError> {
        self.check(path, Follow::No)?;
        self.check_fixed(path, Follow::No)?;
        let (host, real) = self.both(path, Follow::No)?;
        if self.locked_below(path, &host) || self.locked_below(path, &real) {
            return Err(refused(path, "This folder contains a locked folder"));
        }
        Ok(())
    }

    /// May something be created or replaced at `path`? Its folder is one that things may be put
    /// into, and neither its name nor the place it really has is locked.
    fn check_put(&self, path: &Path) -> Result<(), FsError> {
        self.check(path, Follow::No)?;
        let (host, real) = self.both(path, Follow::No)?;
        if host.len() < 4 || real.len() < 4 {
            return Err(refused(path, MANAGED_ELSEWHERE));
        }
        Ok(())
    }

    fn classes(&self, path: &Path, follow: Follow) -> Result<BTreeSet<Class>, FsError> {
        let (host, real) = self.both(path, follow)?;
        let mut out = BTreeSet::from([class_of(&host), class_of(&real)]);
        // `/mnt` holds the shares and, if shown, the disks they lie on
        if self.show_disks && (host.len() < 2 || real.len() < 2) {
            out.extend([Class::User, Class::Array, Class::Disk]);
        }
        Ok(out)
    }

    fn danger(&self, path: &Path) -> Option<Danger> {
        let host = parts(&self.host(path)?);
        match host.as_slice() {
            [mnt, ..] if mnt != "mnt" => None,
            [] | [_] | [_, _] | [_, _, _] => Some(Danger::Root),
            [_, _, share, _]
                if class_of(&host) != Class::Other
                    && PROTECTED_SHARES.iter().any(|p| share == p) =>
            {
                Some(Danger::System)
            }
            _ => None,
        }
    }

    fn top(&self) -> PathBuf {
        self.view.join("mnt")
    }
}

const MANAGED_ELSEWHERE: &str =
    "Shares, disks and their folders are managed by the server's own web interface";

fn is_missing(e: &io::Error) -> bool {
    matches!(
        e.kind(),
        io::ErrorKind::NotFound | io::ErrorKind::NotADirectory
    )
}

/// `lock` seen from `host`: `Some([])` = `host` is the locked folder or below it,
/// `Some(rest)` = the locked folder is `rest` below `host`. A share and the folder of the same
/// name on a disk or pool show the same files: a lock on one of them holds for all.
fn lock_rest<'a>(lock: &'a [OsString], host: &[OsString]) -> Option<&'a [OsString]> {
    let same_files = |n: &OsString| class_of_name(n) != Class::Other;
    let same_place = |a: &OsString, b: &OsString| a == b || (same_files(a) && same_files(b));
    let n = lock.len().min(host.len());
    let fits = (0..n).all(|i| {
        if i == 1 {
            same_place(&lock[i], &host[i])
        } else {
            lock[i] == host[i]
        }
    });
    fits.then(|| &lock[n..])
}

// ---- the installed policy ----

static POLICIES: RwLock<Vec<Arc<Policy>>> = RwLock::new(Vec::new());

enum Ruling {
    /// No policy: the desktop app.
    Free,
    Held(Arc<Policy>),
    /// There is a policy, and the path is not in what it maps.
    Outside,
}

/// Installs the rules for everything below `settings.root`. A program installs one (tests
/// install one per folder tree); it holds until the process ends.
pub fn install(policy: Policy) -> Arc<Policy> {
    let policy = Arc::new(policy);
    POLICIES
        .write()
        .unwrap_or_else(|e| e.into_inner())
        .push(policy.clone());
    policy
}

/// Is a policy installed – is this the server?
pub fn active() -> bool {
    !POLICIES
        .read()
        .unwrap_or_else(|e| e.into_inner())
        .is_empty()
}

fn ruling(path: &Path) -> Ruling {
    let all = POLICIES.read().unwrap_or_else(|e| e.into_inner());
    if all.is_empty() {
        return Ruling::Free;
    }
    match all.iter().find(|p| p.holds(path)) {
        Some(p) => Ruling::Held(p.clone()),
        // the unit tests of this library run side by side, most of them without a policy
        None if cfg!(test) => Ruling::Free,
        None => Ruling::Outside,
    }
}

/// A path as it comes in: the app's name for it, refused if its name is locked. Without
/// looking at the disk – where it really leads is checked by the functions below.
pub fn admit(path: PathBuf) -> Result<PathBuf, FsError> {
    match ruling(&path) {
        Ruling::Free => Ok(path),
        Ruling::Outside => Err(excluded(&path)),
        Ruling::Held(p) => {
            let path = p.in_view(&path);
            match p.host(&path) {
                Some(host) if !p.is_locked(&parts(&host)) => Ok(path),
                _ => Err(excluded(&path)),
            }
        }
    }
}

fn ruled(path: &Path, f: impl FnOnce(&Policy) -> Result<(), FsError>) -> Result<(), FsError> {
    match ruling(path) {
        Ruling::Free => Ok(()),
        Ruling::Outside => Err(excluded(path)),
        Ruling::Held(p) => f(&p),
    }
}

/// Where `path` really is, all links resolved – by a name that is admitted, if there is one.
pub fn resolve(path: &Path) -> io::Result<PathBuf> {
    let real = fs::canonicalize(path)?;
    Ok(match ruling(path) {
        Ruling::Held(p) => p.named(path, &real),
        _ => real,
    })
}

/// May this be looked at?
pub fn check(path: &Path, follow: Follow) -> Result<(), FsError> {
    ruled(path, |p| p.check(path, follow))
}

/// May this entry be moved, renamed or deleted? Never a folder that holds a locked one.
pub fn check_change(path: &Path) -> Result<(), FsError> {
    ruled(path, |p| p.check_change(path))
}

/// May attributes of this entry be changed? The entry itself, not what is below it.
pub fn check_edit(path: &Path) -> Result<(), FsError> {
    ruled(path, |p| {
        p.check(path, Follow::No)?;
        p.check_fixed(path, Follow::No)
    })
}

/// May something new be put into this folder?
pub fn check_into(dir: &Path) -> Result<(), FsError> {
    ruled(dir, |p| {
        p.check(dir, Follow::Yes)?;
        p.check_fixed(dir, Follow::Yes)
    })
}

/// Shares and disks (as `Root`) and the folders of containers and VMs (as `System`).
pub fn danger(path: &Path) -> Option<Danger> {
    match ruling(path) {
        Ruling::Held(p) => p.danger(path),
        _ => None,
    }
}

/// The topmost folder the server shows: it has no parent.
pub fn is_top(path: &Path) -> bool {
    matches!(ruling(path), Ruling::Held(p) if p.top() == path)
}

/// The shares, further drives and – if shown – disks and pools.
fn places_of(policy: &Arc<Policy>) -> Vec<Candidate> {
    let place = |path: PathBuf, kind: VolumeKind| Candidate {
        label: path
            .file_name()
            .map(|n| n.to_string_lossy().into_owned())
            .unwrap_or_default(),
        path,
        kind,
        fs_type: None,
    };
    let below = |dir: &Path| -> Vec<PathBuf> {
        let mut found: Vec<PathBuf> = open(policy, dir)
            .map(|rd| {
                rd.filter_map(|e| e.ok().map(|e| e.path()))
                    .filter(|p| p.is_dir())
                    .collect()
            })
            .unwrap_or_default();
        found.sort();
        found
    };
    let top = policy.top();
    let shares = top.join("user");
    let mut out = vec![place(shares.clone(), VolumeKind::Fixed)];
    for (dir, kind) in [
        (shares, VolumeKind::Fixed),
        (top.join("disks"), VolumeKind::Removable),
        (top.join("remotes"), VolumeKind::Network),
        (top.join("addons"), VolumeKind::Fixed),
    ] {
        out.extend(below(&dir).into_iter().map(|p| place(p, kind)));
    }
    if policy.show_disks {
        let disk = |p: &PathBuf| {
            p.file_name()
                .is_some_and(|n| matches!(class_of_name(n), Class::Array | Class::Disk))
        };
        let disks = below(&top).into_iter().filter(disk);
        out.extend(disks.map(|p| place(p, VolumeKind::Fixed)));
    }
    out
}

/// Starting points instead of the mounted volumes, which are the container's.
pub fn places() -> Option<Vec<Candidate>> {
    let policy = POLICIES
        .read()
        .unwrap_or_else(|e| e.into_inner())
        .first()
        .cloned();
    // the volumes tests run beside the tests of this module
    if cfg!(test) {
        return None;
    }
    policy.map(|p| places_of(&p))
}

// ---- reading folders ----

/// [`fs::read_dir`] without locked folders – what every walk of this library uses, so none
/// can enter one (a test looks for direct calls).
pub struct ReadDir {
    inner: fs::ReadDir,
    hide: Option<Hide>,
}

struct Hide {
    policy: Arc<Policy>,
    /// The folder as given and where it really is (host paths).
    dirs: [Vec<OsString>; 2],
}

impl Hide {
    fn hides(&self, name: &OsStr) -> bool {
        self.any(name, |host| self.policy.is_locked(host))
    }

    /// Is it a locked folder, not only a hidden disk?
    fn locks(&self, name: &OsStr) -> bool {
        self.any(name, |host| self.policy.on_list(host))
    }

    fn any(&self, name: &OsStr, is: impl Fn(&[OsString]) -> bool) -> bool {
        self.dirs.iter().any(|dir| {
            let mut host = dir.clone();
            host.push(name.to_os_string());
            is(&host)
        })
    }
}

impl Iterator for ReadDir {
    type Item = io::Result<fs::DirEntry>;
    fn next(&mut self) -> Option<Self::Item> {
        loop {
            let entry = self.inner.next()?;
            if let (Some(hide), Ok(e)) = (&self.hide, &entry)
                && hide.hides(&e.file_name())
            {
                continue;
            }
            return Some(entry);
        }
    }
}

fn as_io(e: FsError) -> io::Error {
    match e.code {
        FsErrorCode::PathExcluded => io::Error::new(io::ErrorKind::PermissionDenied, Excluded),
        FsErrorCode::NotFound => io::ErrorKind::NotFound.into(),
        FsErrorCode::PermissionDenied => io::ErrorKind::PermissionDenied.into(),
        _ => io::Error::other(e.message),
    }
}

/// What to leave out of `dir`; `None` = nothing in it is locked.
fn hide_in(policy: &Arc<Policy>, dir: &Path) -> io::Result<Option<Hide>> {
    policy.check(dir, Follow::Yes).map_err(as_io)?;
    let (given, real) = policy.both(dir, Follow::Yes).map_err(as_io)?;
    let concerned = |host: &Vec<OsString>| {
        host.len() == 1
            || policy
                .locked
                .iter()
                .any(|lock| lock_rest(lock, host).is_some_and(|rest| rest.len() == 1))
    };
    Ok((concerned(&given) || concerned(&real)).then(|| Hide {
        policy: policy.clone(),
        dirs: [given, real],
    }))
}

fn open(policy: &Arc<Policy>, dir: &Path) -> io::Result<ReadDir> {
    let hide = hide_in(policy, dir)?;
    Ok(ReadDir {
        inner: fs::read_dir(dir)?,
        hide,
    })
}

pub fn read_dir(dir: &Path) -> io::Result<ReadDir> {
    match ruling(dir) {
        Ruling::Free => Ok(ReadDir {
            inner: fs::read_dir(dir)?,
            hide: None,
        }),
        Ruling::Outside => Err(as_io(excluded(dir))),
        Ruling::Held(p) => open(&p, dir),
    }
}

/// Names of locked folders in `dir` – for walks that read names on their own
/// (`platform::attributes`), and to say what a task left out.
pub fn locked_in(dir: &Path) -> io::Result<Vec<PathBuf>> {
    entries_that(dir, Hide::hides)
}

/// What a search or a measurement of `dir` misses and has to say so. Without the hidden
/// disks: their files are in the shares.
pub fn missed_in(dir: &Path) -> Vec<PathBuf> {
    entries_that(dir, Hide::locks).unwrap_or_default()
}

fn entries_that(dir: &Path, is: fn(&Hide, &OsStr) -> bool) -> io::Result<Vec<PathBuf>> {
    let Ruling::Held(p) = ruling(dir) else {
        return Ok(Vec::new());
    };
    let Some(hide) = hide_in(&p, dir)? else {
        return Ok(Vec::new());
    };
    let mut out: Vec<PathBuf> = fs::read_dir(dir)?
        .filter_map(|e| e.ok())
        .filter(|e| is(&hide, &e.file_name()))
        .map(|e| e.path())
        .collect();
    out.sort();
    Ok(out)
}

/// `names` in `dir` without the locked ones – for a watcher, which is told every name.
pub fn visible(dir: &Path, names: Vec<OsString>) -> Vec<OsString> {
    match ruling(dir) {
        Ruling::Free => names,
        Ruling::Outside => Vec::new(),
        Ruling::Held(p) => match hide_in(&p, dir) {
            Ok(None) => names,
            Ok(Some(hide)) => names.into_iter().filter(|n| !hide.hides(n)).collect(),
            Err(_) => Vec::new(),
        },
    }
}

// ---- the last step before something changes ----
//
// The checks of a job are from its start. These are asked right before one entry changes. The
// server's own code uses them too: its folder (settings, caches) passes.

/// For everything that creates, replaces or renames: may something be put at `path`?
pub fn check_put(path: &Path) -> io::Result<()> {
    match ruling(path) {
        Ruling::Held(p) if p.guards(path) => p.check_put(path).map_err(as_io),
        _ => Ok(()),
    }
}

/// For everything that deletes one entry.
pub fn check_remove(path: &Path) -> io::Result<()> {
    match ruling(path) {
        Ruling::Held(p) if p.guards(path) => p.check(path, Follow::No).map_err(as_io),
        _ => Ok(()),
    }
}

/// For a file that was allowed a while ago and is read only now.
pub fn check_again(path: &Path) -> io::Result<()> {
    match ruling(path) {
        Ruling::Held(p) if p.guards(path) => p.check(path, Follow::Yes).map_err(as_io),
        _ => Ok(()),
    }
}

/// [`fs::create_dir`], never under a locked name and never a new share.
pub fn create_dir(path: &Path) -> io::Result<()> {
    check_put(path)?;
    fs::create_dir(path)
}

/// [`fs::rename`] over what is at `to` – if that is not locked. Not replacing anything:
/// `platform::rename_noreplace`.
pub fn replace(from: &Path, to: &Path) -> io::Result<()> {
    check_put(to)?;
    fs::rename(from, to)
}

/// The report for a locked folder a task left out.
pub fn left_out(path: &Path) -> FsError {
    excluded(path)
}

// ---- trash and owner ----

/// The folder the Unraid plugin "Recycle Bin" uses, one per share.
pub const TRASH_DIR: &str = ".Recycle.Bin";
/// Entries of a folder in the trash that get today's access time.
const MAX_TOUCHED: usize = 50_000;

/// Moves `path` into the trash of its share: `<share>/.Recycle.Bin/<path in the share>`.
/// Only by renaming – never a copy, never over something. `None` = no policy: the trash of
/// the desktop.
pub fn trash(path: &Path) -> Option<Result<(), FsError>> {
    match ruling(path) {
        Ruling::Free => None,
        Ruling::Outside => Some(Err(excluded(path))),
        Ruling::Held(p) => Some(p.trash(path)),
    }
}

fn no_trash(path: &Path, why: &str) -> FsError {
    FsError::new(FsErrorCode::NoTrash, why.to_owned(), Some(path))
}

impl Policy {
    /// Where `path` really is – a link on the way may lead into another share –, if that has a
    /// trash: its share or drive, the folders in it and the name.
    fn trash_place(
        &self,
        path: &Path,
    ) -> Result<(Vec<OsString>, Vec<OsString>, OsString), FsError> {
        let (_, mut real) = self.both(path, Follow::No)?;
        let mut folders = real.split_off(3.min(real.len()));
        let Some(name) = folders.pop() else {
            return Err(no_trash(path, "A share or drive itself has no trash"));
        };
        if folders.first().unwrap_or(&name) == TRASH_DIR {
            return Err(no_trash(path, "It lies in the trash already"));
        }
        Ok((real, folders, name))
    }

    fn trash(&self, path: &Path) -> Result<(), FsError> {
        self.check_change(path)?;
        let (share, folders, name) = self.trash_place(path)?;
        let mut dir = share.iter().fold(self.view.clone(), |p, n| p.join(n));
        for part in [OsString::from(TRASH_DIR)].iter().chain(&folders) {
            dir.push(part);
            // the name of a file that was deleted earlier (or of a link): the next free one
            if part != TRASH_DIR {
                let taken = |p: &Path| fs::symlink_metadata(p).is_ok_and(|m| !m.is_dir());
                let mut n = 0;
                while taken(&dir) && n < 1000 {
                    n += 1;
                    let mut other = part.clone();
                    other.push(format!(" ({n})"));
                    dir.set_file_name(other);
                }
            }
            // a link here would lead the entry out of the share
            crate::jobs::extract::check_or_create_dir(&dir).map_err(|e| FsError {
                code: match e.code {
                    FsErrorCode::PermissionDenied | FsErrorCode::PathExcluded => e.code,
                    _ => FsErrorCode::TrashFailed,
                },
                ..e
            })?;
        }
        let mut target = dir.join(&name);
        // a name taken meanwhile: the next free one
        for _ in 0..100 {
            if fs::symlink_metadata(&target).is_ok() {
                target = dir.join(crate::jobs::copy::suggest_name(&dir.join(&name)));
            }
            match crate::platform::rename_noreplace(path, &target) {
                Ok(()) => {
                    touch(&target);
                    return Ok(());
                }
                Err(e) if e.kind() == io::ErrorKind::AlreadyExists => {}
                Err(e) if e.kind() == io::ErrorKind::CrossesDevices => {
                    let why = "The trash of this share lies on another drive";
                    return Err(no_trash(path, why));
                }
                Err(e) => return Err(FsError::from_io(&e, path)),
            }
        }
        Err(FsError::new(
            FsErrorCode::TrashFailed,
            "No free name in the trash",
            Some(path),
        ))
    }
}

/// The plugin removes what was not accessed for some days: an old film would go the same
/// night. Sets the access time to now, the time of the last change stays.
fn touch(path: &Path) {
    #[cfg(unix)]
    {
        use std::os::unix::ffi::OsStrExt;
        let set = |p: &Path| {
            let Ok(name) = std::ffi::CString::new(p.as_os_str().as_bytes()) else {
                return;
            };
            let time = |nsec| libc::timespec {
                tv_sec: 0,
                tv_nsec: nsec,
            };
            let times = [time(libc::UTIME_NOW), time(libc::UTIME_OMIT)];
            // SAFETY: a NUL-terminated path and two times that live for the call
            unsafe {
                libc::utimensat(
                    libc::AT_FDCWD,
                    name.as_ptr(),
                    times.as_ptr(),
                    libc::AT_SYMLINK_NOFOLLOW,
                );
            }
        };
        let mut stack = vec![path.to_path_buf()];
        let mut done = 0;
        while let Some(p) = stack.pop() {
            set(&p);
            done += 1;
            if done >= MAX_TOUCHED {
                return;
            }
            if fs::symlink_metadata(&p).is_ok_and(|m| m.is_dir())
                && let Ok(entries) = read_dir(&p)
            {
                stack.extend(entries.filter_map(|e| e.ok().map(|e| e.path())));
            }
        }
    }
    #[cfg(not(unix))]
    let _ = (path, MAX_TOUCHED);
}

/// A move to another drive is a copy: on a server it keeps the owner, so a container still
/// finds its files. Best effort – without the right to do so the server's user owns it.
pub fn keep_owner(from: &fs::Metadata, to: &Path) {
    #[cfg(unix)]
    if matches!(ruling(to), Ruling::Held(_)) {
        use std::os::unix::fs::MetadataExt;
        let _ = std::os::unix::fs::lchown(to, Some(from.uid()), Some(from.gid()));
    }
    #[cfg(not(unix))]
    let _ = (from, to);
}

// ---- jobs ----

/// How a job uses a path.
#[derive(Clone, Copy, PartialEq, Eq)]
enum Use {
    /// Read what is there (a link leads on).
    Read,
    /// Read the entry itself (copy source: a link is copied as a link).
    Take,
    /// Change attributes of the entry.
    Edit,
    /// Move, rename, delete.
    Change,
    /// Put something new into this folder.
    Into,
}

/// Every path of a job with its use, and whether the job must stay on one side of
/// disks/shares. `None` = no job for a server: it needs the desktop, a shell or the net.
fn uses(spec: &JobSpec) -> Option<(Vec<(Use, PathBuf)>, bool)> {
    use crate::jobs::{Transfer, checksum::ChecksumOutput};
    let mut out: Vec<(Use, PathBuf)> = Vec::new();
    let mut add = |u: Use, ps: &mut dyn Iterator<Item = &String>| {
        out.extend(ps.map(|p| (u, PathBuf::from(p))));
    };
    let parent = |p: &str| {
        Path::new(p)
            .parent()
            .unwrap_or(Path::new(p))
            .to_string_lossy()
            .into_owned()
    };
    // the archive of a virtual path, which is replaced in its folder
    let archive = |p: &str| {
        crate::jobs::archive_write::split(p)
            .map(|(a, _)| a.to_string_lossy().into_owned())
            .unwrap_or_else(|_| p.to_owned())
    };
    let one_side = match spec {
        JobSpec::Copy {
            sources,
            target_dir,
            ..
        }
        | JobSpec::Link {
            sources,
            target_dir,
            ..
        } => {
            add(Use::Take, &mut sources.iter());
            add(Use::Into, &mut [target_dir].into_iter());
            true
        }
        JobSpec::Move {
            sources,
            target_dir,
            ..
        } => {
            add(Use::Change, &mut sources.iter());
            add(Use::Into, &mut [target_dir].into_iter());
            true
        }
        JobSpec::Pack {
            sources,
            target_dir,
            name,
            ..
        } => {
            add(Use::Take, &mut sources.iter());
            add(Use::Into, &mut [target_dir].into_iter());
            let file = Path::new(target_dir).join(name);
            add(
                Use::Take,
                &mut [&file.to_string_lossy().into_owned()].into_iter(),
            );
            true
        }
        JobSpec::Delete { paths, .. } => {
            add(Use::Change, &mut paths.iter());
            false
        }
        JobSpec::Rename { items, .. } => {
            add(Use::Change, &mut items.iter().map(|i| &i.path));
            for i in items {
                let dir = parent(&i.path);
                let new = Path::new(&dir).join(&i.new_name);
                add(
                    Use::Take,
                    &mut [&new.to_string_lossy().into_owned()].into_iter(),
                );
                add(Use::Into, &mut [&dir].into_iter());
            }
            false
        }
        JobSpec::Group {
            root,
            items,
            transfer,
            ..
        } => {
            let u = if *transfer == Transfer::Move {
                Use::Change
            } else {
                Use::Take
            };
            add(u, &mut items.iter().map(|i| &i.path));
            add(Use::Into, &mut [root].into_iter());
            true
        }
        JobSpec::Clean { roots, items, .. } => {
            add(Use::Read, &mut roots.iter());
            add(Use::Change, &mut items.iter().map(|i| &i.path));
            false
        }
        JobSpec::Search { criteria } => {
            add(Use::Read, &mut criteria.roots.iter());
            false
        }
        JobSpec::Compare { left, right, .. } => {
            add(Use::Read, &mut [left, right].into_iter());
            true
        }
        JobSpec::Sync {
            left, right, ops, ..
        } => {
            use crate::jobs::sync::SyncAction;
            add(Use::Read, &mut [left, right].into_iter());
            for o in ops {
                let (gone, from, to) = match o.action {
                    SyncAction::DeleteLeft => (Some(&o.left.path), None, None),
                    SyncAction::DeleteRight => (Some(&o.right.path), None, None),
                    SyncAction::CopyToRight => (None, Some(&o.left.path), Some(&o.right.path)),
                    SyncAction::CopyToLeft => (None, Some(&o.right.path), Some(&o.left.path)),
                };
                add(Use::Change, &mut gone.into_iter());
                add(Use::Take, &mut from.into_iter());
                if let Some(to) = to {
                    add(Use::Take, &mut [to].into_iter());
                    add(Use::Into, &mut [&parent(to)].into_iter());
                }
            }
            true
        }
        JobSpec::Extract {
            archive,
            entries,
            target_dir,
            ..
        } => {
            add(Use::Read, &mut [archive].into_iter());
            add(Use::Read, &mut entries.iter());
            add(Use::Into, &mut [target_dir].into_iter());
            true
        }
        JobSpec::ArchiveAdd {
            sources,
            target_dir,
            move_sources,
            ..
        } => {
            let u = if *move_sources {
                Use::Change
            } else {
                Use::Take
            };
            add(u, &mut sources.iter());
            let file = archive(target_dir);
            add(Use::Read, &mut [target_dir, &file].into_iter());
            add(Use::Into, &mut [&parent(&file)].into_iter());
            true
        }
        JobSpec::ArchiveDelete { paths } => {
            for p in paths {
                let file = archive(p);
                add(Use::Read, &mut [p, &file].into_iter());
                add(Use::Into, &mut [&parent(&file)].into_iter());
            }
            false
        }
        JobSpec::ArchiveMkdir { parent: p, .. } => {
            let file = archive(p);
            add(Use::Read, &mut [p, &file].into_iter());
            add(Use::Into, &mut [&parent(&file)].into_iter());
            false
        }
        // the same file under two names would look like a copy of itself
        JobSpec::Duplicates { criteria } => {
            add(Use::Read, &mut criteria.roots.iter());
            true
        }
        JobSpec::Dedupe {
            groups, target_dir, ..
        } => {
            add(Use::Take, &mut groups.iter().map(|g| &g.keep.path));
            add(
                Use::Change,
                &mut groups.iter().flat_map(|g| &g.remove).map(|e| &e.path),
            );
            add(Use::Into, &mut target_dir.iter());
            true
        }
        JobSpec::Checksum {
            paths,
            base_dir,
            output,
            ..
        } => {
            add(Use::Read, &mut paths.iter());
            let u = if matches!(output, ChecksumOutput::Show) {
                Use::Read
            } else {
                Use::Into
            };
            add(u, &mut [base_dir].into_iter());
            false
        }
        JobSpec::VerifyChecksums { file } => {
            add(Use::Read, &mut [file].into_iter());
            false
        }
        JobSpec::Count { paths } => {
            add(Use::Take, &mut paths.iter());
            false
        }
        JobSpec::DirSize { path } => {
            add(Use::Read, &mut [path].into_iter());
            false
        }
        // a volume here is the container's: which folders lie on it says nothing
        JobSpec::DiskUsage { volume: true, .. } => return None,
        // `rescan` names a folder of an earlier scan, which was checked
        JobSpec::DiskUsage { roots, .. } => {
            add(Use::Read, &mut roots.iter());
            false
        }
        JobSpec::Attributes { paths, .. } => {
            add(Use::Edit, &mut paths.iter());
            false
        }
        JobSpec::ViewEntry { .. }
        | JobSpec::Metadata { .. }
        | JobSpec::Simulate { .. }
        | JobSpec::Download { .. }
        | JobSpec::FetchImage { .. }
        | JobSpec::MolePreview {}
        | JobSpec::MoleClean {}
        | JobSpec::MoleInstall {}
        | JobSpec::MetadataInstall {}
        | JobSpec::Shell { .. } => return None,
    };
    Some((out, one_side))
}

/// The one gate in front of every job, also of a retry or an undo. The desktop app has no
/// policy and gets everything through.
pub fn check_job(spec: &JobSpec) -> Result<(), FsError> {
    if !active() {
        return Ok(());
    }
    let Some((uses, one_side)) = uses(spec) else {
        // in the tests of this library policies and jobs of the desktop run side by side
        if cfg!(test) {
            return Ok(());
        }
        return Err(FsError::new(
            FsErrorCode::PathExcluded,
            format!("The task \"{}\" does not exist on the server", spec.kind()),
            None,
        ));
    };
    let mut sides: BTreeSet<Class> = BTreeSet::new();
    for (u, path) in &uses {
        match u {
            Use::Read => check(path, Follow::Yes)?,
            Use::Take => check(path, Follow::No)?,
            Use::Edit => check_edit(path)?,
            Use::Change => check_change(path)?,
            Use::Into => check_into(path)?,
        }
        if one_side && let Ruling::Held(p) = ruling(path) {
            let follow = match u {
                Use::Read | Use::Into => Follow::Yes,
                _ => Follow::No,
            };
            sides.extend(p.classes(path, follow)?);
        }
    }
    // said at once, not after the dialog promised that it can be restored
    if let JobSpec::Delete { paths, mode, .. } = spec
        && *mode == DeleteMode::Trash
    {
        for path in paths.iter().map(Path::new) {
            if let Ruling::Held(p) = ruling(path) {
                p.trash_place(path)?;
            }
        }
    }
    sides.remove(&Class::Other);
    if sides.len() > 1 {
        return Err(FsError::new(
            FsErrorCode::MixedDiskAndShare,
            "A single disk or pool and the user shares show the same files – never mix them",
            None,
        ));
    }
    Ok(())
}

#[cfg(all(test, unix))]
mod tests;
