//! Job manager: ids, the serial queue, one thread per running job, the
//! current state of every job (for snapshots after a WebView reload) and the
//! event sink. The lock is never held during file I/O or while sending events.

use super::report::Reporter;
use super::{
    Control, Decision, DeleteMode, ItemError, JobEvent, JobInfo, JobSpec, JobState, Progress,
    RenameItem, Summary, Transfer, attributes, clean, copy, delete, duplicates, expect, extract,
    group, link, pack, remote_delete, rename, retry, search, shell, transfer,
};
use crate::dirsize::{self, DirSize};
use crate::error::{FsError, FsErrorCode};
use crate::fileops::check_danger_with;
use crate::paths::DangerCheck;
use crate::paths::validate_input_path;
use std::collections::VecDeque;
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicBool, Ordering};
use std::sync::{Arc, Condvar, Mutex, MutexGuard};
use std::thread;
use std::time::{Duration, Instant};

/// Receives every event (the command layer forwards them to the frontend).
pub type Sink = Arc<dyn Fn(&JobEvent) + Send + Sync>;

struct Entry {
    info: JobInfo,
    control: Arc<Control>,
    /// A serial job the user started at once ("Start now"): it ran past the queue,
    /// so its end must not free the serial slot.
    detached: bool,
    /// A retry (design 048): how it runs besides its visible spec.
    retry_extra: Option<Arc<retry::RetryExtra>>,
}

impl Entry {
    /// Runs outside the serial queue (by kind, or started at once).
    fn parallel(&self) -> bool {
        self.detached || self.info.spec.is_parallel()
    }
}

/// What [`JobManager::start_now`] did.
#[derive(Debug, Clone, PartialEq, Eq, serde::Serialize)]
#[serde(
    tag = "result",
    rename_all = "camelCase",
    rename_all_fields = "camelCase"
)]
pub enum StartNow {
    /// Left the queue and runs now, next to the other jobs.
    Started,
    /// Not (any more) waiting in the queue – nothing changed.
    NotQueued,
    /// Not started: these unfinished jobs touch the same paths (ask, then `force`).
    Overlap { with: Vec<String> },
}

#[derive(Default)]
struct Inner {
    jobs: Vec<Entry>,
    next_id: u64,
    serial_busy: bool,
    queue: VecDeque<String>,
    running: usize,
    /// Helper jobs removed when they finished (newest last) – for `wait_finished`.
    retired: VecDeque<JobInfo>,
}

/// Pauses whatever must let go of the given paths while a job changes them
/// (the folder watcher on Windows); the returned function undoes it.
pub type FsGuard = Arc<dyn Fn(&[PathBuf]) -> Box<dyn FnOnce() + Send> + Send + Sync>;

/// Finished helper jobs kept for `wait_finished` after their removal.
const RETIRED_KEPT: usize = 64;

pub struct JobManager {
    inner: Mutex<Inner>,
    changed: Condvar,
    sink: Sink,
    /// The user's home folder (moving or deleting it needs a second confirmation).
    home: Mutex<Option<PathBuf>>,
    /// Tests force the copy + delete path of a move (no second volume in CI).
    pub(crate) force_copy_on_move: AtomicBool,
    /// What the last rename jobs did (job id → pairs that undo it), newest last.
    undo_log: Mutex<VecDeque<(String, Vec<RenameItem>)>>,
    /// What failed tasks left undone (job id → retry plan), newest last (design 048).
    retry_log: retry::RetryLog,
    /// Programs, environment and presets of a download job (design 078 E-i) – set by the
    /// app, read when a job runs; without it yt-dlp counts as missing.
    download_env: Mutex<Option<super::download::EnvProvider>>,
    /// Mole (design 082): programs, last preview, which Mole job runs – set by the app;
    /// without it Mole counts as not supported.
    mole: Mutex<Option<Arc<crate::mole::MoleHub>>>,
    /// ExifTool (design 083) – set by the app; without it the program counts as missing.
    metadata: Mutex<Option<Arc<crate::metadata::MetadataHub>>>,
    /// The installation of ExifTool (design 083 E-a) – set by the app; without it
    /// nothing is installed.
    metadata_install: Mutex<Option<super::metadata::InstallSetup>>,
    /// One Homebrew run at a time: the installations of Mole and ExifTool and Mole's
    /// cleanup.
    brew: super::brew::BrewLock,
    fs_guard: Mutex<Option<FsGuard>>,
    /// Marks the folders a job writes into (the watcher holds their reloads; design 029 E8).
    target_guard: Mutex<Option<FsGuard>>,
    /// Trees of the disk-usage scans (design 033).
    disk_usage: Arc<crate::disk_usage::DiskUsageHub>,
}

/// Rename jobs that can be undone (design 007 E7).
pub const UNDO_LOG_SIZE: usize = 20;

impl JobManager {
    pub fn new(sink: Sink) -> Arc<Self> {
        Arc::new(Self {
            inner: Mutex::new(Inner::default()),
            changed: Condvar::new(),
            sink,
            home: Mutex::new(None),
            force_copy_on_move: AtomicBool::new(false),
            undo_log: Mutex::new(VecDeque::new()),
            retry_log: retry::RetryLog::default(),
            download_env: Mutex::new(None),
            mole: Mutex::new(None),
            metadata: Mutex::new(None),
            metadata_install: Mutex::new(None),
            brew: Default::default(),
            fs_guard: Mutex::new(None),
            target_guard: Mutex::new(None),
            disk_usage: Arc::default(),
        })
    }

    /// The disk-usage scans (design 033).
    pub fn disk_usage(&self) -> &Arc<crate::disk_usage::DiskUsageHub> {
        &self.disk_usage
    }

    pub fn set_home(&self, home: Option<PathBuf>) {
        *self.home.lock().unwrap_or_else(|e| e.into_inner()) = home;
    }

    /// Installs the guard called around jobs that move, rename or delete.
    /// Where download jobs get yt-dlp, its environment and the presets from (design 078).
    pub fn set_download_env(&self, provider: super::download::EnvProvider) {
        *self.download_env.lock().unwrap_or_else(|e| e.into_inner()) = Some(provider);
    }

    /// The hub of the metadata jobs (design 083).
    pub fn set_metadata_hub(&self, hub: Arc<crate::metadata::MetadataHub>) {
        *self.metadata.lock().unwrap_or_else(|e| e.into_inner()) = Some(hub);
    }

    /// What `metadataInstall` needs (design 083).
    pub fn set_metadata_install(&self, setup: super::metadata::InstallSetup) {
        *self
            .metadata_install
            .lock()
            .unwrap_or_else(|e| e.into_inner()) = Some(setup);
    }

    fn metadata_install(&self) -> Result<super::metadata::InstallSetup, FsError> {
        self.metadata_install
            .lock()
            .unwrap_or_else(|e| e.into_inner())
            .clone()
            .ok_or_else(crate::metadata::locate::unsupported)
    }

    /// The hub of the Mole jobs (design 082).
    pub fn set_mole(&self, hub: Arc<crate::mole::MoleHub>) {
        *self.mole.lock().unwrap_or_else(|e| e.into_inner()) = Some(hub);
    }

    fn mole_hub(&self) -> Result<Arc<crate::mole::MoleHub>, FsError> {
        self.mole
            .lock()
            .unwrap_or_else(|e| e.into_inner())
            .clone()
            .ok_or_else(|| {
                FsError::new(
                    FsErrorCode::MoleUnsupported,
                    "Mole is not available here",
                    None,
                )
            })
    }

    pub fn set_fs_guard(&self, guard: FsGuard) {
        *self.fs_guard.lock().unwrap_or_else(|e| e.into_inner()) = Some(guard);
    }

    /// Called with [`JobSpec::target_dirs`] when a job starts; the returned function runs when it ends.
    pub fn set_target_guard(&self, guard: FsGuard) {
        *self.target_guard.lock().unwrap_or_else(|e| e.into_inner()) = Some(guard);
    }

