//! File metadata through the external program ExifTool, read only (design 083): finding
//! and starting it ([`locate`], [`run`]), parsing its hostile JSON, looking up
//! placeholder keys, making a value safe for a file name and caching what was read
//! ([`MetadataHub`]). No Tauri. ExifTool's output and the metadata are never logged.

mod args;
mod cache;
pub mod clean;
pub mod keys;
pub mod locate;
pub mod matcher;
pub mod parse;
pub mod run;
#[cfg(test)]
pub(crate) mod tests;

pub use locate::MetaTool;
pub use parse::{FileMeta, MetaState, MetaTag};
pub use run::ToolEnv;

use crate::error::{FsError, FsErrorCode};
use crate::mole::locate::known_dirs;
use crate::url_download::tools::{Found, ToolState};
use cache::{Cache, Stamp};
use keys::{MetaKey, MetaValue};
use matcher::CompiledTest;
use run::Running;
use serde::{Deserialize, Serialize};
use std::collections::HashMap;
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicBool, Ordering};
use std::sync::{Arc, Mutex, MutexGuard, PoisonError};

const CACHE_BYTES: usize = 48 * 1024 * 1024;

/// Delivers the current settings and folders for a run.
pub type EnvProvider = Arc<dyn Fn() -> ToolEnv + Send + Sync>;

/// The program that answered `-ver`: path, size and modification time of its file.
type ProgramKey = (PathBuf, Stamp);

struct State {
    cache: Cache,
    /// The last program that passed the version check.
    checked: Option<ProgramKey>,
    /// Counts the emptyings, so that a read of an old program stores nothing.
    generation: u64,
}

impl State {
    fn set_checked(&mut self, program: Option<ProgramKey>) {
        if program.is_none() || self.checked != program {
            self.cache.clear();
            self.generation += 1;
            self.checked = program;
        }
    }
}

/// What the job `metadata` tells about one file. `values` follows the requested keys,
/// `matches` the requested tests.
#[derive(Debug, Clone, PartialEq, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct MetaRow {
    pub path: String,
    pub state: MetaState,
    pub values: Vec<Option<MetaValue>>,
    pub matches: Vec<bool>,
}

impl MetaRow {
    pub fn new(path: &str, meta: &FileMeta, keys: &[MetaKey], tests: &[CompiledTest]) -> Self {
        Self {
            path: path.to_string(),
            state: meta.state,
            values: keys.iter().map(|k| keys::lookup(meta, k)).collect(),
            matches: tests.iter().map(|t| matcher::matches(meta, t)).collect(),
        }
    }
}

/// All tags of one file (`read_metadata`).
// built by a command of the desktop app
#[cfg_attr(not(feature = "desktop"), allow(dead_code))]
#[derive(Debug, Clone, PartialEq, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct MetaRecord {
    pub state: MetaState,
    pub tags: Vec<MetaTag>,
}

/// Who reads a single file: a new read ends the one still running for the same place.
#[derive(Debug, Clone, Copy, PartialEq, Eq, Hash, Deserialize)]
#[serde(rename_all = "camelCase")]
pub enum ReadSlot {
    Viewer,
    Quick,
    Properties,
    Rename,
}

/// The one way to ExifTool: nothing is started that was not checked as it is now.
pub struct MetadataHub {
    provider: EnvProvider,
    state: Mutex<State>,
    running: Running,
    /// The cancel flag of the last read of each slot.
    slots: Mutex<HashMap<ReadSlot, Arc<AtomicBool>>>,
}

fn stamp(path: &Path) -> Option<(Stamp, bool)> {
    let meta = std::fs::metadata(path).ok()?;
    Some(((meta.len(), meta.modified().ok()), meta.is_file()))
}

fn find(env: &ToolEnv) -> (Found, Option<ProgramKey>) {
    let setting = env.program.as_deref();
    let found = match setting.map(Path::to_str) {
        // not UTF-8: named, but nothing that can be used
        Some(None) => Found {
            path: None,
            configured: true,
        },
        other => locate::locate(other.flatten().unwrap_or(""), &env.path_dirs),
    };
    let key = found
        .path
        .as_ref()
        .and_then(|p| Some((p.clone(), stamp(p)?.0)));
    (found, key)
}

impl MetadataHub {
    pub fn new(provider: EnvProvider) -> Self {
        Self {
            provider,
            state: Mutex::new(State {
                cache: Cache::new(CACHE_BYTES),
                checked: None,
                generation: 0,
            }),
            running: Running::default(),
            slots: Mutex::default(),
        }
    }

