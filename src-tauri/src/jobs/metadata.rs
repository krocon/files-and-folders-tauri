//! Job `metadata` (design 083 E-e): reads the files portion by portion through the
//! [`MetadataHub`] and streams one row per file – only the requested keys and the
//! results of the tests. It only reads. No path or value is logged, and the summary
//! holds counts only.

use super::{Control, JobEvent, JobState, Summary};
use crate::error::{FsError, FsErrorCode};
use crate::metadata::keys::MetaKey;
use crate::metadata::matcher::{self, CompiledTest, MetaTest};
use crate::metadata::{MetaRow, MetaState, MetadataHub, run::PORTION};
use std::path::PathBuf;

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