    fn lock(&self) -> MutexGuard<'_, Inner> {
        self.inner.lock().unwrap_or_else(|e| e.into_inner())
    }

    /// Validates the spec and queues (or starts) the job. Returns its id.
    pub fn start(self: &Arc<Self>, spec: JobSpec) -> Result<String, FsError> {
        self.start_with(spec, None)
    }

    /// [`start`](Self::start) with the retry plan's extra (design 048): the spec is
    /// validated like any other.
    fn start_with(
        self: &Arc<Self>,
        spec: JobSpec,
        retry_extra: Option<Arc<retry::RetryExtra>>,
    ) -> Result<String, FsError> {
        let home = self.home.lock().unwrap_or_else(|e| e.into_inner()).clone();
        let mut spec = spec;
        // Mole: an answer at once when it cannot start (busy, no preview, admin access);
        // the job itself decides again when it runs (design 082 E9/E11)
        if let Some(op) = spec.mole_op() {
            self.mole_hub()?.check(op)?;
        }
        if matches!(spec, JobSpec::MetadataInstall {}) {
            crate::metadata::locate::installable(self.metadata_install()?.os)?;
        }
        // a Mole cleanup touches Homebrew's cache and locks: never beside an installation
        if matches!(
            spec,
            JobSpec::MoleInstall {} | JobSpec::MoleClean {} | JobSpec::MetadataInstall {}
        ) {
            self.brew.check()?;
        }
        normalize(&mut spec)?;
        validate(&spec, home.as_deref())?;
        crate::access::check_job(&spec)?;
        let parallel = spec.is_parallel();
        let (id, run_now, info) = {
            let mut inner = self.lock();
            if let JobSpec::DirSize { ref path } = spec
                && let Some(existing) = inner.jobs.iter().find(|e| {
                    matches!(&e.info.spec, JobSpec::DirSize { path: p } if p == path)
                        && !e.info.state.is_finished()
                })
            {
                return Ok(existing.info.id.clone());
            }
            inner.next_id += 1;
            let id = format!("j{}", inner.next_id);
            let run_now = parallel || !inner.serial_busy;
            if !parallel {
                if run_now {
                    inner.serial_busy = true;
                } else {
                    inner.queue.push_back(id.clone());
                }
            }
            let info = JobInfo {
                id: id.clone(),
                spec,
                state: JobState::Queued,
                progress: Progress::default(),
                conflict: None,
                summary: None,
                pause_reason: None,
                undo_available: false,
                retry_available: false,
            };
            inner.jobs.push(Entry {
                info: info.clone(),
                control: Arc::new(Control::default()),
                detached: false,
                retry_extra,
            });
            (id, run_now, info)
        };
        (self.sink)(&JobEvent::Added {
            job: Box::new(info),
        });
        if run_now {
            self.spawn(id.clone());
        }
        Ok(id)
    }

    fn spawn(self: &Arc<Self>, id: String) {
        self.lock().running += 1;
        let me = self.clone();
        let spawned = thread::Builder::new().name(format!("fnf-job-{id}")).spawn({
            let id = id.clone();
            move || me.run(&id)
        });
        if spawned.is_err() {
            // no thread available: report the job as failed and keep the queue moving
            // (`finish` decrements `running`)
            let parallel = self.with_job(&id, Entry::parallel).unwrap_or(true);
            let summary = Summary {
                error: Some(FsError::new(
                    FsErrorCode::Io,
                    "Could not start a worker thread",
                    None,
                )),
                ..Summary::default()
            };
            self.finish(&id, JobState::Failed, summary, parallel, None, None);
        }
    }

    fn run(self: &Arc<Self>, id: &str) {
        let Some((spec, control, parallel, retry_extra)) = self.with_job(id, |e| {
            (
                e.info.spec.clone(),
                e.control.clone(),
                e.parallel(),
                e.retry_extra.clone(),
            )
        }) else {
            return;
        };
        let emit = |e: JobEvent| self.record(e);
        let home = self.home.lock().unwrap_or_else(|e| e.into_inner()).clone();
        // rename: the pairs that undo it – filled while it runs, kept after a panic
        let mut undo: Vec<RenameItem> = Vec::new();
        let is_rename = matches!(spec, JobSpec::Rename { .. });
        let work = || -> (JobState, Summary) {
            if control.is_cancelled() {
                (JobState::Cancelled, Summary::default())
            } else if let Err(e) = crate::access::check_job(&spec) {
                // it may have waited for hours: a folder on the way can be a link by now
                failed_with(e)
            } else if let Some(done) =
                self.run_retry(id, &spec, retry_extra.as_deref(), &control, &emit)
            {
                done
            } else if let JobSpec::Rename { items, undo_of } = &spec {
                let partial = undo_of.is_some();
                rename::run(
                    id,
                    items,
                    partial,
                    home.as_deref(),
                    &control,
                    &emit,
                    &mut undo,
                )
            } else {
                let (state, summary) = match &spec {
                    JobSpec::Copy {
                        sources,
                        target_dir,
                        options,
                        ..
                    } if has_remote(sources, Some(target_dir)) => match crate::remote::hub() {
                        Ok(hub) => transfer::run(
                            hub, id, sources, target_dir, options, false, &control, &emit,
                        ),
                        Err(e) => failed_with(e),
                    },
                    JobSpec::Move {
                        sources,
                        target_dir,
                        options,
                        expected,
                        ..
                    } if has_remote(sources, Some(target_dir)) => match crate::remote::hub() {
                        Ok(hub) => {
                            let (sources, skipped) =
                                remote_filter(hub, sources, expected, &control);
                            with_skipped(skipped, sources.len(), || {
                                transfer::run(
                                    hub, id, &sources, target_dir, options, true, &control, &emit,
                                )
                            })
                        }
                        Err(e) => failed_with(e),
                    },
                    JobSpec::Delete {
                        paths, expected, ..
                    } if has_remote(paths, None) => match crate::remote::hub() {
                        Ok(hub) => {
                            let (paths, skipped) = remote_filter(hub, paths, expected, &control);
                            let paths: Vec<crate::remote::RemotePath> = paths
                                .iter()
                                .filter_map(|p| crate::remote::RemotePath::parse(p).ok())
                                .collect();
                            with_skipped(skipped, paths.len(), || {
                                remote_delete::run(hub, id, &paths, &control, &emit)
                            })
                        }
                        Err(e) => failed_with(e),
                    },
                    JobSpec::Count { paths } if has_remote(paths, None) => {
                        run_remote_count(id, paths, &control, &emit)
                    }
                    JobSpec::DirSize { path } if crate::remote::is_remote(path) => {
                        run_remote_count(id, std::slice::from_ref(path), &control, &emit)
                    }
                    JobSpec::ViewEntry { path } if crate::remote::is_remote(path) => {
                        crate::remote::view::run_job(id, path, &control, &emit)
                    }
                    JobSpec::Copy {
                        sources,
                        target_dir,
                        options,
                        ..
                    } => {
                        let sources: Vec<PathBuf> = sources.iter().map(PathBuf::from).collect();
                        let target = PathBuf::from(target_dir);
                        let mode = copy::Mode::Copy;
                        copy::run(id, &sources, &target, options, mode, &control, &emit)
                    }
                    JobSpec::Move {
                        sources,
                        target_dir,
                        options,
                        expected,
                        ..
                    } => {
                        let sources: Vec<PathBuf> = sources.iter().map(PathBuf::from).collect();
                        // what changed since the panel listed it stays where it is (design 030 E5)
                        let (sources, skipped) = expect::filter(
                            id,
                            sources,
                            expected,
                            &|| control.is_cancelled(),
                            &emit,
                        );
                        let target = PathBuf::from(target_dir);
                        let mode = copy::Mode::Move {
                            force_copy: self.force_copy_on_move.load(Ordering::SeqCst),
                        };
                        with_skipped(skipped, sources.len(), || {
                            copy::run(id, &sources, &target, options, mode, &control, &emit)
                        })
                    }
                    JobSpec::Delete {
                        paths,
                        mode,
                        expected,
                        ..
                    } => {
                        let paths: Vec<PathBuf> = paths.iter().map(PathBuf::from).collect();
                        let (paths, skipped) =
                            expect::filter(id, paths, expected, &|| control.is_cancelled(), &emit);
                        with_skipped(skipped, paths.len(), || {
                            delete::run(id, &paths, *mode, &control, &emit)
                        })
                    }
                    JobSpec::Group {
                        root,
                        subdir,
                        items,
                        transfer,
                        options,
                    } => {
                        let force_copy = self.force_copy_on_move.load(Ordering::SeqCst);
                        let root = PathBuf::from(root);
                        group::run(
                            id,
                            &root,
                            subdir.as_deref(),
                            items,
                            *transfer,
                            options,
                            force_copy,
                            &control,
                            &emit,
                        )
                    }
                    JobSpec::Clean {
                        roots,
                        items,
                        mode,
                        options,
                    } => {
                        let roots: Vec<PathBuf> = roots.iter().map(PathBuf::from).collect();
                        clean::run(
                            id,
                            &roots,
                            items,
                            *mode,
                            options,
                            home.as_deref(),
                            &control,
                            &emit,
                        )
                    }
                    JobSpec::Search { criteria } => {
                        let hub = self
                            .metadata
                            .lock()
                            .unwrap_or_else(|e| e.into_inner())
                            .clone();
                        search::run(id, criteria, hub.as_deref(), &control, &emit)
                    }
                    JobSpec::Compare {
                        left,
                        right,
                        options,
                    } => super::compare::run(
                        id,
                        &PathBuf::from(left),
                        &PathBuf::from(right),
                        options,
                        &control,
                        &emit,
                    ),
                    JobSpec::Sync {
                        left,
                        right,
                        ops,
                        delete_mode,
                    } => super::sync::run(
                        id,
                        &PathBuf::from(left),
                        &PathBuf::from(right),
                        ops,
                        *delete_mode,
                        &control,
                        &emit,
                    ),
                    JobSpec::Extract {
                        archive,
                        entries,
                        target_dir,
                        into_subfolder,
                        options,
                    } => extract::run(
                        id,
                        &PathBuf::from(archive),
                        entries,
                        &PathBuf::from(target_dir),
                        *into_subfolder,
                        options,
                        &control,
                        &emit,
                    ),
                    JobSpec::Pack {
                        sources,
                        target_dir,
                        name,
                        format,
                        level,
                        password,
                    } => {
                        let sources: Vec<PathBuf> = sources.iter().map(PathBuf::from).collect();
                        pack::run(
                            id,
                            &sources,
                            &PathBuf::from(target_dir),
                            name,
                            *format,
                            *level,
                            password.as_ref(),
                            &control,
                            &emit,
                        )
                    }
                    JobSpec::ViewEntry { path } => {
                        crate::archive::view::run_job(id, &PathBuf::from(path), &control, &emit)
                    }
                    JobSpec::ArchiveAdd {
                        sources,
                        target_dir,
                        options,
                        move_sources,
                    } => super::archive_write::run(
                        id,
                        super::archive_write::Op::Add {
                            sources,
                            target_dir,
                            options,
                            move_sources: *move_sources,
                        },
                        &control,
                        &emit,
                    ),
                    JobSpec::ArchiveDelete { paths } => super::archive_write::run(
                        id,
                        super::archive_write::Op::Delete { paths },
                        &control,
                        &emit,
                    ),
                    JobSpec::ArchiveMkdir { parent, name } => super::archive_write::run(
                        id,
                        super::archive_write::Op::Mkdir { parent, name },
                        &control,
                        &emit,
                    ),
                    JobSpec::Duplicates { criteria } => {
                        duplicates::run(id, criteria, &control, &emit)
                    }
                    JobSpec::Dedupe {
                        groups,
                        action,
                        target_dir,
                        verify,
                        threshold,
                        ..
                    } => super::dedupe::run(
                        id,
                        groups,
                        *action,
                        target_dir.as_deref().map(std::path::Path::new),
                        *verify,
                        *threshold,
                        &control,
                        &emit,
                    ),
                    JobSpec::Checksum {
                        paths,
                        base_dir,
                        algo,
                        output,
                    } => {
                        let paths: Vec<PathBuf> = paths.iter().map(PathBuf::from).collect();
                        super::checksum::run_create(
                            id,
                            &paths,
                            &PathBuf::from(base_dir),
                            *algo,
                            output,
                            &control,
                            &emit,
                        )
                    }
                    JobSpec::VerifyChecksums { file } => {
                        super::checksum::run_verify(id, &PathBuf::from(file), &control, &emit)
                    }
                    JobSpec::Link {
                        sources,
                        target_dir,
                        options,
                    } => {
                        let sources: Vec<PathBuf> = sources.iter().map(PathBuf::from).collect();
                        let target = PathBuf::from(target_dir);
                        link::run(id, &sources, &target, options, &control, &emit)
                    }
                    JobSpec::Count { paths } => {
                        let paths: Vec<PathBuf> = paths.iter().map(PathBuf::from).collect();
                        run_count(id, &paths, &control, &emit)
                    }
                    JobSpec::DirSize { path } => {
                        run_dir_size(id, &PathBuf::from(path), &control, &emit)
                    }
                    JobSpec::DiskUsage {
                        roots,
                        volume,
                        rescan,
                        options,
                    } => super::disk_usage::run(
                        id,
                        roots,
                        *volume,
                        rescan.as_ref(),
                        options,
                        &self.disk_usage,
                        &control,
                        &emit,
                    ),
                    JobSpec::Metadata { paths, keys, tests } => {
                        let hub = self
                            .metadata
                            .lock()
                            .unwrap_or_else(|e| e.into_inner())
                            .clone();
                        super::metadata::run(
                            id,
                            paths,
                            keys,
                            tests,
                            hub.as_deref(),
                            &control,
                            &emit,
                        )
                    }
                    JobSpec::Simulate { items, item_ms } => {
                        run_simulate(id, *items, *item_ms, &control, &emit)
                    }
                    JobSpec::Shell {
                        cwd,
                        command,
                        launch,
                    } => shell::run(id, cwd, command, launch, &control, &emit),
                    JobSpec::Attributes {
                        paths,
                        change,
                        recursive,
                        apply_to,
                    } => {
                        let paths: Vec<PathBuf> = paths.iter().map(PathBuf::from).collect();
                        attributes::run(id, &paths, change, *recursive, *apply_to, &control, &emit)
                    }
                    JobSpec::Download {
                        urls,
                        target_dir,
                        options,
                    } => {
                        let provider = self
                            .download_env
                            .lock()
                            .unwrap_or_else(|e| e.into_inner())
                            .clone();
                        // blocks for the first read of the login shell (design 061)
                        let env = provider.map(|p| p()).unwrap_or_default();
                        super::download::run(id, urls, target_dir, options, &env, &control, &emit)
                    }
                    JobSpec::FetchImage { url, target_dir } => super::fetch_image::run(
                        id,
                        url,
                        target_dir,
                        &super::fetch_image::Limits::default(),
                        &control,
                        &emit,
                    ),
                    JobSpec::MolePreview {} | JobSpec::MoleClean {} | JobSpec::MoleInstall {} => {
                        match (spec.mole_op(), self.mole_hub()) {
                            (Some(op), Ok(hub)) => {
                                super::mole::run(id, op, &hub, &self.brew, &control, &emit)
                            }
                            (_, Err(e)) => (
                                JobState::Failed,
                                Summary {
                                    error: Some(e),
                                    ..Summary::default()
                                },
                            ),
                            (None, _) => unreachable!("a Mole spec has an op"),
                        }
                    }
                    JobSpec::MetadataInstall {} => match self.metadata_install() {
                        Ok(setup) => {
                            let hub = self
                                .metadata
                                .lock()
                                .unwrap_or_else(|e| e.into_inner())
                                .clone();
                            // blocks for the first read of the login shell (design 061)
                            let env = (setup.env)();
                            super::metadata::install(
                                id,
                                &env,
                                &self.brew,
                                hub.as_deref(),
                                &control,
                                &emit,
                            )
                        }
                        Err(e) => (
                            JobState::Failed,
                            Summary {
                                error: Some(e),
                                ..Summary::default()
                            },
                        ),
                    },
                    JobSpec::Rename { .. } => unreachable!("handled above"),
                };
                (state, summary)
            }
        };
        let changed = spec.changed_paths();
        let guard = self
            .fs_guard
            .lock()
            .unwrap_or_else(|e| e.into_inner())
            .clone();
        let release = guard
            .filter(|_| !changed.is_empty() && !control.is_cancelled())
            .map(|g| g(&changed));
        let targets = spec.target_dirs();
        let target_guard = self
            .target_guard
            .lock()
            .unwrap_or_else(|e| e.into_inner())
            .clone();
        let release_targets = target_guard
            .filter(|_| !targets.is_empty() && !control.is_cancelled())
            .map(|g| g(&targets));
        // a panic (a bug, or inside a crate such as `trash`) must not leave the job
        // "running" forever and block the serial queue
        let result = std::panic::catch_unwind(std::panic::AssertUnwindSafe(work));
        if let Some(release) = release {
            release();
        }
        if let Some(release) = release_targets {
            release();
        }
        let (state, summary) = result.unwrap_or_else(|_| {
            (
                JobState::Failed,
                Summary {
                    error: Some(FsError::new(
                        FsErrorCode::Io,
                        "The task stopped because of an internal error",
                        None,
                    )),
                    ..Summary::default()
                },
            )
        });
        // what is left to retry – the runners' notes plus the error list (design 048)
        let plan = retry::build(&spec, state, &summary, control.retry.take());
        self.finish(
            id,
            state,
            summary,
            parallel,
            is_rename.then_some(undo),
            plan,
        );
    }

    /// Runs a retry whose extra changes how it runs (design 048); `None` = run the spec
    /// as usual.
    fn run_retry(
        &self,
        id: &str,
        spec: &JobSpec,
        extra: Option<&retry::RetryExtra>,
        control: &Control,
        emit: &(dyn Fn(JobEvent) + Send + Sync),
    ) -> Option<(JobState, Summary)> {
        let extra = extra?;
        Some(match (extra, spec) {
            (
                retry::RetryExtra::Pairs {
                    root,
                    pairs,
                    cleanup,
                },
                JobSpec::Copy { options, .. } | JobSpec::Move { options, .. },
            ) => {
                let moving = matches!(spec, JobSpec::Move { .. });
                let remote = matches!(root, transfer::Loc::Remote(_))
                    || pairs
                        .iter()
                        .any(|p| matches!(p.src, transfer::Loc::Remote(_)));
                if remote {
                    match crate::remote::hub() {
                        Ok(hub) => transfer::run_retry(
                            hub, id, root, pairs, cleanup, options, moving, control, emit,
                        ),
                        Err(e) => failed_with(e),
                    }
                } else {
                    let transfer::Loc::Local(root) = root else {
                        return None;
                    };
                    let mode = if moving {
                        copy::Mode::Move {
                            force_copy: self.force_copy_on_move.load(Ordering::SeqCst),
                        }
                    } else {
                        copy::Mode::Copy
                    };
                    copy::run_retry(id, root, pairs, cleanup, options, mode, control, emit)
                }
            }
            (retry::RetryExtra::Cleanup { dirs, guard }, JobSpec::Delete { .. }) => {
                // failed folders that changed since the first run stay (review 048 #4)
                let changed = retry::changed_dirs(guard);
                for e in &changed {
                    emit(JobEvent::ItemFailed {
                        id: id.to_string(),
                        error: e.clone(),
                    });
                }
                let mut spec = spec.clone();
                if let JobSpec::Delete { paths, .. } = &mut spec {
                    paths.retain(|p| !changed.iter().any(|e| &e.path == p));
                }
                let left = match &spec {
                    JobSpec::Delete { paths, .. } => paths.len(),
                    _ => 0,
                };
                // the failed entries as a normal delete, then their emptied folders
                let (state, summary) = with_skipped(changed, left, || {
                    self.run_plain_delete(id, &spec, control, emit)
                        .unwrap_or_else(|| (JobState::Done, Summary::default()))
                });
                if state != JobState::Cancelled {
                    let hub = crate::remote::hub().ok();
                    let (changed, left) = retry::remove_empty_dirs(dirs, hub);
                    if !changed.is_empty() {
                        emit(JobEvent::DirsChanged { dirs: changed });
                    }
                    if summary.items_failed > 0 {
                        control.retry.cleanup(left);
                    }
                } else {
                    control.retry.cleanup(dirs.clone());
                }
                (state, summary)
            }
            (
                retry::RetryExtra::ExtractOnly { inner },
                JobSpec::Extract {
                    archive,
                    entries,
                    target_dir,
                    into_subfolder,
                    options,
                },
            ) => extract::run_only(
                id,
                &PathBuf::from(archive),
                entries,
                &PathBuf::from(target_dir),
                *into_subfolder,
                options,
                Some(inner),
                control,
                emit,
            ),
            _ => return None,
        })
    }

    /// A delete (local or server) with the expected-filter, as `run` does it.
    fn run_plain_delete(
        &self,
        id: &str,
        spec: &JobSpec,
        control: &Control,
        emit: &(dyn Fn(JobEvent) + Send + Sync),
    ) -> Option<(JobState, Summary)> {
        let JobSpec::Delete {
            paths,
            mode,
            expected,
            ..
        } = spec
        else {
            return None;
        };
        if has_remote(paths, None) {
            return Some(match crate::remote::hub() {
                Ok(hub) => {
                    let (paths, skipped) = remote_filter(hub, paths, expected, control);
                    let paths: Vec<crate::remote::RemotePath> = paths
                        .iter()
                        .filter_map(|p| crate::remote::RemotePath::parse(p).ok())
                        .collect();
                    with_skipped(skipped, paths.len(), || {
                        remote_delete::run(hub, id, &paths, control, emit)
                    })
                }
                Err(e) => failed_with(e),
            });
        }
        let paths: Vec<PathBuf> = paths.iter().map(PathBuf::from).collect();
        let (paths, skipped) =
            expect::filter(id, paths, expected, &|| control.is_cancelled(), emit);
        Some(with_skipped(skipped, paths.len(), || {
            delete::run(id, &paths, *mode, control, emit)
        }))
    }

    /// Records the final state and starts the next queued serial job. `parallel`
    /// comes from the spec (the entry may already be removed by `clear_finished`).
    fn finish(
        self: &Arc<Self>,
        id: &str,
        state: JobState,
        summary: Summary,
        parallel: bool,
        undo: Option<Vec<RenameItem>>,
        retry: Option<retry::RetryPlan>,
    ) {
        // before "finished": whoever waits for the job sees whether it can be undone
        if let Some(pairs) = undo.filter(|p| !p.is_empty()) {
            self.remember_undo(id, pairs);
        }
        if let Some(plan) = retry {
            self.remember_retry(id, plan);
        }
        self.record(JobEvent::Finished {
            id: id.to_string(),
            state,
            summary: Box::new(summary),
        });
        let (next, retired) = {
            let mut inner = self.lock();
            inner.running = inner.running.saturating_sub(1);
            // helper jobs (search, count, folder size) leave the list once their end
            // was reported – the list does not grow with every search (review 009 #10)
            let retired = inner
                .jobs
                .iter()
                .position(|e| e.info.id == id && e.info.spec.is_helper())
                .map(|i| inner.jobs.remove(i).info);
            if let Some(info) = &retired {
                if inner.retired.len() >= RETIRED_KEPT {
                    inner.retired.pop_front();
                }
                inner.retired.push_back(info.clone());
            }
            let mut next = None;
            if !parallel {
                inner.serial_busy = false;
                if let Some(n) = inner.queue.pop_front() {
                    inner.serial_busy = true;
                    next = Some(n);
                }
            }
            self.changed.notify_all();
            (next, retired.is_some())
        };
        if retired {
            (self.sink)(&JobEvent::Removed {
                ids: vec![id.to_string()],
            });
        }
        if let Some(n) = next {
            self.spawn(n);
        }
    }

    /// Updates the stored job info from an event, then forwards it. State
    /// changes are checked under the lock: a finished job keeps its final state,
    /// and "running" while the user paused becomes "paused".
    fn record(&self, event: JobEvent) {
        let forward = {
            let mut inner = self.lock();
            fn find<'a>(inner: &'a mut Inner, id: &str) -> Option<&'a mut Entry> {
                inner.jobs.iter_mut().find(|e| e.info.id == id)
            }
            let forward = match event {
                JobEvent::State { id, state } => match find(&mut inner, &id) {
                    Some(e) if e.info.state.is_finished() => None,
                    Some(e) => {
                        let state = if state == JobState::Running && e.control.is_paused() {
                            JobState::Paused
                        } else {
                            state
                        };
                        e.info.state = state;
                        if state != JobState::WaitingForDecision {
                            e.info.conflict = None;
                        }
                        if state != JobState::Paused {
                            e.info.pause_reason = None;
                        }
                        Some(JobEvent::State { id, state })
                    }
                    None => Some(JobEvent::State { id, state }),
                },
                JobEvent::Progress {
                    ref id,
                    ref progress,
                } => {
                    if let Some(e) = find(&mut inner, id) {
                        e.info.progress = progress.clone();
                    }
                    Some(event)
                }
                JobEvent::Conflict {
                    ref id,
                    ref conflict,
                } => {
                    if let Some(e) = find(&mut inner, id) {
                        e.info.conflict = Some(conflict.clone());
                    }
                    Some(event)
                }
                JobEvent::ItemFailed { ref id, ref error } => {
                    if error.error.code == FsErrorCode::DiskFull
                        && let Some(e) = find(&mut inner, id)
                    {
                        e.info.pause_reason = Some(error.error.clone());
                    }
                    Some(event)
                }
                JobEvent::Finished {
                    ref id,
                    state,
                    ref summary,
                } => {
                    if let Some(e) = find(&mut inner, id) {
                        e.info.state = state;
                        e.info.summary = Some(summary.as_ref().clone());
                        e.info.conflict = None;
                        e.info.pause_reason = None;
                        e.info.progress.current = None;
                    }
                    Some(event)
                }
                other => Some(other),
            };
            self.changed.notify_all();
            forward
        };
        if let Some(event) = forward {
            (self.sink)(&event);
        }
    }

    /// Stores the pairs that undo a finished rename job (the oldest drops out).
    fn remember_undo(&self, id: &str, pairs: Vec<RenameItem>) {
        let dropped = {
            let mut log = self.undo_log.lock().unwrap_or_else(|e| e.into_inner());
            log.push_back((id.to_string(), pairs));
            let mut dropped = Vec::new();
            while log.len() > UNDO_LOG_SIZE {
                if let Some((old, _)) = log.pop_front() {
                    dropped.push(old);
                }
            }
            dropped
        };
        self.set_undo_available(id, true);
        for old in dropped {
            self.set_undo_available(&old, false);
        }
    }

    fn set_undo_available(&self, id: &str, available: bool) {
        {
            let mut inner = self.lock();
            if let Some(e) = inner.jobs.iter_mut().find(|e| e.info.id == id) {
                e.info.undo_available = available;
            }
        }
        (self.sink)(&JobEvent::UndoAvailable {
            id: id.to_string(),
            available,
        });
    }

    /// Undoes a rename job (`None` = the last one) with a new rename job of the
    /// reversed pairs; returns its id. Entries changed since then fail one by one.
    pub fn undo_rename(self: &Arc<Self>, id: Option<&str>) -> Result<String, FsError> {
        let (job, pairs) = {
            let mut log = self.undo_log.lock().unwrap_or_else(|e| e.into_inner());
            let pos = match id {
                Some(id) => log.iter().position(|(j, _)| j == id),
                None => log.len().checked_sub(1),
            };
            pos.and_then(|p| log.remove(p)).ok_or_else(|| {
                FsError::new(
                    FsErrorCode::UndoUnavailable,
                    "There is no rename to undo",
                    None,
                )
            })?
        };
        let spec = JobSpec::Rename {
            // reversed: the last rename is undone first
            items: pairs.iter().rev().cloned().collect(),
            undo_of: Some(job.clone()),
        };
        match self.start(spec) {
            Ok(new_id) => {
                self.set_undo_available(&job, false);
                Ok(new_id)
            }
            Err(e) => {
                let mut log = self.undo_log.lock().unwrap_or_else(|e| e.into_inner());
                log.push_back((job, pairs));
                Err(e)
            }
        }
    }

    /// Stores the retry plan of a finished task (the oldest drops out).
    fn remember_retry(&self, id: &str, plan: retry::RetryPlan) {
        let dropped = self.retry_log.push(id, plan);
        self.set_retry_available(id, true);
        for old in dropped {
            self.set_retry_available(&old, false);
        }
    }

    /// Tests: stores a plan built by [`retry::build`] for a finished job.
    #[cfg(test)]
    pub(crate) fn remember_retry_for_tests(&self, id: &str, plan: retry::RetryPlan) {
        self.remember_retry(id, plan);
    }

    fn set_retry_available(&self, id: &str, available: bool) {
        {
            let mut inner = self.lock();
            if let Some(e) = inner.jobs.iter_mut().find(|e| e.info.id == id) {
                e.info.retry_available = available;
            }
        }
        (self.sink)(&JobEvent::RetryAvailable {
            id: id.to_string(),
            available,
        });
    }

    /// Retries a failed task (design 048): the whole task when it failed, only what
    /// failed when it ended with errors. Returns the id of the new task; the old one
    /// keeps its row but can no longer be retried (E1). A second call fails with
    /// `retry_unavailable`.
    pub fn retry_job(self: &Arc<Self>, id: &str) -> Result<String, FsError> {
        let plan = self.retry_log.take(id).ok_or_else(|| {
            FsError::new(
                FsErrorCode::RetryUnavailable,
                "This task cannot be retried",
                None,
            )
        })?;
        match self.start_with(plan.spec.clone(), plan.extra.clone()) {
            Ok(new_id) => {
                self.set_retry_available(id, false);
                Ok(new_id)
            }
            Err(e) => {
                self.retry_log.put_back(id, plan);
                Err(e)
            }
        }
    }

    fn with_job<T>(&self, id: &str, f: impl FnOnce(&Entry) -> T) -> Option<T> {
        self.lock().jobs.iter().find(|e| e.info.id == id).map(f)
    }

    /// Starts a job waiting in the serial queue at once, next to the running ones
    /// (Tasks → "Start now"). Unless `force`, it first looks for unfinished jobs
    /// that touch the same paths (one path inside or equal to the other) and only
    /// reports them – the frontend asks and calls again with `force`.
    pub fn start_now(self: &Arc<Self>, id: &str, force: bool) -> StartNow {
        let left_waiting = {
            let mut inner = self.lock();
            let Some(pos) = inner.queue.iter().position(|q| q == id) else {
                return StartNow::NotQueued;
            };
            let Some(mine) = inner
                .jobs
                .iter()
                .find(|e| e.info.id == id)
                .map(|e| e.info.spec.touched_paths())
            else {
                return StartNow::NotQueued;
            };
            if !force {
                let with: Vec<String> = inner
                    .jobs
                    .iter()
                    .filter(|e| {
                        e.info.id != id
                            && !e.info.state.is_finished()
                            && !e.info.spec.is_helper()
                            && paths_overlap(&mine, &e.info.spec.touched_paths())
                    })
                    .map(|e| e.info.id.clone())
                    .collect();
                if !with.is_empty() {
                    return StartNow::Overlap { with };
                }
            }
            inner.queue.remove(pos);
            let mut left_waiting = false;
            if let Some(e) = inner.jobs.iter_mut().find(|e| e.info.id == id) {
                e.detached = true;
                // not "waiting" any more: its first own event can be late (checks on a slow drive)
                if e.info.state == JobState::Queued {
                    e.info.state = JobState::Planning;
                    left_waiting = true;
                }
            }
            left_waiting
        };
        if left_waiting {
            (self.sink)(&JobEvent::State {
                id: id.to_string(),
                state: JobState::Planning,
            });
        }
        self.spawn(id.to_string());
        StartNow::Started
    }

    pub fn cancel(self: &Arc<Self>, id: &str) {
        let queued = {
            let mut inner = self.lock();
            let pos = inner.queue.iter().position(|q| q == id);
            if let Some(p) = pos {
                inner.queue.remove(p);
            }
            if let Some(e) = inner.jobs.iter().find(|e| e.info.id == id) {
                e.control.cancel();
            }
            pos.is_some()
        };
        if queued {
            // never started: finish it here (the running count was never increased)
            self.record(JobEvent::Finished {
                id: id.to_string(),
                state: JobState::Cancelled,
                summary: Box::default(),
            });
        }
    }

    /// Pauses a job. Only a queued, planning or running job shows "paused" at
    /// once; a job waiting for an answer keeps its question and pauses after it.
    pub fn pause(&self, id: &str) {
        let forward = {
            let mut inner = self.lock();
            let Some(e) = inner.jobs.iter_mut().find(|e| e.info.id == id) else {
                return;
            };
            if e.info.state.is_finished() {
                return;
            }
            // a paused download keeps its connections open until the server drops them
            // (design 078 E-e): no pause for this kind – none for Mole (design 082 E9) and
            // none for reading metadata or installing ExifTool (design 083): a stopped brew
            // would keep its own locks. A picture from a browser (design 088) is a download too
            if matches!(
                e.info.spec,
                JobSpec::Download { .. }
                    | JobSpec::FetchImage { .. }
                    | JobSpec::Metadata { .. }
                    | JobSpec::MetadataInstall {}
            ) || e.info.spec.mole_op().is_some()
            {
                return;
            }
            e.control.set_paused(true);
            if matches!(
                e.info.state,
                JobState::Running | JobState::Planning | JobState::Queued
            ) {
                e.info.state = JobState::Paused;
                Some(JobEvent::State {
                    id: id.to_string(),
                    state: JobState::Paused,
                })
            } else {
                None
            }
        };
        if let Some(event) = forward {
            (self.sink)(&event);
        }
    }

    pub fn resume(&self, id: &str) {
        let forward = {
            let mut inner = self.lock();
            // paused while it waited: it still waits (not "running" in the queue)
            let waiting = inner.queue.iter().any(|q| q == id);
            let Some(e) = inner.jobs.iter_mut().find(|e| e.info.id == id) else {
                return;
            };
            e.control.set_paused(false);
            if e.info.state == JobState::Paused {
                let state = if waiting {
                    JobState::Queued
                } else {
                    JobState::Running
                };
                e.info.state = state;
                e.info.pause_reason = None;
                Some(JobEvent::State {
                    id: id.to_string(),
                    state,
                })
            } else {
                None
            }
        };
        if let Some(event) = forward {
            (self.sink)(&event);
        }
    }

    /// Passes the answer to the job – only once per conflict (a second click on
    /// another button must not replace the first answer).
    pub fn resolve_conflict(
        &self,
        id: &str,
        conflict_id: u64,
        decision: Decision,
        apply_to_all: bool,
    ) {
        let control = {
            let mut inner = self.lock();
            let Some(entry) = inner.jobs.iter_mut().find(|e| e.info.id == id) else {
                return;
            };
            if entry.info.conflict.as_ref().map(|c| c.conflict_id) != Some(conflict_id) {
                return;
            }
            entry.info.conflict = None;
            entry.control.clone()
        };
        control.answer(conflict_id, decision, apply_to_all);
    }

    pub fn list(&self) -> Vec<JobInfo> {
        self.lock().jobs.iter().map(|e| e.info.clone()).collect()
    }

    /// Removes finished jobs from the list.
    pub fn clear_finished(&self) {
        let ids: Vec<String> = {
            let mut inner = self.lock();
            let ids = inner
                .jobs
                .iter()
                .filter(|e| e.info.state.is_finished())
                .map(|e| e.info.id.clone())
                .collect();
            inner.jobs.retain(|e| !e.info.state.is_finished());
            ids
        };
        self.retry_log.forget(&ids);
        if !ids.is_empty() {
            (self.sink)(&JobEvent::Removed { ids });
        }
    }

    /// Jobs not finished yet (queued, running, paused, waiting), without helper
    /// jobs (folder size, count, search – quitting needs no confirmation for them).
    pub fn active_count(&self) -> usize {
        self.lock()
            .jobs
            .iter()
            .filter(|e| !e.info.state.is_finished() && !e.info.spec.is_helper())
            .count()
    }

    pub fn cancel_all(self: &Arc<Self>) {
        let ids: Vec<String> = self
            .lock()
            .jobs
            .iter()
            .filter(|e| !e.info.state.is_finished())
            .map(|e| e.info.id.clone())
            .collect();
        for id in ids {
            self.cancel(&id);
        }
    }

    /// Asks the frontend to confirm quitting while jobs run.
    pub fn request_quit(&self) {
        let running = self.active_count();
        (self.sink)(&JobEvent::QuitRequested { running });
    }

    /// Waits until no job thread runs (e.g. after `cancel_all`). `false` on timeout.
    pub fn wait_idle(&self, timeout: Duration) -> bool {
        let deadline = Instant::now() + timeout;
        let mut inner = self.lock();
        while inner.running > 0 || !inner.queue.is_empty() {
            let left = deadline.saturating_duration_since(Instant::now());
            if left.is_zero() {
                return false;
            }
            inner = self
                .changed
                .wait_timeout(inner, left)
                .unwrap_or_else(|e| e.into_inner())
                .0;
        }
        true
    }

    /// Waits for a job to finish (tests and quitting). `None` on timeout or unknown id.
    pub fn wait_finished(&self, id: &str, timeout: Duration) -> Option<JobInfo> {
        let deadline = Instant::now() + timeout;
        let mut inner = self.lock();
        loop {
            let info = inner
                .jobs
                .iter()
                .find(|e| e.info.id == id)
                .map(|e| e.info.clone())
                .or_else(|| inner.retired.iter().find(|j| j.id == id).cloned())?;
            if info.state.is_finished() {
                return Some(info);
            }
            let left = deadline.saturating_duration_since(Instant::now());
            if left.is_zero() {
                return None;
            }
            inner = self
                .changed
                .wait_timeout(inner, left)
                .unwrap_or_else(|e| e.into_inner())
                .0;
        }
    }
}

