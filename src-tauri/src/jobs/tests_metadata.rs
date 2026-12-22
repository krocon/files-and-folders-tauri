//! Job `metadata` (design 083 E-e) with the fake ExifTool of `metadata/tests.rs`.

use super::tests_engine::{Harness, WAIT};
use super::*;
use crate::error::FsErrorCode;
use crate::metadata::matcher::{MetaOp, MetaTest};
use crate::metadata::tests::unix::{Fake, assert_gone};
use crate::metadata::{MetaRow, MetaState};
use std::path::PathBuf;
use std::sync::Arc;
use std::thread;
use std::time::{Duration, Instant};

fn setup() -> (Harness, Fake) {
    let h = Harness::new();
    let f = Fake::new();
    h.mgr.set_metadata_hub(Arc::new(f.hub().0));
    (h, f)
}

fn strings(paths: &[PathBuf]) -> Vec<String> {
    paths
        .iter()
        .map(|p| p.to_string_lossy().into_owned())
        .collect()
}

fn test(key: &str, op: MetaOp, value: &str) -> MetaTest {
    MetaTest {
        key: key.into(),
        op,
        value: value.into(),
    }
}

fn spec(paths: Vec<String>, keys: &[&str], tests: Vec<MetaTest>) -> JobSpec {
    JobSpec::Metadata {
        paths,
        keys: keys.iter().map(|k| k.to_string()).collect(),
        tests,
    }
}

/// The rows, `done` and `total` of every event, in order.
fn batches(h: &Harness) -> Vec<(Vec<MetaRow>, u32, u32)> {
    h.events
        .lock()
        .unwrap()
        .iter()
        .filter_map(|e| match e {
            JobEvent::MetadataRows {
                rows, done, total, ..
            } => Some((rows.clone(), *done, *total)),
            _ => None,
        })
        .collect()
}

fn error_of(info: &JobInfo) -> Option<FsErrorCode> {
    info.summary.as_ref()?.error.as_ref().map(|e| e.code)
}

#[test]
fn rows_come_per_portion_in_the_order_of_paths_keys_and_tests() {
    let (h, f) = setup();
    let paths = strings(&f.files(90));
    let id = h
        .mgr
        .start(spec(
            paths.clone(),
            &["Title", "File:FileType"],
            vec![
                test("FileType", MetaOp::Exists, ""),
                test("FileType", MetaOp::Missing, ""),
                test("FileType", MetaOp::Equals, "jpeg"),
                test("Title", MetaOp::Missing, ""),
            ],
        ))
        .unwrap();
    let info = h.finish(&id);
    assert_eq!(info.state, JobState::Done);
    let summary = info.summary.unwrap();
    assert_eq!((summary.items_done, summary.items_skipped), (90, 0));
    let batches = batches(&h);
    assert_eq!(
        batches
            .iter()
            .map(|(rows, done, total)| (rows.len(), *done, *total))
            .collect::<Vec<_>>(),
        [(40, 40, 90), (40, 80, 90), (10, 90, 90)]
    );
    let rows: Vec<&MetaRow> = batches.iter().flat_map(|b| &b.0).collect();
    assert_eq!(
        rows.iter().map(|r| r.path.clone()).collect::<Vec<_>>(),
        paths
    );
    for row in rows {
        assert_eq!(row.state, MetaState::Ok);
        assert_eq!(row.values.len(), 2);
        assert_eq!(row.values[0], None);
        assert_eq!(row.values[1].as_ref().unwrap().text, "JPEG");
        assert_eq!(row.matches, [true, false, true, true]);
    }
}

#[test]
fn a_file_that_cannot_be_read_has_a_row_without_values() {
    let (h, f) = setup();
    let mut paths = strings(&[f.file("a.jpg")]);
    paths.push(
        f.file("a.jpg")
            .with_file_name("gone.jpg")
            .to_string_lossy()
            .into_owned(),
    );
    let id = h
        .mgr
        .start(spec(
            paths,
            &["FileType"],
            vec![
                test("FileType", MetaOp::Exists, ""),
                test("FileType", MetaOp::Missing, ""),
            ],
        ))
        .unwrap();
    let info = h.finish(&id);
    assert_eq!(info.state, JobState::Done);
    assert_eq!(info.summary.unwrap().items_skipped, 1);
    let rows = batches(&h).remove(0).0;
    assert_eq!(rows[1].state, MetaState::Unreadable);
    assert_eq!(rows[1].values, [None]);
    // not read: no test matches, `missing` included
    assert_eq!(rows[1].matches, [false, false]);
}