    fn state(&self) -> MutexGuard<'_, State> {
        self.state.lock().unwrap_or_else(PoisonError::into_inner)
    }

    /// Asks the program for its version now (blocks).
    pub fn status(&self) -> MetaTool {
        let env = (self.provider)();
        let (found, key) = find(&env);
        let mut tool = locate::probe(&found, &env, &AtomicBool::new(false), &self.running);
        // a setting that names no program: the hint names it
        if tool.tool.configured && tool.tool.state == ToolState::Missing {
            tool.tool.path = env
                .program
                .as_ref()
                .map(|p| p.to_string_lossy().into_owned());
        }
        tool.can_install = locate::can_install(&tool.tool, std::env::consts::OS, &known_dirs());
        self.state()
            .set_checked(key.filter(|_| tool.tool.state == ToolState::Ok));
        tool
    }

    /// The environment with the checked program and the cache generation it belongs to;
    /// `None` when cancelled.
    fn ready(&self, cancel: &AtomicBool) -> Result<Option<(ToolEnv, u64)>, FsError> {
        let mut env = (self.provider)();
        let (found, key) = find(&env);
        let stopped = || cancel.load(Ordering::SeqCst) || self.running.is_closed();
        // the generation is taken under the same lock as the check it belongs to
        let known = {
            let mut state = self.state();
            let known = key.is_some() && state.checked == key;
            if !known {
                state.set_checked(None);
            }
            known.then_some(state.generation)
        };
        let generation = match known {
            Some(generation) => generation,
            None => {
                let tool = locate::probe(&found, &env, cancel, &self.running).tool;
                if stopped() {
                    return Ok(None);
                }
                let error = match tool.state {
                    ToolState::Ok => None,
                    ToolState::Missing => {
                        Some((FsErrorCode::MetadataToolMissing, "ExifTool was not found"))
                    }
                    ToolState::TooOld => Some((
                        FsErrorCode::MetadataToolTooOld,
                        "This version of ExifTool is too old",
                    )),
                    ToolState::Failed => Some((
                        FsErrorCode::MetadataFailed,
                        "ExifTool did not start or did not tell its version",
                    )),
                };
                if let Some((code, message)) = error {
                    return Err(FsError::new(code, message, None));
                }
                let mut state = self.state();
                state.set_checked(key);
                state.generation
            }
        };
        env.program = found.path;
        Ok(Some((env, generation)))
    }

    /// One entry per file, in order (blocks). An error only when the program is missing,
    /// too old or does not start. What a cancel left unread is `Skipped`.
    pub fn get(
        &self,
        files: &[PathBuf],
        cancel: &AtomicBool,
    ) -> Result<Vec<Arc<FileMeta>>, FsError> {
        let empty = |state| {
            Arc::new(FileMeta {
                state,
                tags: Vec::new(),
            })
        };
        let skipped = empty(MetaState::Skipped);
        let unreadable = empty(MetaState::Unreadable);
        let Some((env, generation)) = self.ready(cancel)? else {
            return Ok(vec![skipped; files.len()]);
        };
        let mut out = vec![skipped; files.len()];
        // what has to be read: place, path, and size and time from before reading
        let mut places = Vec::new();
        let mut paths = Vec::new();
        for (at, path) in files.iter().enumerate() {
            if run::line_of(path).is_none() {
                continue;
            }
            // a folder would make ExifTool read everything inside
            let Some((stamp, true)) = stamp(path) else {
                out[at] = unreadable.clone();
                continue;
            };
            match self.state().cache.get(path, stamp) {
                Some(meta) => out[at] = meta,
                None => {
                    places.push((at, stamp));
                    paths.push(path.clone());
                }
            }
        }
        if paths.is_empty() {
            return Ok(out);
        }
        let read = run::read(&env, &paths, cancel, &self.running)?;
        let mut state = self.state();
        for (((at, stamp), path), meta) in places.into_iter().zip(&paths).zip(read) {
            let meta = Arc::new(meta);
            if meta.state == MetaState::Ok && state.generation == generation {
                state.cache.insert(path, stamp, meta.clone());
            }
            out[at] = meta;
        }
        Ok(out)
    }

    /// Announces a read in `slot` and ends the one before. The flag is for [`Self::read_one`];
    /// the next `begin` in the slot sets it.
    pub fn begin(&self, slot: ReadSlot) -> Arc<AtomicBool> {
        let flag = Arc::new(AtomicBool::new(false));
        let mut slots = self.slots.lock().unwrap_or_else(PoisonError::into_inner);
        if let Some(before) = slots.insert(slot, flag.clone()) {
            before.store(true, Ordering::SeqCst);
        }
        flag
    }

    /// One file (blocks). An error when a newer read ended it.
    pub fn read_one(&self, file: &Path, cancel: &AtomicBool) -> Result<Arc<FileMeta>, FsError> {
        let meta = self.get(&[file.to_path_buf()], cancel)?.into_iter().next();
        let failed = |message| FsError::new(FsErrorCode::MetadataFailed, message, None);
        if cancel.load(Ordering::SeqCst) {
            return Err(failed("Cancelled by a newer request"));
        }
        meta.ok_or_else(|| failed("Nothing was read"))
    }

    /// Empties the cache; the program is checked again on the next use.
    pub fn clear(&self) {
        self.state().set_checked(None);
    }

    /// The end of the app: kills what reads and starts nothing more.
    pub fn shutdown(&self) {
        self.running.shutdown();
    }
}
