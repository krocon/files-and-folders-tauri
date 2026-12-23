//! Tests for the jobs of design 008: group files (copy/move into group folders)
//! and clean folders (delete what the scan listed, checked again).

use super::tests_engine::Harness;
use super::*;
use crate::clean::{CleanKind, find_empty_dirs};
use crate::error::FsErrorCode;
use std::fs;
use std::path::{Path, PathBuf};
use std::sync::{Arc, Mutex};
use tempfile::tempdir;

fn s(p: &Path) -> String {
    p.to_string_lossy().into_owned()
}

fn items(src: &Path, pairs: &[(&str, &str)]) -> Vec<GroupItem> {
    pairs
        .iter()
        .map(|(name, group)| GroupItem {
            path: s(&src.join(name)),
            group: group.to_string(),
        })
        .collect()
}

impl Harness {
    fn group(&self, root: &Path, items: Vec<GroupItem>, transfer: Transfer) -> String {
        self.mgr
            .start(JobSpec::Group {
                root: s(root),
                subdir: None,
                items,
                transfer,
                options: CopyOptions::default(),
            })
            .unwrap()
    }

    fn clean(
        &self,
        roots: &[PathBuf],
        scan_items: Vec<crate::clean::CleanItem>,
        o: CleanOptions,
    ) -> String {
        self.mgr
            .start(JobSpec::Clean {
                roots: roots.iter().map(|r| s(r)).collect(),
                items: scan_items,
                mode: DeleteMode::Permanent,
                options: o,
            })
            .unwrap()
    }
}

fn music() -> (tempfile::TempDir, PathBuf, PathBuf) {
    let d = tempdir().unwrap();
    let src = d.path().join("Quelle ä");
    let dst = d.path().join("Ziel");
    fs::create_dir_all(&src).unwrap();
    fs::create_dir_all(&dst).unwrap();
    for n in [
        "Band - Titel 01.mp3",
        "Band - Titel 02.mp3",
        "Über alles 01.mp3",
        "Über alles 02.mp3",
    ] {
        fs::write(src.join(n), n).unwrap();
    }
    (d, src, dst)
}

#[test]
fn group_copy_and_move_into_new_and_existing_group_folders() {
    let h = Harness::new();
    let (_d, src, dst) = music();
    fs::create_dir(dst.join("Über alles")).unwrap(); // exists: merged into
    fs::write(dst.join("Über alles/bleibt.txt"), "x").unwrap();
    let pairs = [
        ("Band - Titel 01.mp3", "Band - Titel"),
        ("Band - Titel 02.mp3", "Band - Titel"),
        ("Über alles 01.mp3", "Über alles"),
        ("Über alles 02.mp3", "Über alles"),
    ];
    let id = h.group(&dst, items(&src, &pairs), Transfer::Copy);
    let info = h.finish(&id);
    assert_eq!(info.state, JobState::Done, "{:?}", info.summary);
    assert_eq!(
        fs::read_to_string(dst.join("Band - Titel/Band - Titel 02.mp3")).unwrap(),
        "Band - Titel 02.mp3"
    );
    assert!(dst.join("Über alles/Über alles 01.mp3").is_file());
    assert!(dst.join("Über alles/bleibt.txt").is_file());
    assert!(
        src.join("Band - Titel 01.mp3").is_file(),
        "copy keeps the source"
    );
    // move into the source folder itself; the conflict-free entries just move
    let id = h.group(&src, items(&src, &pairs), Transfer::Move);
    let info = h.finish(&id);
    assert_eq!(info.state, JobState::Done, "{:?}", info.summary);
    assert!(!src.join("Band - Titel 01.mp3").exists());
    assert!(src.join("Band - Titel/Band - Titel 01.mp3").is_file());
    assert!(src.join("Über alles/Über alles 02.mp3").is_file());
    // again: everything is in its group already – skipped, nothing happens
    let again = vec![GroupItem {
        path: s(&src.join("Über alles/Über alles 02.mp3")),
        group: "Über alles".into(),
    }];
    let id = h.group(&src, again, Transfer::Move);
    let info = h.finish(&id);
    assert_eq!(info.state, JobState::Done);
    assert_eq!(info.summary.unwrap().items_skipped, 1);
    assert!(src.join("Über alles/Über alles 02.mp3").is_file());
}

#[test]
fn group_conflicts_go_through_the_engine() {
    let h = Harness::new();
    let (_d, src, dst) = music();
    fs::create_dir(dst.join("Band - Titel")).unwrap();
    fs::write(dst.join("Band - Titel/Band - Titel 01.mp3"), "alt").unwrap();
    let pairs = [
        ("Band - Titel 01.mp3", "Band - Titel"),
        ("Band - Titel 02.mp3", "Band - Titel"),
    ];
    let id = h.group(&dst, items(&src, &pairs), Transfer::Move);
    let c = h.conflict(&id);
    assert_eq!(c.kind, ConflictKind::Exists);
    h.mgr
        .resolve_conflict(&id, c.conflict_id, Decision::Skip, false);
    let info = h.finish(&id);
    assert_eq!(info.state, JobState::Done, "{:?}", info.summary);
    assert_eq!(
        fs::read_to_string(dst.join("Band - Titel/Band - Titel 01.mp3")).unwrap(),
        "alt"
    );
    assert!(
        src.join("Band - Titel 01.mp3").is_file(),
        "skipped: the source stays"
    );
    assert!(dst.join("Band - Titel/Band - Titel 02.mp3").is_file());
}

