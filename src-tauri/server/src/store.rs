//! The user's files in `/config`: settings, shortcuts, colour schemes, … – loaded and written by
//! the functions of the app. A file that was broken and could not be moved aside, or that a newer
//! version wrote, is never written over (as in the desktop app, there with one state per file).
//!
//! Two pages can be open for days, each with what it loaded once. A file that is stored as a
//! whole is only taken from a page that knows its present content; settings, which every page
//! stores all the time, are sent as changes and merged ([`Store::change`]).

use fnf_lib::error::{FsError, FsErrorCode};
use std::collections::{HashMap, HashSet};
use std::hash::{DefaultHasher, Hash, Hasher};
use std::io;
use std::path::{Path, PathBuf};
use std::sync::Mutex;

pub struct Store {
    dir: PathBuf,
    /// Files not to write over.
    blocked: Mutex<HashSet<&'static str>>,
    /// Two browsers save at the same time: one after the other.
    writing: Mutex<()>,
}

/// What a page knows of the files: a fingerprint of each as it last loaded or stored it.
#[derive(Default)]
pub struct Seen(Mutex<HashMap<&'static str, u64>>);

impl Seen {
    fn get(&self, name: &str) -> Option<u64> {
        let seen = self.0.lock().unwrap_or_else(|e| e.into_inner());
        seen.get(name).copied()
    }

    fn set(&self, name: &'static str, now: u64) {
        let mut seen = self.0.lock().unwrap_or_else(|e| e.into_inner());
        seen.insert(name, now);
    }
}

impl Store {
    fn fingerprint(&self, name: &str) -> u64 {
        let mut h = DefaultHasher::new();
        std::fs::read(self.dir.join(name)).ok().hash(&mut h);
        h.finish()
    }

    pub fn new(dir: &Path) -> Self {
        Self {
            dir: dir.to_path_buf(),
            blocked: Mutex::default(),
            writing: Mutex::default(),
        }
    }

    pub fn is_blocked(&self, name: &str) -> bool {
        self.blocked
            .lock()
            .unwrap_or_else(|e| e.into_inner())
            .contains(name)
    }

    /// `read` also says whether the file may be written.
    pub fn load<T>(
        &self,
        seen: &Seen,
        name: &'static str,
        read: impl FnOnce(&Path) -> (T, bool),
    ) -> T {
        let _one = self.writing.lock().unwrap_or_else(|e| e.into_inner());
        let (value, persist) = read(&self.dir.join(name));
        let mut blocked = self.blocked.lock().unwrap_or_else(|e| e.into_inner());
        if persist {
            blocked.remove(name);
        } else {
            blocked.insert(name);
        }
        seen.set(name, self.fingerprint(name));
        value
    }

    /// Stores the whole file – unless another page changed it since this one saw it.
    pub fn save<T>(
        &self,
        seen: &Seen,
        name: &'static str,
        write: impl FnOnce(&Path) -> io::Result<T>,
    ) -> Result<T, FsError> {
        self.write(name, write, |now| match seen.get(name) {
            Some(then) if then != now => Err(FsError::new(
                FsErrorCode::ChangedElsewhere,
                "Another browser stored this file meanwhile",
                Some(Path::new(name)),
            )),
            _ => Ok(()),
        })
        .inspect(|_| seen.set(name, self.fingerprint(name)))
    }

    /// `write` reads the file as it is now and changes something in it.
    pub fn change<T>(
        &self,
        name: &'static str,
        write: impl FnOnce(&Path) -> io::Result<T>,
    ) -> Result<T, FsError> {
        self.write(name, write, |_| Ok(()))
    }

    fn write<T>(
        &self,
        name: &'static str,
        write: impl FnOnce(&Path) -> io::Result<T>,
        allowed: impl FnOnce(u64) -> Result<(), FsError>,
    ) -> Result<T, FsError> {
        if self.is_blocked(name) {
            return Err(FsError::new(
                FsErrorCode::Io,
                "The existing file could not be read or moved aside; not overwriting it.",
                Some(Path::new(name)),
            ));
        }
        let _one = self.writing.lock().unwrap_or_else(|e| e.into_inner());
        allowed(self.fingerprint(name))?;
        // the name only: where the server keeps its files is nobody's business
        write(&self.dir.join(name)).map_err(|e| FsError::from_io(&e, Path::new(name)))
    }
}