/// ExifTool names a file it could not open and says so in a tag of its own.
#[test]
fn a_file_exiftool_could_not_open_matches_not_even_missing() {
    let (h, f) = setup();
    f.set("mode", "locked");
    let paths = strings(&[f.file("a.jpg"), f.file("locked.jpg")]);
    let tests = vec![test("@taken", MetaOp::Missing, "")];
    let id = h.mgr.start(spec(paths, &["@taken"], tests)).unwrap();
    let info = h.finish(&id);
    assert_eq!(info.summary.unwrap().items_skipped, 1);
    let rows = batches(&h).remove(0).0;
    assert_eq!(
        (rows[0].state, &rows[0].matches[..]),
        (MetaState::Ok, &[true][..])
    );
    assert_eq!(rows[1].state, MetaState::Unreadable);
    assert_eq!(rows[1].matches, [false]);

    let root = f.file("a.jpg").parent().unwrap().to_path_buf();
    let id = h
        .mgr
        .start(search_spec(
            &root,
            serde_json::json!({ "metadata": [{ "key": "@taken", "op": "missing" }] }),
        ))
        .unwrap();
    assert_eq!(h.finish(&id).state, JobState::Done);
    assert_eq!(hit_names(&h), ["a.jpg"]);
}

/// 40 files that read, then a portion with a file the fake hangs on.
fn start_stuck(h: &Harness, f: &Fake) -> String {
    f.set("mode", "stuck");
    let mut files = f.files(40);
    files.push(f.file("stuck.jpg"));
    let id = h.mgr.start(spec(strings(&files), &[], Vec::new())).unwrap();
    f.child_pid();
    id
}

#[test]
fn cancel_ends_the_job_at_once_and_keeps_the_rows_sent() {
    let (h, f) = setup();
    let id = start_stuck(&h, &f);
    let child = f.child_pid();
    // no pause: the job stays running
    h.mgr.pause(&id);
    thread::sleep(Duration::from_millis(50));
    assert_eq!(
        h.mgr.list().iter().find(|j| j.id == id).unwrap().state,
        JobState::Running
    );
    let start = Instant::now();
    h.mgr.cancel(&id);
    let info = h.mgr.wait_finished(&id, WAIT).unwrap();
    assert!(start.elapsed() < Duration::from_secs(5));
    assert_eq!(info.state, JobState::Cancelled);
    assert!(!info.retry_available);
    assert_gone(child);
    let batches = batches(&h);
    assert_eq!(batches.len(), 1, "nothing of the cancelled portion");
    assert_eq!((batches[0].0.len(), batches[0].1), (40, 40));
}

#[test]
fn a_late_error_keeps_the_earlier_rows() {
    let (h, f) = setup();
    f.set("mode", "dirty");
    let id = h
        .mgr
        .start(spec(strings(&f.files(41)), &[], Vec::new()))
        .unwrap();
    let info = h.finish(&id);
    assert_eq!(info.state, JobState::Failed);
    assert_eq!(error_of(&info), Some(FsErrorCode::MetadataFailed));
    assert_eq!(info.summary.as_ref().unwrap().items_done, 40);
    assert!(!info.retry_available);
    assert_eq!(batches(&h).len(), 1);
}

#[test]
fn a_program_that_is_missing_or_too_old_fails_the_job() {
    let (h, f) = setup();
    f.set("version", "12.00");
    let paths = strings(&f.files(1));
    let id = h.mgr.start(spec(paths.clone(), &[], Vec::new())).unwrap();
    let info = h.finish(&id);
    assert_eq!(info.state, JobState::Failed);
    assert_eq!(error_of(&info), Some(FsErrorCode::MetadataToolTooOld));

    let (hub, env) = f.hub();
    env.lock().unwrap().path_dirs = Vec::new();
    h.mgr.set_metadata_hub(Arc::new(hub));
    let id = h.mgr.start(spec(paths.clone(), &[], Vec::new())).unwrap();
    assert_eq!(
        error_of(&h.finish(&id)),
        Some(FsErrorCode::MetadataToolMissing)
    );

    // no hub at all
    let h = Harness::new();
    let id = h.mgr.start(spec(paths, &[], Vec::new())).unwrap();
    let info = h.finish(&id);
    assert_eq!(info.state, JobState::Failed);
    assert_eq!(error_of(&info), Some(FsErrorCode::MetadataToolMissing));
    assert!(batches(&h).is_empty());
}