#[test]
fn group_errors_per_group_invalid_names_files_links_and_into_itself() {
    let h = Harness::new();
    let (_d, src, dst) = music();
    fs::write(dst.join("Datei"), "x").unwrap(); // a file with the group's name
    fs::create_dir(src.join("Band")).unwrap();
    #[cfg_attr(not(unix), allow(unused_mut))] // a link is added on Unix only
    let mut list = items(
        &src,
        &[
            ("Band - Titel 01.mp3", "a/b"),   // invalid group name
            ("Band - Titel 02.mp3", "Datei"), // name taken by a file
            ("Über alles 01.mp3", ".."),      // invalid
            ("Über alles 02.mp3", "Gut"),     // fine
        ],
    );
    #[cfg(unix)]
    {
        let outside = _d.path().join("draußen");
        fs::create_dir(&outside).unwrap();
        std::os::unix::fs::symlink(&outside, dst.join("Link")).unwrap();
        fs::write(src.join("über link.txt"), "x").unwrap();
        list.push(GroupItem {
            path: s(&src.join("über link.txt")),
            group: "Link".into(),
        });
    }
    let id = h.group(&dst, list, Transfer::Move);
    let info = h.finish(&id);
    assert_eq!(info.state, JobState::DoneWithErrors);
    let sum = info.summary.unwrap();
    assert_eq!(sum.items_done, 1);
    assert!(dst.join("Gut/Über alles 02.mp3").is_file());
    assert!(src.join("Band - Titel 01.mp3").is_file() && src.join("Band - Titel 02.mp3").is_file());
    assert!(fs::read_dir(_d.path().join("Ziel")).unwrap().count() >= 2);
    #[cfg(unix)]
    {
        assert_eq!(sum.items_failed, 4);
        assert!(
            src.join("über link.txt").is_file(),
            "never moved through a link"
        );
        assert_eq!(fs::read_dir(_d.path().join("draußen")).unwrap().count(), 0);
    }
    // a folder grouped into itself (source folder as root, group = its own name)
    let id = h.group(&src, items(&src, &[("Band", "Band")]), Transfer::Move);
    let info = h.finish(&id);
    assert_eq!(info.state, JobState::DoneWithErrors);
    assert_eq!(
        info.summary.unwrap().errors[0].error.code,
        FsErrorCode::TargetInsideSource
    );
    assert!(src.join("Band").is_dir());
}

#[test]
fn group_refuses_dangerous_moves_and_empty_requests() {
    let h = Harness::new();
    let e = h
        .mgr
        .start(JobSpec::Group {
            root: "/tmp".into(),
            subdir: None,
            items: vec![],
            transfer: Transfer::Copy,
            options: CopyOptions::default(),
        })
        .unwrap_err();
    assert_eq!(e.code, FsErrorCode::InvalidPath);
    // the root of the system drive (`/`, Windows `C:\`) is never moved
    let d = tempdir().unwrap();
    let e = h
        .mgr
        .start(JobSpec::Group {
            root: s(d.path()),
            subdir: None,
            items: vec![GroupItem {
                path: s(&crate::test_paths::abs("/")),
                group: "x".into(),
            }],
            transfer: Transfer::Move,
            options: CopyOptions::default(),
        })
        .unwrap_err();
    assert_eq!(e.code, FsErrorCode::DangerousPath);
}

// ---- clean ----

fn clean_tree() -> (tempfile::TempDir, PathBuf) {
    let d = tempdir().unwrap();
    let root = d.path().join("Start ü");
    fs::create_dir_all(root.join("a/b/c")).unwrap();
    fs::create_dir_all(root.join("mac 🍏")).unwrap();
    fs::write(root.join("mac 🍏/.DS_Store"), "x").unwrap();
    fs::create_dir_all(root.join("old")).unwrap();
    fs::write(root.join("old/x.bak"), "x").unwrap();
    fs::write(root.join("keep.txt"), "x").unwrap();
    // an empty sibling above the start folder: must survive everything
    fs::create_dir(d.path().join("leer daneben")).unwrap();
    (d, root)
}

fn full_options() -> CleanOptions {
    CleanOptions {
        junk: vec![".DS_Store".into()],
        patterns: vec!["*.bak".into()],
        ..CleanOptions::default()
    }
}

#[test]
fn clean_deletes_children_first_and_nothing_outside_the_start_folder() {
    let h = Harness::new();
    let (d, root) = clean_tree();
    let o = full_options();
    let scan = find_empty_dirs(std::slice::from_ref(&root), &o).unwrap();
    assert_eq!(scan.items.len(), 6, "{:?}", scan.items); // a, b, c, mac, old, x.bak
    // the order does not matter for the job: it sorts children first itself
    let mut list = scan.items.clone();
    list.reverse();
    let id = h.clean(std::slice::from_ref(&root), list, o);
    let info = h.finish(&id);
    assert_eq!(info.state, JobState::Done, "{:?}", info.summary);
    let mut left: Vec<String> = fs::read_dir(&root)
        .unwrap()
        .map(|e| e.unwrap().file_name().to_string_lossy().into_owned())
        .collect();
    left.sort();
    assert_eq!(left, ["keep.txt"]);
    assert!(root.is_dir(), "the start folder stays");
    assert!(
        d.path().join("leer daneben").is_dir(),
        "never above the start folder"
    );
}

#[test]
fn clean_rechecks_every_entry() {
    let h = Harness::new();
    let (d, root) = clean_tree();
    let o = full_options();
    let scan = find_empty_dirs(std::slice::from_ref(&root), &o).unwrap();
    // after the scan: a new file in a/b – b and a stay, c goes
    fs::write(root.join("a/b/neu.txt"), "neu").unwrap();
    let mut list = scan.items.clone();
    // forged entries: outside the start folder, the start folder itself, a file not matching
    list.push(crate::clean::CleanItem {
        path: s(&d.path().join("leer daneben")),
        kind: CleanKind::Dir,
        ..Default::default()
    });
    list.push(crate::clean::CleanItem {
        path: s(&root),
        kind: CleanKind::Dir,
        ..Default::default()
    });
    list.push(crate::clean::CleanItem {
        path: s(&root.join("keep.txt")),
        kind: CleanKind::File,
        ..Default::default()
    });
    // `..` refuses the whole job before it starts (external review #1)
    let mut with_up = list.clone();
    with_up.push(crate::clean::CleanItem {
        path: s(&root.join("..").join("leer daneben")),
        kind: CleanKind::Dir,
        ..Default::default()
    });
    let refused = h.mgr.start(JobSpec::Clean {
        roots: vec![s(&root)],
        items: with_up,
        mode: DeleteMode::Permanent,
        options: o.clone(),
    });
    assert_eq!(refused.unwrap_err().code, FsErrorCode::InvalidPath);
    let id = h.clean(std::slice::from_ref(&root), list, o);
    let info = h.finish(&id);
    assert_eq!(info.state, JobState::DoneWithErrors);
    let sum = info.summary.unwrap();
    assert_eq!(sum.items_failed, 5, "{:?}", sum.errors);
    assert!(root.join("a/b/neu.txt").is_file());
    assert!(!root.join("a/b/c").exists());
    assert!(root.join("keep.txt").is_file());
    assert!(d.path().join("leer daneben").is_dir());
    assert!(!root.join("old").exists() && !root.join("mac 🍏").exists());
}