/// One path of `a` equals one of `b` or lies inside it (or the other way round),
/// compared by components and without case (macOS and Windows ignore it) – a
/// question too many rather than two jobs in the same files.
fn paths_overlap(a: &[String], b: &[String]) -> bool {
    let low = |ps: &[String]| -> Vec<PathBuf> {
        ps.iter().map(|p| PathBuf::from(p.to_lowercase())).collect()
    };
    let (a, b) = (low(a), low(b));
    a.iter()
        .any(|x| b.iter().any(|y| x.starts_with(y) || y.starts_with(x)))
}

/// Replaces every path of a job by its validated form (external review #1):
/// no `..` (refused), no `.`, no trailing separator. `validate` checks these
/// paths and the job works on exactly them – the raw `link/` would make the
/// system follow the link the check saw as a link, `x/link/..` would lead
/// physically somewhere else than the danger check looked. Search and
/// duplicates check their roots themselves (they only read).
fn normalize(spec: &mut JobSpec) -> Result<(), FsError> {
    fn one(p: &mut String) -> Result<(), FsError> {
        let v = crate::paths::validate_job_path(p)?;
        *p = v.to_string_lossy().into_owned(); // from a String: stays exact
        Ok(())
    }
    fn all<'a>(ps: impl IntoIterator<Item = &'a mut String>) -> Result<(), FsError> {
        ps.into_iter().try_for_each(one)
    }
    /// Local or server path (design 034): server paths are parsed and written back.
    fn any(p: &mut String) -> Result<(), FsError> {
        if crate::remote::is_remote(p) {
            *p = crate::remote::RemotePath::parse(p)?.to_string();
            Ok(())
        } else {
            one(p)
        }
    }
    fn all_any<'a>(ps: impl IntoIterator<Item = &'a mut String>) -> Result<(), FsError> {
        ps.into_iter().try_for_each(any)
    }
    match spec {
        JobSpec::Copy {
            sources,
            target_dir,
            ..
        } => {
            all_any(sources.iter_mut())?;
            any(target_dir)
        }
        JobSpec::Pack {
            sources,
            target_dir,
            ..
        }
        | JobSpec::Link {
            sources,
            target_dir,
            ..
        } => {
            all(sources.iter_mut())?;
            one(target_dir)
        }
        JobSpec::Move {
            sources,
            target_dir,
            expected,
            ..
        } => {
            all_any(sources.iter_mut())?;
            all_any(expected.iter_mut().map(|e| &mut e.path))?;
            any(target_dir)
        }
        JobSpec::Delete {
            paths, expected, ..
        } => {
            all_any(paths.iter_mut())?;
            all_any(expected.iter_mut().map(|e| &mut e.path))
        }
        JobSpec::Rename { items, .. } => all(items.iter_mut().map(|i| &mut i.path)),
        JobSpec::Dedupe {
            groups, target_dir, ..
        } => {
            for g in groups.iter_mut() {
                one(&mut g.keep.path)?;
                all(g.remove.iter_mut().map(|e| &mut e.path))?;
            }
            target_dir.as_mut().map_or(Ok(()), one)
        }
        JobSpec::Group { root, items, .. } => {
            one(root)?;
            all(items.iter_mut().map(|i| &mut i.path))
        }
        JobSpec::Clean { roots, items, .. } => {
            all(roots.iter_mut())?;
            all(items.iter_mut().map(|i| &mut i.path))
        }
        JobSpec::Extract {
            archive,
            entries,
            target_dir,
            ..
        } => {
            one(archive)?;
            all(entries.iter_mut())?;
            one(target_dir)
        }
        JobSpec::Count { paths } => all_any(paths.iter_mut()),
        JobSpec::Attributes { paths, .. } => all(paths.iter_mut()),
        JobSpec::Checksum {
            paths, base_dir, ..
        } => {
            all(paths.iter_mut())?;
            one(base_dir)
        }
        JobSpec::VerifyChecksums { file } => one(file),
        JobSpec::Compare { left, right, .. } => {
            any(left)?;
            any(right)
        }
        JobSpec::Sync {
            left, right, ops, ..
        } => {
            any(left)?;
            any(right)?;
            for o in ops.iter_mut() {
                one(&mut o.left.path)?;
                one(&mut o.right.path)?;
            }
            Ok(())
        }
        JobSpec::ArchiveAdd {
            sources,
            target_dir,
            ..
        } => {
            all(sources.iter_mut())?;
            one(target_dir)
        }
        JobSpec::ArchiveDelete { paths } => all(paths.iter_mut()),
        JobSpec::ArchiveMkdir { parent, .. } => one(parent),
        JobSpec::DiskUsage { roots, .. } => all(roots.iter_mut()),
        JobSpec::DirSize { path } | JobSpec::ViewEntry { path } => any(path),
        // a server path is refused in `validate` with its own message
        JobSpec::Download { target_dir, .. } | JobSpec::FetchImage { target_dir, .. } => {
            if crate::remote::is_remote(target_dir) {
                Ok(())
            } else {
                one(target_dir)
            }
        }
        // a server path is refused in `validate` with its own message
        JobSpec::Metadata { paths, .. } => paths
            .iter_mut()
            .filter(|p| !crate::remote::is_remote(p))
            .try_for_each(one),
        JobSpec::Search { .. }
        | JobSpec::Duplicates { .. }
        | JobSpec::Shell { .. }
        | JobSpec::MolePreview {}
        | JobSpec::MoleClean {}
        | JobSpec::MoleInstall {}
        | JobSpec::MetadataInstall {}
        | JobSpec::Simulate { .. } => Ok(()),
    }
}