#[test]
fn what_is_refused_before_the_job_starts() {
    let (h, f) = setup();
    let file = strings(&f.files(1));
    let code = |spec: JobSpec| h.mgr.start(spec).err().map(|e| e.code);
    let paths = |p: &str| spec(vec![p.into()], &[], Vec::new());
    assert_eq!(
        code(paths("remote://p1/a.jpg")),
        Some(FsErrorCode::RemoteUnsupported)
    );
    let mut mixed = file.clone();
    mixed.push("remote://p1/a.jpg".into());
    assert_eq!(
        code(spec(mixed, &[], Vec::new())),
        Some(FsErrorCode::RemoteUnsupported)
    );
    assert_eq!(code(paths("a.jpg")), Some(FsErrorCode::InvalidPath));
    assert_eq!(code(paths("/a/../b.jpg")), Some(FsErrorCode::InvalidPath));
    assert_eq!(
        code(spec(Vec::new(), &[], Vec::new())),
        Some(FsErrorCode::InvalidPath)
    );
    assert_eq!(
        code(spec(vec!["/a.jpg".into(); 20_001], &[], Vec::new())),
        Some(FsErrorCode::TooMany)
    );
    assert_eq!(
        code(spec(file.clone(), &["Model"; 33], Vec::new())),
        Some(FsErrorCode::TooMany)
    );
    assert_eq!(
        code(spec(
            file.clone(),
            &[],
            vec![test("Model", MetaOp::Exists, ""); 17]
        )),
        Some(FsErrorCode::TooMany)
    );
    for key in ["-overwrite_original", "a b", ""] {
        assert_eq!(
            code(spec(file.clone(), &[key], Vec::new())),
            Some(FsErrorCode::InvalidPattern),
            "{key}"
        );
    }
    assert_eq!(
        code(spec(
            file.clone(),
            &[],
            vec![test("Model", MetaOp::Regex, "(")]
        )),
        Some(FsErrorCode::InvalidPattern)
    );
    assert_eq!(h.count(|e| matches!(e, JobEvent::Added { .. })), 0);
    assert!(f.runs().is_empty());
    // a barred group has no value, but it does not stop the others
    let id = h
        .mgr
        .start(spec(
            file.clone(),
            &["System:FileName", "FileType"],
            Vec::new(),
        ))
        .unwrap();
    assert_eq!(h.finish(&id).state, JobState::Done);
    let row = batches(&h).remove(0).0.remove(0);
    assert_eq!(row.values[0], None);
    assert_eq!(row.values[1].as_ref().unwrap().text, "JPEG");
    // the limits themselves are allowed
    let id = h
        .mgr
        .start(spec(
            file,
            &["Model"; 32],
            vec![test("Model", MetaOp::Exists, ""); 16],
        ))
        .unwrap();
    assert_eq!(h.finish(&id).state, JobState::Done);
}

// ---- search with metadata conditions (design 083 E-n) ----

fn search_spec(root: &std::path::Path, extra: serde_json::Value) -> JobSpec {
    let mut criteria = serde_json::json!({
        "roots": [root.to_string_lossy()],
        "metadata": [{ "key": "FileType", "op": "equals", "value": "jpeg" }],
    });
    for (k, v) in extra.as_object().unwrap() {
        criteria[k] = v.clone();
    }
    JobSpec::Search {
        criteria: serde_json::from_value(criteria).unwrap(),
    }
}

/// The names of all hits sent, in order.
fn hit_names(h: &Harness) -> Vec<String> {
    h.events
        .lock()
        .unwrap()
        .iter()
        .filter_map(|e| match e {
            JobEvent::SearchHits { hits, .. } => Some(hits.clone()),
            _ => None,
        })
        .flatten()
        .map(|hit| hit.entry.name)
        .collect()
}

/// `n` files `a000.jpg`…; the folder they are in.
fn numbered(f: &Fake, n: usize) -> (PathBuf, Vec<String>) {
    let names: Vec<String> = (0..n).map(|i| format!("a{i:03}.jpg")).collect();
    let root = f.file(&names[0]).parent().unwrap().to_path_buf();
    for name in &names {
        f.file(name);
    }
    (root, names)
}

#[test]
fn search_finds_by_metadata_in_walk_order() {
    let (h, f) = setup();
    let (root, names) = numbered(&f, 90);
    std::fs::create_dir(root.join("folder.jpg")).unwrap();
    let id = h
        .mgr
        .start(search_spec(&root, serde_json::json!({})))
        .unwrap();
    let info = h.finish(&id);
    assert_eq!(info.state, JobState::Done);
    assert_eq!(hit_names(&h), names);
    assert_eq!(f.runs(), [40, 40, 10]);
    let stats = info.summary.unwrap().search.unwrap();
    assert_eq!((stats.hits, stats.meta_checked), (90, 90));
    assert!(!stats.meta_limit_hit);
}

