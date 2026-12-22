//! What was read before (design 083 E-k): per path, valid while size and modification
//! time are the same, the least recently used dropped beyond a budget. In memory only.

use super::parse::FileMeta;
use std::collections::{BTreeMap, HashMap};
use std::path::{Path, PathBuf};
use std::sync::Arc;
use std::time::SystemTime;

/// Size and modification time.
pub type Stamp = (u64, Option<SystemTime>);

struct Entry {
    stamp: Stamp,
    meta: Arc<FileMeta>,
    bytes: usize,
    used: u64,
}

pub struct Cache {
    limit: usize,
    bytes: usize,
    tick: u64,
    entries: HashMap<PathBuf, Entry>,
    /// Last use → path, oldest first.
    order: BTreeMap<u64, PathBuf>,
}

/// An estimate: the lengths of the strings.
fn size_of(path: &Path, meta: &FileMeta) -> usize {
    path.as_os_str().len()
        + meta
            .tags
            .iter()
            .map(|t| {
                t.group0.len()
                    + t.group1.len()
                    + t.name.len()
                    + t.text.len()
                    + t.raw.as_ref().map_or(0, String::len)
            })
            .sum::<usize>()
}

impl Cache {
    pub fn new(limit: usize) -> Self {
        Self {
            limit,
            bytes: 0,
            tick: 0,
            entries: HashMap::new(),
            order: BTreeMap::new(),
        }
    }

    #[cfg(test)]
    pub fn bytes(&self) -> usize {
        self.bytes
    }

    /// An entry of another size or time is dropped.
    pub fn get(&mut self, path: &Path, stamp: Stamp) -> Option<Arc<FileMeta>> {
        if self.entries.get(path)?.stamp != stamp {
            self.remove(path);
            return None;
        }
        self.tick += 1;
        let entry = self.entries.get_mut(path)?;
        self.order.remove(&entry.used);
        entry.used = self.tick;
        self.order.insert(self.tick, path.to_path_buf());
        Some(entry.meta.clone())
    }

    pub fn insert(&mut self, path: &Path, stamp: Stamp, meta: Arc<FileMeta>) {
        self.remove(path);
        let bytes = size_of(path, &meta);
        if bytes > self.limit {
            return;
        }
        while self.bytes + bytes > self.limit {
            let Some((_, oldest)) = self.order.pop_first() else {
                break;
            };
            if let Some(e) = self.entries.remove(&oldest) {
                self.bytes -= e.bytes;
            }
        }
        self.tick += 1;
        self.bytes += bytes;
        self.order.insert(self.tick, path.to_path_buf());
        self.entries.insert(
            path.to_path_buf(),
            Entry {
                stamp,
                meta,
                bytes,
                used: self.tick,
            },
        );
    }

    fn remove(&mut self, path: &Path) {
        if let Some(e) = self.entries.remove(path) {
            self.order.remove(&e.used);
            self.bytes -= e.bytes;
        }
    }

    pub fn clear(&mut self) {
        self.entries.clear();
        self.order.clear();
        self.bytes = 0;
    }
}
