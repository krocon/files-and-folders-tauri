//! Search job (design 009 E1): runs `search::walk` and streams the hits in
//! batches over the job channel – at most [`BATCH_HITS`] per event, at least
//! every [`BATCH_INTERVAL`] while hits wait, statistics every [`STATS_INTERVAL`].
//! Hits are never stored in the job info (only streamed).

use super::{Control, ItemError, JobEvent, JobState, Summary};
use crate::error::{FsError, FsErrorCode};
use crate::metadata::{MetadataHub, matcher};
use crate::search::{self, SearchCriteria, SearchHit, SearchStats};
use std::path::PathBuf;
use std::sync::atomic::AtomicBool;
use std::time::{Duration, Instant};

pub const BATCH_HITS: usize = 500;
pub const BATCH_INTERVAL: Duration = Duration::from_millis(50);
pub const STATS_INTERVAL: Duration = Duration::from_millis(250);

/// `hub` is only asked when the criteria carry metadata conditions.
pub fn run(
    id: &str,
    criteria: &SearchCriteria,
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
    let compiled = match search::compile(criteria) {
        Ok(c) => c,
        Err(error) => return failed(error),
    };
    // every root missing: the job fails; some missing: they are reported as unreadable
    let bad = compiled.check_roots();
    if bad.len() == compiled.roots().len() {
        return (
            JobState::Failed,
            Summary {
                error: bad.into_iter().next(),
                ..Summary::default()
            },
        );
    }
    emit(JobEvent::State {
        id: id.to_string(),
        state: JobState::Running,
    });
    let with_metadata = !compiled.metadata().is_empty();
    // no ExifTool, no walk: asking for no file only checks the program
    let hub = match hub.filter(|_| with_metadata) {
        None if with_metadata => {
            return failed(FsError::new(
                FsErrorCode::MetadataToolMissing,
                "ExifTool was not found",
                None,
            ));
        }
        Some(hub) => match hub.get(&[], control.cancel_flag()) {
            Ok(_) => Some(hub),
            Err(error) => return failed(error),
        },
        None => None,
    };
    let check = |files: &[PathBuf], cancel: &AtomicBool| -> Result<Vec<bool>, FsError> {
        let Some(hub) = hub else {
            return Ok(vec![false; files.len()]);
        };
        let metas = hub.get(files, cancel)?;
        Ok(metas
            .iter()
            .map(|meta| {
                compiled
                    .metadata()
                    .iter()
                    .all(|test| matcher::matches(meta, test))
            })
            .collect())
    };
    let send = |hits: Vec<SearchHit>, stats: &SearchStats| {
        emit(JobEvent::SearchHits {
            id: id.to_string(),
            hits,
            stats: stats.clone(),
        });
    };
    let mut pending: Vec<SearchHit> = Vec::new();
    let mut last = Instant::now();
    let mut on_step = |hit: Option<SearchHit>, stats: &SearchStats| {
        let step_done = hit.is_none();
        if let Some(h) = hit {
            pending.push(h);
        }
        let since = last.elapsed();
        if pending.len() >= BATCH_HITS
            || (!pending.is_empty() && since >= BATCH_INTERVAL)
            || since >= STATS_INTERVAL
            // the next portion may take long: its hits do not wait for it
            || (step_done && with_metadata && !pending.is_empty())
        {
            send(std::mem::take(&mut pending), stats);
            last = Instant::now();
        }
        if step_done {
            // pause between folders (not offered in the UI, but the engine supports it)
            control.wait_while_paused();
        }
    };
    let result = search::walk_checked(
        &compiled,
        control.cancel_flag(),
        &check,
        search::MAX_META_CHECKED,
        &mut on_step,
    );
    // the last batch always comes (with the final statistics)
    send(std::mem::take(&mut pending), &result.stats);
    let state = if control.is_cancelled() {
        JobState::Cancelled
    } else if result.error.is_some() {
        JobState::Failed
    } else if result.stats.unreadable > 0 {
        JobState::DoneWithErrors
    } else {
        JobState::Done
    };
    let errors: Vec<ItemError> = result
        .unreadable
        .into_iter()
        .map(|error| ItemError {
            path: error.path.clone().unwrap_or_default(),
            error,
        })
        .collect();
    let summary = Summary {
        items_done: result.stats.hits,
        items_failed: result.stats.unreadable,
        errors,
        search: Some(result.stats),
        error: result.error,
        ..Summary::default()
    };
    (state, summary)
}