#[cfg(unix)]
#[test]
fn clean_never_deletes_through_a_link() {
    let h = Harness::new();
    let d = tempdir().unwrap();
    let root = d.path().join("start");
    let outside = d.path().join("outside");
    fs::create_dir_all(outside.join("empty")).unwrap();
    fs::write(outside.join("x.bak"), "x").unwrap();
    fs::create_dir_all(root.join("real/empty")).unwrap();
    fs::write(root.join("real/x.bak"), "x").unwrap();
    let o = CleanOptions {
        patterns: vec!["*.bak".into()],
        ..CleanOptions::default()
    };
    let scan = find_empty_dirs(std::slice::from_ref(&root), &o).unwrap();
    assert_eq!(scan.items.len(), 3);
    // swap the scanned folder for a link to the outside before the job runs
    fs::rename(root.join("real"), d.path().join("moved")).unwrap();
    std::os::unix::fs::symlink(&outside, root.join("real")).unwrap();
    let id = h.clean(std::slice::from_ref(&root), scan.items, o);
    let info = h.finish(&id);
    assert_eq!(info.state, JobState::DoneWithErrors);
    assert!(outside.join("empty").is_dir() && outside.join("x.bak").is_file());
    assert!(root.join("real").is_symlink());
}

#[test]
fn clean_with_the_start_folder_and_cancel() {
    let h = Harness::new();
    let d = tempdir().unwrap();
    let root = d.path().join("ganz leer");
    for i in 0..50 {
        fs::create_dir_all(root.join(format!("d{i}/inner"))).unwrap();
    }
    let o = CleanOptions {
        include_roots: true,
        ..CleanOptions::default()
    };
    let scan = find_empty_dirs(std::slice::from_ref(&root), &o).unwrap();
    assert_eq!(scan.items.len(), 101);
    assert_eq!(
        scan.items.last().unwrap().path,
        s(&root),
        "the start folder comes last"
    );
    // cancelled while queued behind a job that waits for a decision: nothing deleted
    let blocker_dir = d.path().join("blocker");
    fs::create_dir(&blocker_dir).unwrap();
    let f = d.path().join("f");
    fs::write(&f, "new").unwrap();
    fs::write(blocker_dir.join("f"), "old").unwrap();
    let first = h.copy(&[&f], &blocker_dir, false);
    let c = h.conflict(&first);
    let id = h.clean(std::slice::from_ref(&root), scan.items.clone(), o.clone());
    h.mgr.cancel(&id);
    h.mgr
        .resolve_conflict(&first, c.conflict_id, Decision::Skip, false);
    let info = h.finish(&id);
    assert_eq!(info.state, JobState::Cancelled);
    assert_eq!(fs::read_dir(&root).unwrap().count(), 50);
    let id = h.clean(std::slice::from_ref(&root), scan.items, o);
    let info = h.finish(&id);
    assert_eq!(info.state, JobState::Done, "{:?}", info.summary);
    assert!(!root.exists());
    assert!(d.path().is_dir());
}

/// Review 008 #5: a group move cancelled while planning renames nothing.
#[test]
fn group_move_cancelled_while_planning_moves_nothing() {
    let (_d, src, dst) = music();
    let pairs: Vec<(PathBuf, PathBuf)> = ["Band - Titel 01.mp3", "Über alles 01.mp3"]
        .iter()
        .map(|n| (src.join(n), dst.clone()))
        .collect();
    let control = Control::default();
    control.cancel();
    let (state, summary) = copy::run_pairs(
        "j",
        &pairs,
        &CopyOptions::default(),
        copy::Mode::Move { force_copy: false },
        Summary::default(),
        &control,
        &|_| {},
    );
    assert_eq!(state, JobState::Cancelled);
    assert_eq!(summary.items_done, 0);
    assert!(src.join("Band - Titel 01.mp3").exists());
    assert!(!dst.join("Band - Titel 01.mp3").exists());
}

// ---- search (design 009) ----

fn search_spec(root: &Path, name: &str) -> JobSpec {
    let criteria: crate::search::SearchCriteria = serde_json::from_value(serde_json::json!({
        "roots": [s(root)],
        "name": name,
        "maxHits": 100000,
    }))
    .unwrap();
    JobSpec::Search { criteria }
}

#[test]
fn search_streams_batches_and_reports_stats() {
    let d = tempdir().unwrap();
    for i in 0..1200 {
        fs::write(d.path().join(format!("f {i} ü.txt")), b"").unwrap();
    }
    fs::create_dir(d.path().join("sub")).unwrap();
    let h = Harness::new();
    let id = h.mgr.start(search_spec(d.path(), "*.txt")).unwrap();
    let info = h.finish(&id);
    assert_eq!(info.state, JobState::Done);
    let summary = info.summary.unwrap();
    let stats = summary.search.unwrap();
    assert_eq!(stats.hits, 1200);
    assert_eq!(stats.dirs_scanned, 2);
    assert_eq!(summary.items_done, 1200);
    let batches: Vec<(usize, u64)> = h
        .events
        .lock()
        .unwrap()
        .iter()
        .filter_map(|e| match e {
            JobEvent::SearchHits { id: i, hits, stats } if *i == id => {
                Some((hits.len(), stats.hits))
            }
            _ => None,
        })
        .collect();
    assert!(batches.len() >= 3, "1200 hits come in batches: {batches:?}");
    assert!(batches.iter().all(|(n, _)| *n <= search::BATCH_HITS));
    assert_eq!(batches.iter().map(|(n, _)| n).sum::<usize>(), 1200);
    assert_eq!(
        batches.last().unwrap().1,
        1200,
        "final batch has the final stats"
    );
    // hits are not kept in the job info (only the spec and the summary)
    assert!(!format!("{:?}", h.mgr.list()).contains("f 1 ü.txt"));
    // helper job: quitting needs no confirmation
    assert_eq!(h.mgr.active_count(), 0);
}