#[test]
fn search_gives_exiftool_only_what_passed_the_cheap_filters() {
    let (h, f) = setup();
    let root = f.file("keep.jpg").parent().unwrap().to_path_buf();
    f.file("secretname.txt");
    std::fs::create_dir(root.join("folder.jpg")).unwrap();
    let id = h
        .mgr
        .start(search_spec(&root, serde_json::json!({ "name": "*.jpg" })))
        .unwrap();
    assert_eq!(h.finish(&id).state, JobState::Done);
    assert_eq!(hit_names(&h), ["keep.jpg"]);
    let listed = f.log("listed");
    assert!(listed.contains("keep.jpg"));
    assert!(
        !listed.contains("secretname") && !listed.contains("folder.jpg"),
        "{listed}"
    );
}

#[test]
fn search_takes_no_unread_file_not_even_for_missing() {
    let (h, f) = setup();
    f.set("mode", "crash");
    let root = f.file("a.jpg").parent().unwrap().to_path_buf();
    f.file("crash.jpg");
    for op in ["missing", "exists"] {
        let key = if op == "missing" { "Title" } else { "FileType" };
        h.events.lock().unwrap().clear();
        let id = h
            .mgr
            .start(search_spec(
                &root,
                serde_json::json!({ "metadata": [{ "key": key, "op": op }] }),
            ))
            .unwrap();
        assert_eq!(h.finish(&id).state, JobState::Done);
        assert_eq!(hit_names(&h), ["a.jpg"], "{op}");
    }
}

#[test]
fn search_needs_every_condition() {
    let (h, f) = setup();
    let root = f.file("a.jpg").parent().unwrap().to_path_buf();
    let id = h
        .mgr
        .start(search_spec(
            &root,
            serde_json::json!({ "metadata": [
                { "key": "FileType", "op": "exists" },
                { "key": "Title", "op": "exists" },
            ] }),
        ))
        .unwrap();
    assert_eq!(h.finish(&id).state, JobState::Done);
    assert!(hit_names(&h).is_empty());
}

#[test]
fn search_fails_before_walking_when_exiftool_cannot_be_used() {
    let (h, f) = setup();
    let root = f.file("a.jpg").parent().unwrap().to_path_buf();
    let fails = |h: &Harness, code: FsErrorCode| {
        h.events.lock().unwrap().clear();
        let id = h
            .mgr
            .start(search_spec(&root, serde_json::json!({})))
            .unwrap();
        let info = h.finish(&id);
        assert_eq!(info.state, JobState::Failed);
        assert_eq!(error_of(&info), Some(code));
        assert!(info.summary.unwrap().search.is_none());
        assert!(
            !h.events
                .lock()
                .unwrap()
                .iter()
                .any(|e| matches!(e, JobEvent::SearchHits { .. }))
        );
    };
    f.set("version", "12.00");
    fails(&h, FsErrorCode::MetadataToolTooOld);
    let (hub, env) = f.hub();
    env.lock().unwrap().path_dirs = Vec::new();
    h.mgr.set_metadata_hub(Arc::new(hub));
    fails(&h, FsErrorCode::MetadataToolMissing);
    fails(&Harness::new(), FsErrorCode::MetadataToolMissing);
}

#[test]
fn search_keeps_the_hits_when_exiftool_fails_later() {
    let (h, f) = setup();
    f.set("mode", "dirty");
    let (root, names) = numbered(&f, 41);
    let id = h
        .mgr
        .start(search_spec(&root, serde_json::json!({})))
        .unwrap();
    let info = h.finish(&id);
    assert_eq!(info.state, JobState::Failed);
    assert_eq!(error_of(&info), Some(FsErrorCode::MetadataFailed));
    assert_eq!(hit_names(&h), names[..40]);
    assert_eq!(info.summary.unwrap().search.unwrap().meta_checked, 40);
}

#[test]
fn search_cancel_ends_exiftool_in_the_middle_of_a_portion() {
    let (h, f) = setup();
    f.set("mode", "stuck");
    let (root, names) = numbered(&f, 40);
    f.file("stuck.jpg");
    let id = h
        .mgr
        .start(search_spec(&root, serde_json::json!({})))
        .unwrap();
    let child = f.child_pid();
    let start = Instant::now();
    h.mgr.cancel(&id);
    let info = h.mgr.wait_finished(&id, WAIT).unwrap();
    assert!(start.elapsed() < Duration::from_secs(5));
    assert_eq!(info.state, JobState::Cancelled);
    assert_gone(child);
    assert_eq!(hit_names(&h), names);
}

#[test]
fn search_with_conditions_on_a_server_is_refused() {
    let (h, _f) = setup();
    let error = h
        .mgr
        .start(search_spec(
            std::path::Path::new("remote://p1/a"),
            serde_json::json!({}),
        ))
        .unwrap_err();
    assert_eq!(error.code, FsErrorCode::RemoteUnsupported);
}