/// A local or a server path (design 034).
fn validate_any(p: &str) -> Result<(), FsError> {
    if crate::remote::is_remote(p) {
        crate::remote::RemotePath::parse(p).map(|_| ())
    } else {
        validate_input_path(p).map(|_| ())
    }
}

/// All sources of one job come from one place (one panel): all local or one server.
fn same_place(paths: &[String]) -> Result<(), FsError> {
    let place = |p: &String| {
        crate::remote::RemotePath::parse(p)
            .ok()
            .map(|r| r.profile().to_string())
    };
    let first = paths.first().map(place);
    if paths.iter().any(|p| Some(place(p)) != first) {
        return Err(FsError::new(
            FsErrorCode::InvalidPath,
            "The sources lie in different places",
            None,
        ));
    }
    Ok(())
}

/// Root, login folder or start folder of a server (design 034 E4).
fn check_remote_danger(p: &str, allow: bool) -> Result<(), FsError> {
    let path = crate::remote::RemotePath::parse(p)?;
    if allow {
        return Ok(());
    }
    let hub = crate::remote::hub()?;
    let start = hub.profile(path.profile()).ok().and_then(|p| p.start_path);
    let home = hub.home_of(path.profile());
    match crate::remote::danger::danger_of(&path, home.as_deref(), start.as_deref()) {
        Some(why) => Err(FsError::at(
            FsErrorCode::DangerousPath,
            format!("Dangerous path on the server ({why}) – confirm again"),
            p,
        )),
        None => Ok(()),
    }
}