#[test]
fn search_fails_on_bad_pattern_or_missing_root_and_reports_unreadable() {
    let d = tempdir().unwrap();
    let h = Harness::new();
    let JobSpec::Search { mut criteria } = search_spec(d.path(), "(") else {
        panic!()
    };
    criteria.name_mode = crate::search::NameMode::Regex;
    let err = h
        .mgr
        .start(JobSpec::Search {
            criteria: criteria.clone(),
        })
        .unwrap_err();
    assert_eq!(err.code, FsErrorCode::InvalidPattern);
    let missing = d.path().join("missing");
    let id = h.mgr.start(search_spec(&missing, "")).unwrap();
    let info = h.finish(&id);
    assert_eq!(info.state, JobState::Failed);
    assert_eq!(
        info.summary.unwrap().error.unwrap().code,
        FsErrorCode::NotFound
    );
    // one root missing of two: done with errors, the other root is searched
    fs::write(d.path().join("a.txt"), b"").unwrap();
    let JobSpec::Search { mut criteria } = search_spec(d.path(), "a.txt") else {
        panic!()
    };
    criteria.roots.push(s(&missing));
    let id = h.mgr.start(JobSpec::Search { criteria }).unwrap();
    let info = h.finish(&id);
    assert_eq!(info.state, JobState::DoneWithErrors);
    let summary = info.summary.unwrap();
    assert_eq!(summary.items_done, 1);
    assert_eq!(summary.items_failed, 1);
    assert_eq!(summary.errors[0].path, s(&missing));
}

#[test]
fn search_cancel_reacts_fast() {
    let d = tempdir().unwrap();
    for i in 0..40 {
        let sub = d.path().join(format!("d{i}"));
        fs::create_dir(&sub).unwrap();
        for j in 0..250 {
            fs::write(sub.join(format!("{j}.txt")), b"").unwrap();
        }
    }
    let h = Harness::new();
    // content search makes the walk slow enough to cancel in the middle
    let JobSpec::Search { mut criteria } = search_spec(d.path(), "") else {
        panic!()
    };
    criteria.content = Some(crate::search::ContentQuery {
        text: "never".into(),
        case_sensitive: false,
        max_file_size: None,
    });
    let id = h.mgr.start(JobSpec::Search { criteria }).unwrap();
    std::thread::sleep(std::time::Duration::from_millis(20));
    let t = std::time::Instant::now();
    h.mgr.cancel(&id);
    let info = h.finish(&id);
    let elapsed = t.elapsed();
    // Generous budget for slow/contended Windows CI runners while still proving cancel broke out
    // well before content-scanning all 10 000 files.
    assert!(
        elapsed < std::time::Duration::from_secs(2),
        "cancel took {elapsed:?}"
    );
    assert!(matches!(info.state, JobState::Cancelled | JobState::Done));
}

/// Review 009 #10: finished helper jobs (search, count, folder size) leave the
/// manager as soon as their end was reported – the list does not grow with
/// every search. Waiting for them still works.
#[test]
fn finished_helper_jobs_are_removed_after_their_end() {
    helper_jobs_removed(Harness::new());
}

/// CI Windows 22.10.2026: the job leaves `list()` under the lock, `Removed` is sent
/// after it – a test that waited for an empty list and then read the events missed
/// the event now and then. A slow sink makes that gap wide on every system.
#[test]
fn removed_event_may_come_after_the_list_is_empty() {
    let events: Arc<Mutex<Vec<JobEvent>>> = Arc::default();
    let sink_events = events.clone();
    let mgr = JobManager::new(Arc::new(move |e: &JobEvent| {
        if matches!(e, JobEvent::Removed { .. }) {
            std::thread::sleep(std::time::Duration::from_millis(80));
        }
        sink_events.lock().unwrap().push(e.clone())
    }));
    helper_jobs_removed(Harness { mgr, events });
}

fn helper_jobs_removed(h: Harness) {
    let d = tempdir().unwrap();
    fs::write(d.path().join("a.txt"), b"").unwrap();
    let search = h.mgr.start(search_spec(d.path(), "*.txt")).unwrap();
    let count = h
        .mgr
        .start(JobSpec::Count {
            paths: vec![s(d.path())],
        })
        .unwrap();
    let size = h.mgr.start(JobSpec::DirSize { path: s(d.path()) }).unwrap();
    for id in [&search, &count, &size] {
        assert!(h.finish(id).state.is_finished());
    }
    // `finish` may return before the removal, and the list may be empty before the
    // `Removed` event was sent: wait for the events, never hold their lock while waiting
    let ids = [&search, &count, &size];
    let removed_at = |events: &[JobEvent], id: &str| {
        events
            .iter()
            .position(|e| matches!(e, JobEvent::Removed { ids } if ids.iter().any(|i| i == id)))
    };
    let deadline = std::time::Instant::now() + std::time::Duration::from_secs(5);
    loop {
        let all = {
            let events = h.events.lock().unwrap();
            ids.iter().all(|id| removed_at(&events, id).is_some())
        };
        if all {
            break;
        }
        assert!(std::time::Instant::now() < deadline, "no removed event");
        std::thread::sleep(std::time::Duration::from_millis(5));
    }
    assert!(h.mgr.list().is_empty(), "{:?}", h.mgr.list());
    let events = h.events.lock().unwrap().clone();
    for id in ids {
        let finished = events
            .iter()
            .position(|e| matches!(e, JobEvent::Finished { id: i, .. } if i == id))
            .unwrap();
        assert!(
            finished < removed_at(&events, id).unwrap(),
            "the end is reported first"
        );
    }
    assert_eq!(h.finish(&search).summary.unwrap().items_done, 1);
}

/// Design 045: a series folder with release folders (video, `.nfo`, `Sample/`).
fn series_tree() -> (tempfile::TempDir, PathBuf) {
    let d = tempdir().unwrap();
    let root = d.path().join("Die Kirche bleibt im Dorf");
    for (s, e) in [(1, 1), (1, 2), (2, 1)] {
        let rel = root.join(format!("Die.Kirche.S{s:02}E{e:02}.German-DMPD"));
        let f = format!("die.kirche.s{s:02}e{e:02}.german-dmpd");
        fs::create_dir_all(rel.join("Sample")).unwrap();
        fs::write(rel.join(format!("{f}.mkv")), &f).unwrap();
        fs::write(rel.join(format!("{f}.nfo")), "nfo").unwrap();
        fs::write(rel.join(format!("Sample/{f}-sample.mkv")), "sample").unwrap();
    }
    (d, root)
}

fn series_items(root: &Path) -> Vec<GroupItem> {
    [(1, 1, "S01"), (1, 2, "S01"), (2, 1, "S02")]
        .iter()
        .map(|(s, e, g)| GroupItem {
            path: s_(root, *s, *e),
            group: g.to_string(),
        })
        .collect()
}

fn s_(root: &Path, season: u32, ep: u32) -> String {
    s(&root
        .join(format!("Die.Kirche.S{season:02}E{ep:02}.German-DMPD"))
        .join(format!("die.kirche.s{season:02}e{ep:02}.german-dmpd.mkv")))
}

