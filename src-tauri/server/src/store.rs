//! The user's files in `/config`: settings, shortcuts, colour schemes, … – loaded and written by
//! the functions of the app. A file that was broken and could not be moved aside, or that a newer
//! version wrote, is never written over (as in the desktop app, there with one state per file).

use fnf_lib::error::{FsError, FsErrorCode};
use std::collections::HashSet;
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

impl Store {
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
    pub fn load<T>(&self, name: &'static str, read: impl FnOnce(&Path) -> (T, bool)) -> T {
        let _one = self.writing.lock().unwrap_or_else(|e| e.into_inner());
        let (value, persist) = read(&self.dir.join(name));
        let mut blocked = self.blocked.lock().unwrap_or_else(|e| e.into_inner());
        if persist {
            blocked.remove(name);
        } else {
            blocked.insert(name);
        }
        value
    }

    pub fn save<T>(
        &self,
        name: &'static str,
        write: impl FnOnce(&Path) -> io::Result<T>,
    ) -> Result<T, FsError> {
        if self.is_blocked(name) {
            return Err(FsError::new(
                FsErrorCode::Io,
                "The existing file could not be read or moved aside; not overwriting it.",
                Some(Path::new(name)),
            ));
        }
        let _one = self.writing.lock().unwrap_or_else(|e| e.into_inner());
        // the name only: where the server keeps its files is nobody's business
        write(&self.dir.join(name)).map_err(|e| FsError::from_io(&e, Path::new(name)))
    }
}