/// Checks paths before a job is accepted (the operation validates again).
fn validate(spec: &JobSpec, home: Option<&Path>) -> Result<(), FsError> {
    let nothing = || FsError::new(FsErrorCode::InvalidPath, "Nothing selected", None);
    // also where a path really leads; each folder is resolved once (external review #2)
    let mut danger = DangerCheck::new(home);
    match spec {
        JobSpec::Copy {
            sources,
            target_dir,
            ..
        } => {
            if sources.is_empty() {
                return Err(nothing());
            }
            same_place(sources)?;
            for s in sources {
                validate_any(s)?;
            }
            validate_any(target_dir)?;
        }
        JobSpec::Move {
            sources,
            target_dir,
            allow_dangerous,
            ..
        } => {
            if sources.is_empty() {
                return Err(nothing());
            }
            same_place(sources)?;
            for s in sources {
                if crate::remote::is_remote(s) {
                    check_remote_danger(s, *allow_dangerous)?;
                } else {
                    check_danger_with(&mut danger, &validate_input_path(s)?, *allow_dangerous)?;
                }
            }
            validate_any(target_dir)?;
        }
        JobSpec::Delete {
            paths,
            allow_dangerous,
            mode,
            ..
        } => {
            if paths.is_empty() {
                return Err(nothing());
            }
            same_place(paths)?;
            for p in paths {
                if crate::remote::is_remote(p) {
                    // servers have no trash (design 034 E4)
                    if *mode == DeleteMode::Trash {
                        return Err(FsError::at(
                            FsErrorCode::RemoteUnsupported,
                            "Servers have no trash – delete permanently",
                            p,
                        ));
                    }
                    check_remote_danger(p, *allow_dangerous)?;
                } else {
                    check_danger_with(&mut danger, &validate_input_path(p)?, *allow_dangerous)?;
                }
            }
        }
        JobSpec::Rename { items, .. } => {
            if items.is_empty() {
                return Err(nothing());
            }
            if items.len() > rename::MAX_ITEMS {
                return Err(FsError::new(
                    FsErrorCode::InvalidPath,
                    format!("Too many entries (max. {})", rename::MAX_ITEMS),
                    None,
                ));
            }
            // the job checks names, duplicates and targets itself (file I/O, off this thread)
            for i in items {
                validate_input_path(&i.path)?;
            }
        }
        JobSpec::Group {
            root,
            subdir,
            items,
            transfer,
            ..
        } => {
            if items.is_empty() {
                return Err(nothing());
            }
            // one plain name (design 045 E8) – never a path that leaves the root
            if let Some(sd) = subdir {
                crate::paths::validate_name(sd)?;
            }
            if items.len() > group::MAX_ITEMS {
                return Err(FsError::new(
                    FsErrorCode::InvalidPath,
                    format!("Too many entries (max. {})", group::MAX_ITEMS),
                    None,
                ));
            }
            validate_input_path(root)?;
            for i in items {
                let p = validate_input_path(&i.path)?;
                if *transfer == Transfer::Move {
                    check_danger_with(&mut danger, &p, false)?;
                }
                // group names are checked per group in the job (an error there fails only that group)
            }
        }
        JobSpec::Clean { roots, items, .. } => {
            if roots.is_empty() || items.is_empty() {
                return Err(nothing());
            }
            if items.len() > crate::clean::MAX_ITEMS {
                return Err(FsError::new(
                    FsErrorCode::InvalidPath,
                    format!("Too many entries (max. {})", crate::clean::MAX_ITEMS),
                    None,
                ));
            }
            for r in roots {
                validate_input_path(r)?;
            }
            // each entry is checked again right before it is deleted (inside a root, no link, danger)
            for i in items {
                validate_input_path(&i.path)?;
            }
        }
        JobSpec::Search { criteria } => {
            // patterns and paths only – the roots are read in the job thread
            crate::search::compile(criteria)?;
        }
        JobSpec::Compare { left, right, .. } => {
            // servers and archives: second stage (design 036 E6)
            for p in [left, right] {
                if crate::remote::is_remote(p) {
                    return Err(FsError::at(
                        FsErrorCode::RemoteUnsupported,
                        "Folders on servers cannot be compared yet",
                        p,
                    ));
                }
                validate_input_path(p)?;
            }
        }
        JobSpec::Sync {
            left, right, ops, ..
        } => {
            for p in [left, right] {
                if crate::remote::is_remote(p) {
                    return Err(FsError::at(
                        FsErrorCode::RemoteUnsupported,
                        "Folders on servers cannot be synchronised yet",
                        p,
                    ));
                }
            }
            let (l, r) = (validate_input_path(left)?, validate_input_path(right)?);
            super::sync::check_ops(&l, &r, ops)?;
            for o in ops {
                match o.action {
                    super::sync::SyncAction::DeleteLeft => {
                        check_danger_with(&mut danger, Path::new(&o.left.path), false)?
                    }
                    super::sync::SyncAction::DeleteRight => {
                        check_danger_with(&mut danger, Path::new(&o.right.path), false)?
                    }
                    _ => {}
                }
            }
        }
        JobSpec::Count { paths } => {
            for p in paths {
                validate_any(p)?;
            }
        }
        JobSpec::Extract {
            archive,
            entries,
            target_dir,
            ..
        } => {
            validate_input_path(archive)?;
            validate_input_path(target_dir)?;
            if entries.len() > crate::archive::MAX_ENTRIES {
                return Err(FsError::new(FsErrorCode::TooMany, "Too many entries", None));
            }
            for e in entries {
                validate_input_path(e)?;
            }
        }
        JobSpec::ViewEntry { path } => {
            validate_any(path)?;
        }
        // the job resolves the archive and checks everything else (file I/O, off this thread)
        JobSpec::ArchiveAdd {
            sources,
            target_dir,
            move_sources,
            ..
        } => {
            if sources.is_empty() {
                return Err(nothing());
            }
            for s in sources {
                let p = validate_input_path(s)?;
                if *move_sources {
                    check_danger_with(&mut danger, &p, false)?;
                }
            }
            validate_input_path(target_dir)?;
        }
        JobSpec::ArchiveDelete { paths } => {
            if paths.is_empty() {
                return Err(nothing());
            }
            if paths.len() > crate::archive::MAX_ENTRIES {
                return Err(FsError::new(FsErrorCode::TooMany, "Too many entries", None));
            }
            for p in paths {
                validate_input_path(p)?;
            }
        }
        JobSpec::ArchiveMkdir { parent, name } => {
            validate_input_path(parent)?;
            crate::paths::validate_name(name)?;
        }
        JobSpec::Pack {
            sources,
            target_dir,
            name,
            level,
            ..
        } => {
            if sources.is_empty() {
                return Err(nothing());
            }
            for s in sources {
                validate_input_path(s)?;
            }
            validate_input_path(target_dir)?;
            crate::paths::validate_name(name)?;
            if level.is_some_and(|l| l > 9) {
                return Err(FsError::new(
                    FsErrorCode::InvalidPath,
                    "The compression level is 0–9",
                    None,
                ));
            }
        }
        JobSpec::Link {
            sources,
            target_dir,
            options,
        } => {
            if sources.is_empty() {
                return Err(nothing());
            }
            if sources.len() > link::MAX_ITEMS {
                return Err(FsError::new(
                    FsErrorCode::TooMany,
                    format!("Too many entries (max. {})", link::MAX_ITEMS),
                    None,
                ));
            }
            for s in sources {
                validate_input_path(s)?;
            }
            validate_input_path(target_dir)?;
            if let Some(name) = &options.rename_to {
                if sources.len() != 1 {
                    return Err(FsError::new(
                        FsErrorCode::InvalidName,
                        "A new name needs exactly one entry",
                        None,
                    ));
                }
                crate::paths::validate_name(name)?;
            }
        }
        JobSpec::Duplicates { criteria } => {
            crate::duplicates::compile(criteria)?;
        }
        JobSpec::Dedupe {
            groups,
            action,
            target_dir,
            allow_dangerous,
            ..
        } => {
            super::dedupe::validate(groups, *action, target_dir.as_deref())?;
            for e in groups.iter().flat_map(|g| g.remove.iter()) {
                check_danger_with(
                    &mut danger,
                    &validate_input_path(&e.path)?,
                    *allow_dangerous,
                )?;
            }
        }
        JobSpec::Checksum {
            paths,
            base_dir,
            output,
            ..
        } => {
            if paths.is_empty() {
                return Err(nothing());
            }
            if paths.len() > super::checksum::MAX_FILES {
                return Err(FsError::new(FsErrorCode::TooMany, "Too many entries", None));
            }
            let base = validate_input_path(base_dir)?;
            for p in paths {
                let p = validate_input_path(p)?;
                // a list names its files relative to its folder: they must be below it
                if matches!(output, super::checksum::ChecksumOutput::List { .. })
                    && !p.starts_with(&base)
                {
                    return Err(FsError::new(
                        FsErrorCode::InvalidPath,
                        "The files of a checksum list must lie in its folder",
                        Some(&p),
                    ));
                }
            }
            if let super::checksum::ChecksumOutput::List { name, .. } = output {
                crate::paths::validate_name(name)?;
            }
        }
        JobSpec::VerifyChecksums { file } => {
            validate_input_path(file)?;
        }
        JobSpec::DirSize { path } => {
            validate_any(path)?;
        }
        JobSpec::DiskUsage {
            roots,
            volume,
            rescan,
            ..
        } => {
            if rescan.is_none() && roots.is_empty() {
                return Err(nothing());
            }
            if roots.len() > crate::disk_usage::MAX_ROOTS || (*volume && roots.len() != 1) {
                return Err(FsError::new(
                    FsErrorCode::TooMany,
                    format!("Too many folders (max. {})", crate::disk_usage::MAX_ROOTS),
                    None,
                ));
            }
            for r in roots {
                crate::disk_usage::check_root(&validate_input_path(r)?)?;
            }
        }
        JobSpec::Attributes {
            paths,
            change,
            recursive,
            ..
        } => {
            if paths.is_empty() {
                return Err(nothing());
            }
            if paths.len() > crate::attributes::MAX_ITEMS {
                return Err(FsError::new(
                    FsErrorCode::TooMany,
                    format!("Too many entries (max. {})", crate::attributes::MAX_ITEMS),
                    None,
                ));
            }
            change.validate()?;
            for p in paths {
                let p = validate_input_path(p)?;
                // `chmod -R` on root, home or a system folder can break the system (E8)
                if *recursive {
                    check_danger_with(&mut danger, &p, false)?;
                }
            }
        }
        JobSpec::Download {
            urls,
            target_dir,
            options,
        } => {
            let bad_url =
                |message: &str| FsError::new(FsErrorCode::DownloadInvalidUrl, message, None);
            if urls.is_empty() {
                return Err(bad_url("No URL"));
            }
            if urls.len() > crate::url_download::MAX_URLS {
                return Err(bad_url("Too many URLs"));
            }
            for u in urls {
                // only the form `check_one` hands out: http(s), parsed, nothing to read as an option
                if crate::url_download::urls::check_one(u).as_deref() != Ok(u.as_str()) {
                    return Err(bad_url("Not a plain http(s) address"));
                }
            }
            options.validate()?;
            super::download::check_target(target_dir)?;
        }
        JobSpec::FetchImage { url, target_dir } => {
            // only the form `check` hands out: nothing is rewritten between check and load
            if crate::web_image::check(url)?.as_str() != url {
                return Err(FsError::new(
                    FsErrorCode::DownloadInvalidUrl,
                    "Not a plain http(s) address",
                    None,
                ));
            }
            super::download::check_target(target_dir)?;
        }
        JobSpec::Metadata { paths, keys, tests } => super::metadata::check(paths, keys, tests)?,
        JobSpec::Shell { cwd, command, .. } => {
            crate::shell::check_cwd(cwd)?;
            crate::shell::validate_command(command)?;
        }
        // nothing to check: these specs carry nothing (design 082 E3)
        JobSpec::MolePreview {}
        | JobSpec::MoleClean {}
        | JobSpec::MoleInstall {}
        | JobSpec::MetadataInstall {} => {}
        JobSpec::Simulate { .. } => {
            if !cfg!(debug_assertions) {
                return Err(FsError::new(
                    FsErrorCode::InvalidPath,
                    "Test jobs exist only in debug builds",
                    None,
                ));
            }
        }
    }
    Ok(())
}