#[test]
fn series_copy_from_release_folders_into_season_folders() {
    let h = Harness::new();
    let (_d, root) = series_tree();
    let id = h.group(&root, series_items(&root), Transfer::Copy);
    let info = h.finish(&id);
    assert_eq!(info.state, JobState::Done, "{:?}", info.summary);
    assert_eq!(
        fs::read_to_string(root.join("S01/die.kirche.s01e02.german-dmpd.mkv")).unwrap(),
        "die.kirche.s01e02.german-dmpd"
    );
    assert!(root.join("S02/die.kirche.s02e01.german-dmpd.mkv").is_file());
    assert!(!root.join("S01/die.kirche.s01e01.german-dmpd.nfo").exists());
    assert!(
        PathBuf::from(s_(&root, 1, 1)).is_file(),
        "copy keeps the source"
    );
    // a second run: the copies in the season folders are where they belong
    let again = vec![GroupItem {
        path: s(&root.join("S01/die.kirche.s01e01.german-dmpd.mkv")),
        group: "S01".into(),
    }];
    let info = h.finish(&h.group(&root, again, Transfer::Copy));
    assert_eq!(info.summary.unwrap().items_skipped, 1);
}

#[test]
fn series_move_then_clean_removes_only_release_folders_with_extras() {
    let h = Harness::new();
    let (d, root) = series_tree();
    fs::write(root.join("S02"), "a file in the way").unwrap();
    let info = h.finish(&h.group(&root, series_items(&root), Transfer::Move));
    // season 2 fails as a group (a file named S02), season 1 moves
    assert_eq!(info.state, JobState::DoneWithErrors, "{:?}", info.summary);
    assert!(root.join("S01/die.kirche.s01e01.german-dmpd.mkv").is_file());
    assert!(PathBuf::from(s_(&root, 2, 1)).is_file(), "season 2 stays");
    // clean the release folders of the moved files: extras only → the whole folder goes
    let tops: Vec<PathBuf> = [(1, 1), (1, 2), (2, 1)]
        .iter()
        .map(|(s, e)| root.join(format!("Die.Kirche.S{s:02}E{e:02}.German-DMPD")))
        .collect();
    let o = CleanOptions {
        include_roots: true,
        junk: vec!["*.nfo".into(), "*-sample.*".into()],
        ..CleanOptions::default()
    };
    // the frontend passes only the folders of files that really moved (design 045 E4)
    let moved = &tops[..2];
    let scan = find_empty_dirs(moved, &o).unwrap();
    assert_eq!(scan.items.len(), 4, "{:?}", scan.items); // 2 × (Sample, release)
    let info = h.finish(&h.clean(moved, scan.items.clone(), o));
    assert_eq!(info.state, JobState::Done, "{:?}", info.summary);
    assert!(!tops[0].exists() && !tops[1].exists());
    assert!(
        tops[2].join("Sample").is_dir(),
        "season 2 kept its video – untouched"
    );
    assert!(PathBuf::from(s_(&root, 2, 1)).is_file());
    assert!(root.join("S01").is_dir() && d.path().join("Die Kirche bleibt im Dorf").is_dir());
}

#[test]
fn clean_with_junk_patterns_rechecks_new_content() {
    let h = Harness::new();
    let (_d, root) = series_tree();
    let rel = root.join("Die.Kirche.S01E01.German-DMPD");
    fs::remove_file(rel.join("die.kirche.s01e01.german-dmpd.mkv")).unwrap();
    let o = CleanOptions {
        include_roots: true,
        junk: vec!["*.nfo".into(), "*-sample.*".into()],
        ..CleanOptions::default()
    };
    let scan = find_empty_dirs(std::slice::from_ref(&rel), &o).unwrap();
    assert_eq!(scan.items.len(), 2);
    // a new file arrives before the job runs: the folder is not junk-only any more
    fs::write(rel.join("neu.mkv"), "x").unwrap();
    let info = h.finish(&h.clean(std::slice::from_ref(&rel), scan.items, o));
    assert_eq!(info.state, JobState::DoneWithErrors, "{:?}", info.summary);
    assert!(
        rel.join("neu.mkv").is_file() && rel.join("die.kirche.s01e01.german-dmpd.nfo").is_file()
    );
    // design 077 E3/E6: the folder that stays is not gutted – 045 let `Sample/` go here
    assert!(rel.join("Sample").is_dir(), "not gutted");
    // both are reported: the folder (not empty any more) and its extras-only child
    assert_eq!(info.summary.unwrap().items_failed, 2);
}

// ---- design 077: residues go as a whole, decided again by the walk of the scan ----

fn release_options() -> CleanOptions {
    CleanOptions {
        include_roots: true,
        junk: [".DS_Store", "*.nfo"].map(String::from).to_vec(),
        large_junk: vec!["*-sample.*".into()],
        junk_max_bytes: 1000,
        large_junk_max_bytes: 100_000,
        ..CleanOptions::default()
    }
}

/// Three release folders: extras only (`a`, `b`), and one with a film (`film`).
fn residue_tree() -> (tempfile::TempDir, Vec<PathBuf>) {
    let d = tempdir().unwrap();
    let base = d.path().join("Filme ö");
    let mut roots = Vec::new();
    for n in ["a", "b", "film"] {
        let r = base.join(format!("{n} (2025)"));
        fs::create_dir_all(r.join("Rel/Sample")).unwrap();
        fs::write(r.join("Rel/x.nfo"), "nfo").unwrap();
        fs::write(r.join("Rel/Sample/x-sample.mkv"), "sample").unwrap();
        roots.push(r);
    }
    fs::write(roots[2].join("Rel/film.mkv"), "film").unwrap();
    fs::create_dir(roots[2].join("leer")).unwrap();
    (d, roots)
}

fn count_entries(dir: &Path) -> usize {
    fs::read_dir(dir)
        .unwrap()
        .map(|e| {
            let p = e.unwrap().path();
            1 + if p.is_dir() { count_entries(&p) } else { 0 }
        })
        .sum()
}

