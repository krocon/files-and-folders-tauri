//! Job `metadata` (design 083 E-e): reads the files portion by portion through the
//! [`MetadataHub`] and streams one row per file – only the requested keys and the
//! results of the tests. It only reads. No path or value is logged, and the summary
//! holds counts only.
//!
//! And the job `metadataInstall` (design 083 E-a): `brew install exiftool` through
//! [`brew`], macOS only, its lines to the hint. Nothing of them is logged.

use super::brew::{self, BrewEnv, BrewLock, Formula};
use super::watched::{Batch, Watched};
use super::{Control, JobEvent, JobState, Summary};
use crate::error::{FsError, FsErrorCode};
use crate::metadata::keys::MetaKey;
use crate::metadata::matcher::{self, CompiledTest, MetaTest};
use crate::metadata::{MetaRow, MetaState, MetadataHub, run::PORTION};
use std::path::PathBuf;
use std::sync::Arc;

/// How the installation is wired: the platform and, resolved when the job runs, Homebrew.
#[derive(Clone)]
pub struct InstallSetup {
    /// As [`std::env::consts::OS`].
    pub os: &'static str,
    pub env: Arc<dyn Fn() -> BrewEnv + Send + Sync>,
}

pub fn unsupported() -> FsError {
    FsError::new(
        FsErrorCode::MetadataUnsupported,
        "ExifTool cannot be installed here",
        None,
    )
}

/// The app installs through Homebrew on macOS only.
pub fn installable(os: &str) -> Result<(), FsError> {
    if os == "macos" {
        Ok(())
    } else {
        Err(unsupported())
    }
}

pub const MAX_PATHS: usize = 20_000;
pub const MAX_KEYS: usize = 32;
pub const MAX_TESTS: usize = 16;

fn compile(
    keys: &[String],
    tests: &[MetaTest],
) -> Result<(Vec<MetaKey>, Vec<CompiledTest>), FsError> {
    let keys = keys
        .iter()
        .map(|k| MetaKey::parse(k).map_err(|m| FsError::new(FsErrorCode::InvalidPattern, m, None)))
        .collect::<Result<_, _>>()?;
    Ok((keys, matcher::compile(tests)?))
}

/// What is refused before the job starts (the paths themselves went through `normalize`).
pub(super) fn check(paths: &[String], keys: &[String], tests: &[MetaTest]) -> Result<(), FsError> {
    let too_many = |what: &str, max: usize| {
        FsError::new(
            FsErrorCode::TooMany,
            format!("Too many {what} (max. {max})"),
            None,
        )
    };
    if paths.is_empty() {
        return Err(FsError::new(
            FsErrorCode::InvalidPath,
            "Nothing selected",
            None,
        ));
    }
    if paths.len() > MAX_PATHS {
        return Err(too_many("files", MAX_PATHS));
    }
    if keys.len() > MAX_KEYS {
        return Err(too_many("placeholders", MAX_KEYS));
    }
    if tests.len() > MAX_TESTS {
        return Err(too_many("conditions", MAX_TESTS));
    }
    if let Some(path) = paths.iter().find(|p| crate::remote::is_remote(p)) {
        return Err(FsError::at(
            FsErrorCode::RemoteUnsupported,
            "Metadata cannot be read on a server",
            path,
        ));
    }
    compile(keys, tests).map(|_| ())
}

pub fn run(
    id: &str,
    paths: &[String],
    keys: &[String],
    tests: &[MetaTest],
    hub: Option<&MetadataHub>,
    control: &Control,
    emit: &(dyn Fn(JobEvent) + Send + Sync),
) -> (JobState, Summary) {
    let mut summary = Summary::default();
    let failed = |mut summary: Summary, error| {
        summary.error = Some(error);
        (JobState::Failed, summary)
    };
    let (keys, tests) = match compile(keys, tests) {
        Ok(compiled) => compiled,
        Err(error) => return failed(summary, error),
    };
    let Some(hub) = hub else {
        let error = FsError::new(
            FsErrorCode::MetadataToolMissing,
            "ExifTool was not found",
            None,
        );
        return failed(summary, error);
    };
    emit(JobEvent::State {
        id: id.to_string(),
        state: JobState::Running,
    });
    let total = paths.len() as u32;
    for portion in paths.chunks(PORTION) {
        if control.is_cancelled() {
            break;
        }
        let files: Vec<PathBuf> = portion.iter().map(PathBuf::from).collect();
        let metas = match hub.get(&files, control.cancel_flag()) {
            Ok(metas) => metas,
            // the rows sent before stay
            Err(error) => return failed(summary, error),
        };
        // what a cancel left unread would look like skipped files
        if control.is_cancelled() {
            break;
        }
        let rows: Vec<MetaRow> = portion
            .iter()
            .zip(&metas)
            .map(|(path, meta)| MetaRow::new(path, meta, &keys, &tests))
            .collect();
        summary.items_done += rows.len() as u64;
        summary.items_skipped += rows.iter().filter(|r| r.state != MetaState::Ok).count() as u64;
        emit(JobEvent::MetadataRows {
            id: id.to_string(),
            rows,
            done: summary.items_done as u32,
            total,
        });
    }
    let state = if control.is_cancelled() {
        JobState::Cancelled
    } else {
        JobState::Done
    };
    (state, summary)
}

/// The lines of the running installation, on their way to the hint.
struct Output<'a> {
    id: &'a str,
    emit: &'a (dyn Fn(JobEvent) + Send + Sync),
    pending: Batch,
}

impl Output<'_> {
    fn send(&self, lines: Option<Vec<String>>) {
        if let Some(lines) = lines {
            (self.emit)(JobEvent::MetadataInstallOutput {
                id: self.id.to_string(),
                lines,
            });
        }
    }
}

impl Watched for Output<'_> {
    fn line(&mut self, line: String) {
        self.pending.push(line);
    }

    fn tick(&mut self) {
        let lines = self.pending.due();
        self.send(lines);
    }
}

/// `brew install exiftool`; after a success the hub looks for the program anew.
pub fn install(
    id: &str,
    env: &BrewEnv,
    lock: &BrewLock,
    hub: Option<&MetadataHub>,
    control: &Control,
    emit: &(dyn Fn(JobEvent) + Send + Sync),
) -> (JobState, Summary) {
    let failed = |error| {
        let summary = Summary {
            error: Some(error),
            ..Summary::default()
        };
        (JobState::Failed, summary)
    };
    let Some(program) = &env.brew else {
        return failed(FsError::new(
            FsErrorCode::BrewMissing,
            "Homebrew was not found",
            None,
        ));
    };
    if control.is_cancelled() {
        return (JobState::Cancelled, Summary::default());
    }
    // shows as running in the task list, also while Homebrew says nothing yet
    emit(JobEvent::State {
        id: id.to_string(),
        state: JobState::Running,
    });
    let mut out = Output {
        id,
        emit,
        pending: Batch::new(),
    };
    let ended = match brew::install(
        Formula::Exiftool,
        program,
        &env.env,
        env.silence_limit,
        lock,
        control,
        &mut out,
    ) {
        Ok(ended) => ended,
        Err(error) => return failed(error),
    };
    if ended.cancelled {
        return (JobState::Cancelled, Summary::default());
    }
    let rest = out.pending.take();
    out.send(rest);
    if ended.timed_out {
        return failed(FsError::new(
            FsErrorCode::TimedOut,
            "No output for too long",
            None,
        ));
    }
    if !ended.success {
        return failed(brew::failure());
    }
    if let Some(hub) = hub {
        hub.clear();
    }
    (JobState::Done, Summary::default())
}