/// Files, folders and bytes of a selection (links count as files, never followed).
fn has_remote(paths: &[String], target: Option<&String>) -> bool {
    paths
        .iter()
        .chain(target)
        .any(|p| crate::remote::is_remote(p))
}

fn failed_with(e: FsError) -> (JobState, Summary) {
    (
        JobState::Failed,
        Summary {
            error: Some(e),
            ..Summary::default()
        },
    )
}

fn remote_filter(
    hub: &crate::remote::Hub,
    paths: &[String],
    expected: &[expect::ExpectedEntry],
    control: &Control,
) -> (Vec<String>, Vec<ItemError>) {
    transfer::filter_remote(hub, paths.to_vec(), expected, control)
}

/// Count / folder size on a server (design 034): recursive listing.
fn run_remote_count(
    id: &str,
    paths: &[String],
    control: &Control,
    emit: &(dyn Fn(JobEvent) + Send + Sync),
) -> (JobState, Summary) {
    let hub = match crate::remote::hub() {
        Ok(h) => h,
        Err(e) => return failed_with(e),
    };
    emit(JobEvent::State {
        id: id.to_string(),
        state: JobState::Running,
    });
    let mut total = DirSize::default();
    for p in paths {
        let Ok(path) = crate::remote::RemotePath::parse(p) else {
            total.unreadable += 1;
            continue;
        };
        let loc = transfer::Loc::Remote(path.clone());
        match transfer::stat(hub, &loc) {
            Ok(Some(m)) if m.kind == crate::model::EntryKind::Directory => {
                total.dirs += 1;
                let base = total;
                let sub = transfer::remote_size(hub, &path, control, &mut |s| {
                    emit(JobEvent::Progress {
                        id: id.to_string(),
                        progress: Progress {
                            bytes_done: base.bytes + s.bytes,
                            items_done: base.files + base.dirs + s.files + s.dirs,
                            ..Progress::default()
                        },
                    })
                });
                total.files += sub.files;
                total.dirs += sub.dirs;
                total.bytes += sub.bytes;
                total.unreadable += sub.unreadable;
                if sub.cancelled {
                    total.cancelled = true;
                    break;
                }
            }
            Ok(Some(m)) => {
                total.files += 1;
                total.bytes += m.size;
            }
            Ok(None) => {}
            Err(e) => {
                if paths.len() == 1 {
                    return failed_with(e);
                }
                total.unreadable += 1;
            }
        }
    }
    let state = if total.cancelled {
        JobState::Cancelled
    } else {
        JobState::Done
    };
    (
        state,
        Summary {
            items_done: total.files + total.dirs,
            bytes_done: total.bytes,
            dir_size: Some(total),
            ..Summary::default()
        },
    )
}