#[test]
fn clean_removes_residues_as_a_whole_and_keeps_the_rest() {
    let h = Harness::new();
    let (d, roots) = residue_tree();
    let o = release_options();
    let scan = find_empty_dirs(&roots, &o).unwrap();
    // a: 3 folders, b: 3 folders, film: only its empty folder
    assert_eq!(scan.items.len(), 7, "{:?}", scan.items);
    let before = count_entries(&roots[2]);
    let info = h.finish(&h.clean(&roots, scan.items, o));
    assert_eq!(info.state, JobState::Done, "{:?}", info.summary);
    let sum = info.summary.unwrap();
    assert_eq!((sum.items_done, sum.items_failed), (7, 0));
    assert_eq!(sum.bytes_done, 2 * 9, "nfo + sample of two folders");
    assert!(!roots[0].exists() && !roots[1].exists());
    assert!(roots[2].join("Rel/film.mkv").is_file());
    assert!(roots[2].join("Rel/x.nfo").is_file() && roots[2].join("Rel/Sample").is_dir());
    assert_eq!(count_entries(&roots[2]), before - 1, "only `leer` went");
    assert!(
        d.path().join("Filme ö").is_dir(),
        "never above a start folder"
    );
}

/// Marc's folders from prompt 077: three residues go, the comics stay.
#[cfg(unix)]
#[test]
fn clean_marcs_tree() {
    let h = Harness::new();
    let d = tempdir().unwrap();
    let roots = crate::clean::tests::marcs_tree(d.path());
    let o = crate::clean::tests::release();
    let scan = find_empty_dirs(&roots, &o).unwrap();
    let info = h.finish(&h.clean(&roots, scan.items, o));
    assert_eq!(info.state, JobState::Done, "{:?}", info.summary);
    let sum = info.summary.unwrap();
    assert_eq!(sum.items_done, 11);
    assert_eq!(sum.bytes_done, 736 + 647 + 212_024_204);
    let left: Vec<String> = fs::read_dir(d.path())
        .unwrap()
        .map(|e| e.unwrap().file_name().to_string_lossy().into_owned())
        .collect();
    assert_eq!(left, ["Lustiges Taschenbuch - Europareise 01-03"]);
    assert_eq!(fs::read_dir(&roots[0]).unwrap().count(), 3);
}

/// Addendum 26.11.2026: the subtitles of a release leftover go with it – as one unit.
#[test]
fn clean_takes_subtitles_with_a_release_leftover() {
    let h = Harness::new();
    let d = tempdir().unwrap();
    let root = crate::clean::tests::tigerland(d.path());
    let o = crate::clean::tests::release();
    let scan = find_empty_dirs(std::slice::from_ref(&root), &o).unwrap();
    assert_eq!(scan.items.len(), 5, "{:?}", scan.items);
    let info = h.finish(&h.clean(std::slice::from_ref(&root), scan.items, o));
    assert_eq!(info.state, JobState::Done, "{:?}", info.summary);
    let sum = info.summary.unwrap();
    assert_eq!((sum.items_done, sum.items_failed), (5, 0));
    assert_eq!(sum.bytes_done, crate::clean::tests::TIGERLAND_BYTES);
    assert!(!root.exists());
    assert!(d.path().is_dir());
}

/// Third addendum 26.11.2026: nothing marked – the scan judges the subfolders of the
/// panel's folder, and the job gets them as its start folders, as if they were marked.
#[cfg(unix)]
#[test]
fn clean_takes_the_leftovers_below_the_panel_folder() {
    let h = Harness::new();
    let d = tempdir().unwrap();
    let dir = crate::clean::tests::filme(d.path());
    let o = CleanOptions {
        include_roots: false,
        child_roots: true,
        ..crate::clean::tests::release()
    };
    let scan = find_empty_dirs(std::slice::from_ref(&dir), &o).unwrap();
    assert!(scan.child_roots);
    let roots: Vec<PathBuf> = scan.roots.iter().map(|r| PathBuf::from(&r.path)).collect();
    // the options as the scan had them name the panel's folder: the job refuses every
    // start folder then – nothing goes by mistake
    let info = h.finish(&h.clean(&roots, scan.items.clone(), o.clone()));
    assert_eq!(info.state, JobState::DoneWithErrors, "{:?}", info.summary);
    assert!(dir.join("Tigerland (2000)").is_dir() && dir.join("leer").is_dir());
    // as the dialog sends them: the subfolders are start folders that may go
    let job = CleanOptions {
        include_roots: true,
        child_roots: false,
        ..o
    };
    let info = h.finish(&h.clean(&roots, scan.items, job));
    assert_eq!(info.state, JobState::Done, "{:?}", info.summary);
    let mut left: Vec<String> = fs::read_dir(&dir)
        .unwrap()
        .map(|e| e.unwrap().file_name().to_string_lossy().into_owned())
        .collect();
    left.sort();
    assert_eq!(
        left,
        [
            ".DS_Store",
            ".versteckt",
            "Film ä",
            "Programm.app",
            "link",
            "lose.nfo",
            "rename.sh"
        ]
    );
    // the film's folder was not gutted
    assert!(dir.join("Film ä/Sample/film-sample.mkv").is_file());
    assert!(dir.join(".versteckt/leer").is_dir());
}

/// Second addendum 26.11.2026: the pictures of a release (in `Proof`, or named like
/// their folder) go with the leftover, too.
#[test]
fn clean_takes_pictures_with_a_release_leftover() {
    let h = Harness::new();
    let d = tempdir().unwrap();
    let root = crate::clean::tests::schrei(d.path());
    let o = crate::clean::tests::release();
    let scan = find_empty_dirs(std::slice::from_ref(&root), &o).unwrap();
    assert_eq!(scan.items.len(), 5, "{:?}", scan.items);
    let info = h.finish(&h.clean(std::slice::from_ref(&root), scan.items, o));
    assert_eq!(info.state, JobState::Done, "{:?}", info.summary);
    let sum = info.summary.unwrap();
    assert_eq!((sum.items_done, sum.items_failed), (5, 0));
    assert_eq!(sum.bytes_done, crate::clean::tests::SCHREI_BYTES);
    assert!(!root.exists());
    assert!(d.path().is_dir());
}

/// The job decides again: a picture that came into `Proof` after the preview is too
/// large to be one of the release – the folder stays, nothing of it is touched.
#[test]
fn clean_never_takes_a_picture_that_is_no_companion() {
    let h = Harness::new();
    let d = tempdir().unwrap();
    let root = crate::clean::tests::schrei(d.path());
    let rel = root.join(crate::clean::tests::SCHREI_RELEASE);
    let o = crate::clean::tests::release();
    let scan = find_empty_dirs(std::slice::from_ref(&root), &o).unwrap();
    // after the preview the real extras went: pictures and subtitles are content
    fs::remove_file(rel.join(format!(
        "{}.nfo",
        crate::clean::tests::SCHREI_RELEASE.to_lowercase()
    )))
    .unwrap();
    fs::remove_dir_all(rel.join("Sample")).unwrap();
    let info = h.finish(&h.clean(std::slice::from_ref(&root), scan.items, o));
    assert_eq!(info.state, JobState::DoneWithErrors, "{:?}", info.summary);
    assert_eq!(fs::read_dir(rel.join("Proof")).unwrap().count(), 1);
    assert_eq!(fs::read_dir(rel.join("Subs")).unwrap().count(), 4);
    assert_eq!(fs::read_dir(&rel).unwrap().count(), 3);
}

/// The job decides again: subtitles are no extras without a real one, and never
/// next to content – whatever the list says.
#[test]
fn clean_never_takes_subtitles_alone_or_next_to_content() {
    let h = Harness::new();
    let d = tempdir().unwrap();
    let root = crate::clean::tests::tigerland(d.path());
    let rel = root.join("Tigerland.2000.German.DL.1080p.BluRay.x264-DETAiLS");
    let o = crate::clean::tests::release();
    let scan = find_empty_dirs(std::slice::from_ref(&root), &o).unwrap();
    // after the preview the real extras went: what is left is a subtitle collection
    fs::remove_file(rel.join("d-tigerland-1080p.nfo")).unwrap();
    fs::remove_dir_all(rel.join("Proof")).unwrap();
    fs::remove_dir_all(rel.join("Sample")).unwrap();
    let info = h.finish(&h.clean(std::slice::from_ref(&root), scan.items, o.clone()));
    assert_eq!(info.state, JobState::DoneWithErrors, "{:?}", info.summary);
    assert_eq!(fs::read_dir(rel.join("Subs")).unwrap().count(), 4);
    // a forged list with the option to gut: `Subs` next to a film
    fs::write(rel.join("film.mkv"), "film").unwrap();
    fs::write(rel.join("film.nfo"), "n").unwrap();
    let gut = CleanOptions {
        junk_dirs_beside_content: true,
        ..o
    };
    let forged = vec![crate::clean::CleanItem {
        path: s(&rel.join("Subs")),
        kind: CleanKind::Dir,
        ..Default::default()
    }];
    let info = h.finish(&h.clean(std::slice::from_ref(&root), forged, gut));
    assert_eq!(info.state, JobState::DoneWithErrors, "{:?}", info.summary);
    assert_eq!(fs::read_dir(rel.join("Subs")).unwrap().count(), 4);
}

#[test]
fn clean_leaves_a_residue_alone_that_got_content_after_the_preview() {
    let h = Harness::new();
    let (_d, roots) = residue_tree();
    let o = release_options();
    let scan = find_empty_dirs(&roots[..2], &o).unwrap();
    assert_eq!(scan.items.len(), 6);
    // between preview and start: a film is put into `a`, deep inside
    fs::write(roots[0].join("Rel/neuer film.mkv"), "x").unwrap();
    let before = count_entries(&roots[0]);
    let info = h.finish(&h.clean(&roots[..2], scan.items, o));
    assert_eq!(info.state, JobState::DoneWithErrors, "{:?}", info.summary);
    let sum = info.summary.unwrap();
    // `a` and `a/Rel` failed ("not empty any more"), `a/Rel/Sample` was not gutted
    assert!(sum.items_failed >= 1, "{:?}", sum.errors);
    assert!(sum.errors.iter().any(|e| e.path == s(&roots[0])));
    assert_eq!(
        count_entries(&roots[0]),
        before,
        "nothing of it was touched"
    );
    assert!(roots[0].join("Rel/Sample/x-sample.mkv").is_file());
    assert!(!roots[1].exists(), "the other residue went");
}

#[test]
fn clean_rechecks_size_limit_and_hidden_files() {
    let h = Harness::new();
    let (_d, roots) = residue_tree();
    let o = release_options();
    let scan = find_empty_dirs(&roots[..2], &o).unwrap();
    // the sample of `a` grew past its limit; a hidden file appeared in `b`
    fs::File::create(roots[0].join("Rel/Sample/x-sample.mkv"))
        .unwrap()
        .set_len(100_001)
        .unwrap();
    fs::write(roots[1].join("Rel/.versteckt.nfo"), "x").unwrap();
    let before = (count_entries(&roots[0]), count_entries(&roots[1]));
    let info = h.finish(&h.clean(&roots[..2], scan.items, o));
    assert_eq!(info.state, JobState::DoneWithErrors, "{:?}", info.summary);
    assert_eq!(
        (count_entries(&roots[0]), count_entries(&roots[1])),
        before,
        "both stay untouched"
    );
}

#[test]
fn clean_does_not_gut_a_folder_with_content_even_when_asked_to() {
    let h = Harness::new();
    let (_d, roots) = residue_tree();
    let film = &roots[2];
    let o = release_options();
    // a forged list: the extras-only folders next to the film
    let forged = |paths: &[PathBuf]| -> Vec<crate::clean::CleanItem> {
        paths
            .iter()
            .map(|p| crate::clean::CleanItem {
                path: s(p),
                kind: CleanKind::Dir,
                ..Default::default()
            })
            .collect()
    };
    let list = forged(&[film.join("Rel/Sample"), film.join("leer")]);
    let info = h.finish(&h.clean(std::slice::from_ref(film), list.clone(), o.clone()));
    assert_eq!(info.state, JobState::DoneWithErrors, "{:?}", info.summary);
    assert!(film.join("Rel/Sample/x-sample.mkv").is_file());
    assert!(!film.join("leer").exists(), "a really empty folder goes");
    // with the option it goes
    let gut = CleanOptions {
        junk_dirs_beside_content: true,
        ..o
    };
    let info = h.finish(&h.clean(std::slice::from_ref(film), list[..1].to_vec(), gut));
    assert_eq!(info.state, JobState::Done, "{:?}", info.summary);
    assert!(!film.join("Rel/Sample").exists());
    assert!(film.join("Rel/film.mkv").is_file() && film.join("Rel/x.nfo").is_file());
}