fn run_count(
    id: &str,
    paths: &[PathBuf],
    control: &Control,
    emit: &(dyn Fn(JobEvent) + Send + Sync),
) -> (JobState, Summary) {
    emit(JobEvent::State {
        id: id.to_string(),
        state: JobState::Running,
    });
    let report = |t: &DirSize| {
        emit(JobEvent::Progress {
            id: id.to_string(),
            progress: Progress {
                bytes_done: t.bytes,
                items_done: t.files + t.dirs,
                ..Progress::default()
            },
        });
    };
    let total = dirsize::count_paths(
        paths,
        control.cancel_flag(),
        super::report::PROGRESS_INTERVAL,
        report,
    );
    report(&total);
    let state = if total.cancelled {
        JobState::Cancelled
    } else {
        JobState::Done
    };
    let summary = Summary {
        items_done: total.files + total.dirs,
        bytes_done: total.bytes,
        dir_size: Some(total),
        ..Summary::default()
    };
    (state, summary)
}

fn run_dir_size(
    id: &str,
    path: &std::path::Path,
    control: &Control,
    emit: &(dyn Fn(JobEvent) + Send + Sync),
) -> (JobState, Summary) {
    if !path.is_dir() {
        let error = FsError::new(FsErrorCode::NotADirectory, "Not a folder", Some(path));
        return (
            JobState::Failed,
            Summary {
                error: Some(error),
                ..Summary::default()
            },
        );
    }
    emit(JobEvent::State {
        id: id.to_string(),
        state: JobState::Running,
    });
    let size = dirsize::dir_size(
        path,
        control.cancel_flag(),
        Duration::from_millis(100),
        |p| {
            emit(JobEvent::Progress {
                id: id.to_string(),
                progress: Progress {
                    bytes_done: p.bytes,
                    items_done: p.files + p.dirs,
                    dirs_done: p.dirs,
                    ..Progress::default()
                },
            });
        },
    );
    let state = if size.cancelled {
        JobState::Cancelled
    } else {
        JobState::Done
    };
    let summary = Summary {
        items_done: size.files + size.dirs,
        bytes_done: size.bytes,
        dir_size: Some(size),
        ..Summary::default()
    };
    (state, summary)
}