/// Design 045 E8 (Marc, 29.10.2026): target = other side + a folder named like the series.
#[test]
fn series_into_a_series_folder_on_the_other_side() {
    let h = Harness::new();
    let (d, root) = series_tree();
    let other = d.path().join("Ziel ö");
    fs::create_dir(&other).unwrap();
    let start = |subdir: &str| {
        h.mgr.start(JobSpec::Group {
            root: s(&other),
            subdir: Some(subdir.to_string()),
            items: series_items(&root),
            transfer: Transfer::Copy,
            options: CopyOptions::default(),
        })
    };
    let info = h.finish(&start("Die Kirche bleibt im Dorf").unwrap());
    assert_eq!(info.state, JobState::Done, "{:?}", info.summary);
    let series = other.join("Die Kirche bleibt im Dorf");
    assert!(
        series
            .join("S01/die.kirche.s01e02.german-dmpd.mkv")
            .is_file()
    );
    assert!(
        series
            .join("S02/die.kirche.s02e01.german-dmpd.mkv")
            .is_file()
    );
    // again: the series folder exists – merged into, the copies conflict (skipped by default answer)
    assert!(
        PathBuf::from(s_(&root, 1, 1)).is_file(),
        "copy keeps the source"
    );
    // an invalid series folder name is refused before the job starts
    for bad in ["a/b", "..", "", "x\\y"] {
        let e = start(bad).unwrap_err();
        assert!(
            matches!(e.code, FsErrorCode::InvalidName | FsErrorCode::InvalidPath),
            "{bad}: {e:?}"
        );
    }
    // a file with the series' name is in the way: the job fails, nothing is copied
    fs::write(other.join("Blockiert"), "x").unwrap();
    let info = h.finish(&start("Blockiert").unwrap());
    assert_eq!(info.state, JobState::Failed, "{:?}", info.summary);
    assert!(other.join("Blockiert").is_file());
}

// ---- review 077: what happens between the plan and the deletion ----

use super::clean::hooks::{self, Stage};

#[test]
fn clean_notices_a_file_that_arrives_after_the_plan() {
    // review 077 #3: a running unpacker drops a film into the folder right after it was planned
    let h = Harness::new();
    let (_d, roots) = residue_tree();
    let a = roots[0].clone();
    let o = release_options();
    let scan = find_empty_dirs(std::slice::from_ref(&a), &o).unwrap();
    let film = a.join("Rel/Sample/neu.mkv");
    hooks::set(&a, Stage::AfterPlan, move || {
        fs::write(&film, "film").unwrap()
    });
    let before = count_entries(&a);
    let info = h.finish(&h.clean(std::slice::from_ref(&a), scan.items, o));
    assert_eq!(info.state, JobState::DoneWithErrors, "{:?}", info.summary);
    assert_eq!(count_entries(&a), before + 1, "nothing of it was removed");
    assert!(a.join("Rel/Sample/x-sample.mkv").is_file() && a.join("Rel/x.nfo").is_file());
    assert_eq!(info.summary.unwrap().items_done, 0);
}

#[cfg(unix)]
#[test]
fn clean_does_not_delete_an_extra_that_grew_after_the_plan() {
    // review 077 #4: the "sample" is replaced by a film in place – same name, same folder
    // time stamp – between the plan and the unlink
    let h = Harness::new();
    let (_d, roots) = residue_tree();
    let a = roots[0].clone();
    let o = release_options();
    let scan = find_empty_dirs(std::slice::from_ref(&a), &o).unwrap();
    let sample = a.join("Rel/Sample/x-sample.mkv");
    let grow = sample.clone();
    hooks::set(&a, Stage::BeforeRemove, move || {
        fs::OpenOptions::new()
            .write(true)
            .open(&grow)
            .unwrap()
            .set_len(200_000)
            .unwrap()
    });
    let info = h.finish(&h.clean(std::slice::from_ref(&a), scan.items, o));
    assert_eq!(info.state, JobState::DoneWithErrors, "{:?}", info.summary);
    assert_eq!(fs::metadata(&sample).unwrap().len(), 200_000);
    assert!(a.join("Rel/x.nfo").is_file());
}

#[test]
fn clean_counts_what_a_failed_run_removed() {
    // review 077 #5: the folder goes halfway, then something new blocks the rest
    let h = Harness::new();
    let (_d, roots) = residue_tree();
    let a = roots[0].clone();
    let o = release_options();
    let scan = find_empty_dirs(std::slice::from_ref(&a), &o).unwrap();
    assert_eq!(scan.items.len(), 3);
    let film = a.join("Rel/neu.mkv");
    hooks::set(&a, Stage::BeforeRemove, move || {
        fs::write(&film, "film").unwrap()
    });
    let info = h.finish(&h.clean(std::slice::from_ref(&a), scan.items, o));
    assert_eq!(info.state, JobState::DoneWithErrors, "{:?}", info.summary);
    let sum = info.summary.unwrap();
    assert!(!a.join("Rel/Sample").exists() && a.join("Rel/neu.mkv").is_file());
    // `Sample` went and counts; the start folder and `Rel` stayed
    assert_eq!(
        (sum.items_done, sum.items_failed),
        (1, 2),
        "{:?}",
        sum.errors
    );
    assert_eq!(sum.bytes_done, 6, "the sample");
    let top = sum.errors.iter().find(|e| e.path == s(&a)).unwrap();
    assert!(top.error.message.contains("Partly removed"), "{top:?}");
    assert!(!sum.errors.iter().any(|e| e.path.ends_with("Sample")));
}

#[test]
fn clean_never_enters_hidden_or_package_folders() {
    // review 077 #2: a forged list names the empty folders of a git repository
    let h = Harness::new();
    let d = tempdir().unwrap();
    let repo = d.path().join("repo");
    fs::create_dir_all(repo.join(".git/refs/heads")).unwrap();
    fs::create_dir_all(repo.join("Tool.app/Contents/Resources")).unwrap();
    fs::create_dir_all(repo.join("leer")).unwrap();
    fs::write(repo.join("main.rs"), "x").unwrap();
    let list: Vec<crate::clean::CleanItem> = [
        ".git/refs/heads",
        ".git/refs",
        "Tool.app/Contents/Resources",
        "Tool.app",
        "leer",
    ]
    .iter()
    .map(|p| crate::clean::CleanItem {
        path: s(&repo.join(p)),
        kind: CleanKind::Dir,
        ..Default::default()
    })
    .collect();
    let info = h.finish(&h.clean(std::slice::from_ref(&repo), list, CleanOptions::default()));
    assert_eq!(info.state, JobState::DoneWithErrors, "{:?}", info.summary);
    assert!(repo.join(".git/refs/heads").is_dir());
    assert!(repo.join("Tool.app/Contents/Resources").is_dir());
    assert!(!repo.join("leer").exists());
}