/// Runs `work` unless everything was skipped, and counts the skipped entries in (design 030 E5).
fn with_skipped(
    skipped: Vec<ItemError>,
    left: usize,
    work: impl FnOnce() -> (JobState, Summary),
) -> (JobState, Summary) {
    if skipped.is_empty() {
        return work();
    }
    let n = skipped.len() as u64;
    // nothing left to do: no run with an empty list ("nothing selected")
    let (state, mut summary) = if left == 0 {
        (JobState::Done, Summary::default())
    } else {
        work()
    };
    summary.items_failed += n;
    let mut errors = skipped;
    errors.append(&mut summary.errors);
    errors.truncate(super::MAX_REPORTED_ERRORS);
    summary.errors = errors;
    let state = if state == JobState::Done {
        JobState::DoneWithErrors
    } else {
        state
    };
    (state, summary)
}

/// `item_ms` that makes a test job panic (tests of the panic guard).
#[cfg(test)]
pub const PANIC_FOR_TESTS: u32 = 4_242_424;

/// Debug-only test job: `items` steps of `item_ms` each, 1 000 "bytes" per step.
fn run_simulate(
    id: &str,
    items: u32,
    item_ms: u32,
    control: &Control,
    emit: &(dyn Fn(JobEvent) + Send + Sync),
) -> (JobState, Summary) {
    #[cfg(test)]
    if item_ms == PANIC_FOR_TESTS {
        panic!("simulated failure");
    }
    let mut rep = Reporter::new(id, emit);
    rep.progress.items_total = u64::from(items);
    rep.progress.bytes_total = u64::from(items) * 1000;
    let state = if control.is_paused() {
        JobState::Paused
    } else {
        JobState::Running
    };
    rep.emit(JobEvent::State {
        id: id.to_string(),
        state,
    });
    for i in 0..items {
        if control.is_cancelled() || !control.wait_while_paused() {
            return (
                JobState::Cancelled,
                Summary {
                    items_done: u64::from(i),
                    ..Summary::default()
                },
            );
        }
        if item_ms > 0 {
            thread::sleep(Duration::from_millis(u64::from(item_ms)));
        }
        rep.progress.items_done += 1;
        rep.progress.bytes_done += 1000;
        rep.tick(false);
    }
    rep.tick(true);
    (
        JobState::Done,
        Summary {
            items_done: u64::from(items),
            bytes_done: u64::from(items) * 1000,
            ..Summary::default()
        },
    )
}

#[cfg(test)]
mod overlap_tests {
    use super::paths_overlap;

    fn v(ps: &[&str]) -> Vec<String> {
        ps.iter().map(|p| (*p).to_string()).collect()
    }

    #[test]
    fn paths_overlap_by_components_and_without_case() {
        let copy = v(&["/Users/m/Filme/Below", "/Volumes/Media/Serien"]);
        // the same folder, inside, around it – and with other case
        assert!(paths_overlap(&copy, &v(&["/Users/m/Filme/Below"])));
        assert!(paths_overlap(
            &copy,
            &v(&["/Users/m/Filme/Below/S01/a.mkv"])
        ));
        assert!(paths_overlap(&copy, &v(&["/Users/m/Filme"])));
        assert!(paths_overlap(&copy, &v(&["/volumes/media/serien/x"])));
        // a sibling with the same beginning is something else
        assert!(!paths_overlap(&copy, &v(&["/Users/m/Filme/Below.jpg"])));
        assert!(!paths_overlap(
            &copy,
            &v(&["/Users/m/Filme/Other", "/Users/m/Filme/_filme"])
        ));
        assert!(!paths_overlap(&copy, &[]));
        // server paths (design 034)
        assert!(paths_overlap(
            &v(&["remote://p1/home/a"]),
            &v(&["remote://p1/home/a/b"])
        ));
        assert!(!paths_overlap(
            &v(&["remote://p1/home/a"]),
            &v(&["remote://p2/home/a"])
        ));
    }
}
