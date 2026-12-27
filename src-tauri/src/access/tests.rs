//! A server's `/mnt` rebuilt in a temporary folder (design 089 E4/E5): shares, a pool, disks,
//! a share that lives on the pool only (Unraid: "exclusive access", a link), a USB drive.

use super::*;
use crate::jobs::JobInfo;
use crate::jobs::manager::JobManager;
use std::os::unix::fs::symlink;
use std::time::{Duration, Instant};

pub(super) struct Nas {
    _tmp: tempfile::TempDir,
    pub root: PathBuf,
}

impl Nas {
    /// `configure` changes the settings before the policy is installed.
    pub fn new(configure: impl FnOnce(&mut Settings)) -> Self {
        let tmp = tempfile::tempdir().unwrap();
        let root = fs::canonicalize(tmp.path()).unwrap();
        for dir in [
            "etc",
            "mnt/user/Filme/Alt",
            "mnt/user/Backup/2025",
            "mnt/user/system/docker",
            "mnt/cache/appdata/plex",
            "mnt/cache/appdata/files-and-folders",
            "mnt/cache/system/docker",
            "mnt/disk1/Filme/Alt",
            "mnt/disk1/Backup",
            "mnt/user0/Filme",
            "mnt/disks/usb/Fotos",
        ] {
            fs::create_dir_all(root.join(dir)).unwrap();
        }
        for file in [
            "etc/shadow",
            "mnt/user/Filme/a.mkv",
            "mnt/user/Filme/Alt/b.mkv",
            "mnt/user/Backup/geheim.txt",
            "mnt/user/system/docker/docker.img",
            "mnt/cache/appdata/plex/db",
            "mnt/cache/appdata/files-and-folders/settings.json",
            "mnt/disk1/Filme/a.mkv",
            "mnt/disks/usb/Fotos/x.jpg",
        ] {
            fs::write(root.join(file), file).unwrap();
        }
        symlink(
            root.join("mnt/cache/appdata"),
            root.join("mnt/user/appdata"),
        )
        .unwrap();
        let mut settings = Settings {
            root: root.clone(),
            view: root.clone(),
            exclude: Vec::new(),
            show: Vec::new(),
            show_disks: false,
            own: vec![PathBuf::from("/mnt/user/appdata/files-and-folders")],
            private: Vec::new(),
        };
        configure(&mut settings);
        install(Policy::new(settings).unwrap());
        Self { _tmp: tmp, root }
    }
    pub fn at(&self, path: &str) -> PathBuf {
        self.root.join(path)
    }
    fn text(&self, path: &str) -> String {
        self.at(path).to_string_lossy().into_owned()
    }
    fn names(&self, dir: &str) -> Vec<String> {
        let mut v: Vec<String> = read_dir(&self.at(dir))
            .unwrap()
            .map(|e| e.unwrap().file_name().to_string_lossy().into_owned())
            .collect();
        v.sort();
        v
    }
}

fn code(r: Result<(), FsError>) -> Option<FsErrorCode> {
    r.err().map(|e| e.code)
}
const LOCKED_CODE: Option<FsErrorCode> = Some(FsErrorCode::PathExcluded);

#[test]
fn only_mnt_and_not_the_locked_folders() {
    let nas = Nas::new(|_| {});
    for open in [
        "mnt",
        "mnt/user",
        "mnt/user/Filme/a.mkv",
        "mnt/user/appdata",
        "mnt/user/appdata/plex/db",
        "mnt/disks/usb/Fotos",
        "mnt/user/Filme/gibt es nicht",
    ] {
        assert_eq!(code(check(&nas.at(open), Follow::Yes)), None, "{open}");
    }
    for locked in [
        "",
        "etc",
        "etc/shadow",
        "mnt/user/system",
        "mnt/user/system/docker/docker.img",
        "mnt/user/appdata/files-and-folders",
        "mnt/user/appdata/files-and-folders/settings.json",
        "mnt/user/Filme/../system",
        // single disks and pools
        "mnt/disk1",
        "mnt/disk1/Filme/a.mkv",
        "mnt/cache/appdata/plex",
        "mnt/user0/Filme",
    ] {
        assert_eq!(
            code(check(&nas.at(locked), Follow::Yes)),
            LOCKED_CODE,
            "{locked}"
        );
        assert_eq!(
            code(check(&nas.at(locked), Follow::No)),
            LOCKED_CODE,
            "{locked}"
        );
    }
}

#[test]
fn listings_show_neither_disks_nor_locked_folders() {
    let nas = Nas::new(|s| s.exclude = vec!["/mnt/user/Backup".into()]);
    assert_eq!(nas.names("mnt"), ["disks", "user"]);
    assert_eq!(nas.names("mnt/user"), ["Filme", "appdata"]);
    assert_eq!(nas.names("mnt/user/appdata"), ["plex"]);
    // through a link the same folders stay hidden
    symlink(nas.at("mnt/user"), nas.at("mnt/user/Filme/alles")).unwrap();
    assert_eq!(nas.names("mnt/user/Filme/alles"), ["Filme", "appdata"]);
    let e = read_dir(&nas.at("mnt/user/system")).err().unwrap();
    assert_eq!(
        FsError::from_io(&e, &nas.at("x")).code,
        FsErrorCode::PathExcluded
    );

    let listing = crate::listing::list_directory(&nas.at("mnt")).unwrap();
    assert_eq!(listing.parent, None, "nothing above /mnt");
    assert_eq!(listing.segments.len(), 1);
    let filme = crate::listing::list_directory(&nas.at("mnt/user/Filme")).unwrap();
    assert_eq!(filme.parent.as_deref(), nas.at("mnt/user").to_str());
    let names: Vec<_> = filme.segments.iter().map(|s| s.name.as_str()).collect();
    assert_eq!(names, ["mnt", "user", "Filme"]);
}

#[test]
fn settings_unlock_lock_and_show_disks() {
    let nas = Nas::new(|s| {
        s.show = vec!["/mnt/user/system/".into()];
        s.exclude = vec!["/mnt/user/Backup".into()];
        s.show_disks = true;
    });
    assert_eq!(
        nas.names("mnt"),
        ["cache", "disk1", "disks", "user", "user0"]
    );
    assert_eq!(
        code(check(&nas.at("mnt/user/system/docker"), Follow::Yes)),
        None
    );
    // a lock on a share holds for its folder on every disk and pool
    assert_eq!(nas.names("mnt/disk1"), ["Filme"]);
    assert_eq!(
        code(check(&nas.at("mnt/disk1/Backup/x"), Follow::Yes)),
        LOCKED_CODE
    );
    assert_eq!(
        code(check(
            &nas.at("mnt/cache/appdata/files-and-folders"),
            Follow::Yes
        )),
        LOCKED_CODE,
        "the server's own folder, by its other name"
    );
    let bad = |exclude: &str, show: &str| {
        Policy::new(Settings {
            root: nas.root.clone(),
            view: nas.root.clone(),
            exclude: vec![exclude.into()],
            show: vec![show.into()],
            show_disks: false,
            own: Vec::new(),
            private: Vec::new(),
        })
        .unwrap_err()
    };
    let ok = "/mnt/user/system";
    for exclude in [
        "Backup",
        "/etc",
        "/mnt/user",
        "/mnt",
        "",
        "/mnt/user/a/../../x",
    ] {
        let e = bad(exclude, ok);
        assert!(e.starts_with("FNF_EXCLUDE: entry 1"), "{exclude}: {e}");
    }
    assert!(bad("/mnt/user/Backup", "/mnt/user/Filme").starts_with("FNF_SHOW: entry 1"));
}

#[test]
fn the_container_has_two_names_for_a_folder() {
    let p = Policy::new(Settings {
        root: "/data".into(),
        view: "/".into(),
        exclude: vec!["/data/mnt/user/Backup".into()],
        show: Vec::new(),
        show_disks: false,
        own: Vec::new(),
        private: Vec::new(),
    })
    .unwrap();
    assert_eq!(
        p.in_view(Path::new("/data/mnt/user/Filme")),
        Path::new("/mnt/user/Filme")
    );
    assert_eq!(
        p.in_view(Path::new("/mnt/user/data")),
        Path::new("/mnt/user/data")
    );
    let locked = |path: &str| p.is_locked(&parts(&p.host(Path::new(path)).unwrap()));
    assert!(!locked("/mnt/user/Filme") && !locked("/data/mnt/user/Filme"));
    assert!(locked("/mnt/user/Backup/x") && locked("/data/mnt/user/Backup"));
    for outside in [
        "/",
        "/etc/passwd",
        "/data",
        "/data/etc",
        "/config",
        "/proc/self/environ",
    ] {
        assert!(locked(outside), "{outside}");
    }
}

/// Review focus 1: a link in a share leads out of it.
#[test]
fn links_are_judged_by_where_they_lead() {
    let nas = Nas::new(|s| s.show_disks = true);
    for (name, target) in [
        ("etc", "etc"),
        ("system", "mnt/user/system"),
        ("own", "mnt/cache/appdata/files-and-folders"),
        ("disk", "mnt/disk1/Filme"),
    ] {
        let link = nas.at(&format!("mnt/user/Filme/{name}"));
        symlink(nas.at(target), &link).unwrap();
        assert_eq!(code(check(&link, Follow::Yes)), LOCKED_CODE, "{name}");
        assert!(read_dir(&link).is_err(), "{name}");
        assert_eq!(code(check_into(&link)), LOCKED_CODE, "{name}");
        assert_eq!(
            code(check(&link.join("x"), Follow::No)),
            LOCKED_CODE,
            "below {name}"
        );
        // the link itself may be renamed or deleted
        assert_eq!(code(check_change(&link)), None, "{name}");
    }
    let nowhere = nas.at("mnt/user/Filme/nirgends");
    symlink(nas.at("mnt/user/system/neu"), &nowhere).unwrap();
    assert_eq!(code(check_into(&nowhere)), Some(FsErrorCode::NotFound));
    // to another share, also to one that lives on the pool: fine
    symlink(
        nas.at("mnt/user/appdata/plex"),
        nas.at("mnt/user/Filme/plex"),
    )
    .unwrap();
    assert_eq!(
        code(check(&nas.at("mnt/user/Filme/plex/db"), Follow::Yes)),
        None
    );
}

/// Review focus 2: the way around a lock over the folder that holds it.
#[test]
fn nothing_that_holds_a_locked_folder_is_changed() {
    let nas = Nas::new(|s| s.exclude = vec!["/mnt/user/Filme/Alt".into()]);
    for path in [
        "mnt/user/Filme",
        "mnt/user/appdata",
        "mnt/user",
        "mnt",
        "mnt/disks",
    ] {
        assert_eq!(code(check_change(&nas.at(path))), LOCKED_CODE, "{path}");
    }
    assert_eq!(code(check_change(&nas.at("mnt/user/Filme/a.mkv"))), None);
    assert_eq!(
        code(check_change(&nas.at("mnt/user/Backup"))),
        None,
        "asks twice instead"
    );
    // nothing new right below /mnt or /mnt/user – that would be a share, or lie in memory
    for dir in ["mnt", "mnt/user", "mnt/disks"] {
        assert_eq!(code(check_into(&nas.at(dir))), LOCKED_CODE, "{dir}");
        assert!(
            crate::fileops::make_dir(&nas.at(dir), "neu").is_err(),
            "{dir}"
        );
    }
    assert_eq!(code(check_into(&nas.at("mnt/disks/usb"))), None);
    // a new name must not be a locked one either
    fs::remove_dir_all(nas.at("mnt/user/Filme/Alt")).unwrap();
    for made in [
        crate::fileops::make_dir(&nas.at("mnt/user/Filme"), "Alt/x").err(),
        crate::fileops::create_file(&nas.at("mnt/user/Filme"), "Alt").err(),
        crate::fileops::rename_entry(&nas.at("mnt/user/Filme/a.mkv"), "Alt", None, true).err(),
    ] {
        assert_eq!(made.map(|e| e.code), LOCKED_CODE);
    }
}

#[test]
fn shares_and_container_folders_ask_twice() {
    let nas = Nas::new(|_| {});
    let danger = |p: &str| crate::paths::danger_of_entry(&nas.at(p), None);
    for p in [
        "mnt/user",
        "mnt/user/Filme",
        "mnt/disks/usb",
        "mnt/user/appdata",
    ] {
        assert_eq!(danger(p), Some(Danger::Root), "{p}");
    }
    assert_eq!(danger("mnt/user/appdata/plex"), Some(Danger::System));
    assert_eq!(danger("mnt/user/appdata/plex/db"), None);
    assert_eq!(danger("mnt/user/Filme/Alt"), None);
}

#[test]
fn places_are_shares_and_drives() {
    let nas = Nas::new(|_| {});
    let policy = POLICIES
        .read()
        .unwrap()
        .iter()
        .find(|p| p.holds(&nas.root))
        .cloned()
        .unwrap();
    let names: Vec<String> = places_of(&policy).into_iter().map(|c| c.label).collect();
    assert_eq!(names, ["user", "Backup", "Filme", "appdata", "usb"]);
}

// ---- jobs ----

fn run(spec: serde_json::Value) -> Result<JobInfo, FsError> {
    let spec: JobSpec = serde_json::from_value(spec).unwrap();
    let manager = JobManager::new(Arc::new(|_| {}));
    let id = manager.start(spec)?;
    let until = Instant::now() + Duration::from_secs(20);
    loop {
        let job = manager.list().into_iter().find(|j| j.id == id).unwrap();
        if job.state.is_finished() {
            return Ok(job);
        }
        assert!(Instant::now() < until, "the job hangs");
        std::thread::sleep(Duration::from_millis(5));
    }
}

/// Every kind of job a server knows, with a locked folder in every place a path can stand.
#[test]
fn no_job_takes_a_locked_path() {
    use serde_json::json;
    let nas = Nas::new(|_| {});
    let ok = nas.text("mnt/user/Filme");
    let file = nas.text("mnt/user/Filme/a.mkv");
    let entry = |p: &str| json!({ "path": p, "kind": "file", "size": 1, "modifiedMs": 1 });
    let mut tried = std::collections::BTreeSet::new();
    for bad in [
        nas.text("mnt/user/system/docker"),
        nas.text("etc/shadow"),
        nas.text("mnt/disk1/Filme"),
    ] {
        let side = |l: &str, r: &str, action: &str| {
            json!({ "kind": "sync", "left": ok, "right": nas.text("mnt/user/Backup"),
                "ops": [{ "action": action, "left": entry(l), "right": entry(r) }] })
        };
        for spec in [
            json!({ "kind": "copy", "sources": [bad], "targetDir": ok }),
            json!({ "kind": "copy", "sources": [file], "targetDir": bad }),
            json!({ "kind": "move", "sources": [bad], "targetDir": ok, "allowDangerous": true }),
            json!({ "kind": "move", "sources": [file], "targetDir": bad }),
            json!({ "kind": "delete", "paths": [file, bad], "mode": "permanent", "allowDangerous": true }),
            json!({ "kind": "rename", "items": [{ "path": bad, "newName": "x" }] }),
            json!({ "kind": "group", "root": bad, "items": [{ "path": file, "group": "g" }], "transfer": "copy" }),
            json!({ "kind": "group", "root": ok, "items": [{ "path": bad, "group": "g" }], "transfer": "copy" }),
            json!({ "kind": "clean", "roots": [bad], "items": [{ "path": bad, "kind": "dir" }], "mode": "permanent" }),
            json!({ "kind": "search", "criteria": { "roots": [ok, bad] } }),
            json!({ "kind": "compare", "left": ok, "right": bad }),
            side(&bad, &nas.text("mnt/user/Backup/x"), "copyToRight"),
            json!({ "kind": "extract", "archive": format!("{bad}/a.zip"), "targetDir": ok }),
            json!({ "kind": "extract", "archive": format!("{ok}/a.zip"), "targetDir": bad }),
            json!({ "kind": "pack", "sources": [bad], "targetDir": ok, "name": "a.zip", "format": "zip" }),
            json!({ "kind": "pack", "sources": [file], "targetDir": bad, "name": "a.zip", "format": "zip" }),
            json!({ "kind": "archiveAdd", "sources": [bad], "targetDir": format!("{ok}/a.zip") }),
            json!({ "kind": "archiveAdd", "sources": [file], "targetDir": format!("{bad}/a.zip") }),
            json!({ "kind": "archiveDelete", "paths": [format!("{bad}/a.zip/x")] }),
            json!({ "kind": "archiveMkdir", "parent": format!("{bad}/a.zip"), "name": "x" }),
            json!({ "kind": "link", "sources": [bad], "targetDir": ok }),
            json!({ "kind": "link", "sources": [file], "targetDir": bad }),
            json!({ "kind": "duplicates", "criteria": { "roots": [bad] } }),
            json!({ "kind": "dedupe", "groups": [{ "keep": entry(&file), "remove": [entry(&bad)] }] }),
            json!({ "kind": "checksum", "paths": [bad], "baseDir": ok, "algo": "sha256", "output": { "kind": "show" } }),
            json!({ "kind": "verifyChecksums", "file": format!("{bad}/x.sha256") }),
            json!({ "kind": "count", "paths": [bad] }),
            json!({ "kind": "dirSize", "path": bad }),
            json!({ "kind": "diskUsage", "roots": [bad] }),
            json!({ "kind": "attributes", "paths": [bad], "change": {} }),
        ] {
            let kind = spec["kind"].as_str().unwrap().to_owned();
            let parsed: JobSpec =
                serde_json::from_value(spec.clone()).unwrap_or_else(|e| panic!("{kind}: {e}"));
            assert_eq!(code(check_job(&parsed)), LOCKED_CODE, "{spec}");
            tried.insert(kind);
        }
    }
    // a kind that is allowed and not in the list above fails here
    assert_eq!(tried.len(), 23, "{tried:?}");
}

#[test]
fn jobs_of_the_desktop_do_not_exist() {
    use serde_json::json;
    for spec in [
        json!({ "kind": "viewEntry", "path": "/mnt/user/a.zip/x" }),
        json!({ "kind": "metadata", "paths": [] }),
        json!({ "kind": "simulate", "items": 1, "itemMs": 1 }),
        json!({ "kind": "download", "urls": [], "targetDir": "/mnt/user/x" }),
        json!({ "kind": "fetchImage", "url": "http://x/a.png", "targetDir": "/mnt/user/x" }),
        json!({ "kind": "molePreview" }),
        json!({ "kind": "moleClean" }),
        json!({ "kind": "moleInstall" }),
        json!({ "kind": "metadataInstall" }),
        json!({ "kind": "diskUsage", "roots": ["/mnt/user"], "volume": true }),
    ] {
        let parsed: JobSpec = serde_json::from_value(spec.clone()).unwrap();
        assert!(uses(&parsed).is_none(), "{spec}");
    }
}

/// Unraid loses files when a disk and a user share meet in one task: both are one file.
#[test]
fn disks_and_shares_are_never_mixed() {
    use serde_json::json;
    let nas = Nas::new(|s| s.show_disks = true);
    let (share, disk) = (nas.text("mnt/user/Filme"), nas.text("mnt/disk1/Filme"));
    let (a, b) = (format!("{share}/a.mkv"), format!("{disk}/a.mkv"));
    let usb = nas.text("mnt/disks/usb");
    let entry = |p: &str| json!({ "path": p, "kind": "file", "size": 1, "modifiedMs": 1 });
    let mixed = |spec: serde_json::Value| {
        let parsed: JobSpec = serde_json::from_value(spec).unwrap();
        code(check_job(&parsed)) == Some(FsErrorCode::MixedDiskAndShare)
    };
    for (from, to) in [
        (&b, &share),
        (&a, &disk),
        (&a, &nas.text("mnt/user0/Filme")),
        (&b, &nas.text("mnt/user0/Filme")),
    ] {
        for kind in ["copy", "move", "link"] {
            assert!(
                mixed(json!({ "kind": kind, "sources": [from], "targetDir": to })),
                "{kind} {from}"
            );
        }
        assert!(mixed(
            json!({ "kind": "group", "root": to, "transfer": "copy",
            "items": [{ "path": from, "group": "g" }] })
        ));
        assert!(mixed(
            json!({ "kind": "pack", "sources": [from], "targetDir": to, "name": "a.zip", "format": "zip" })
        ));
        assert!(mixed(
            json!({ "kind": "duplicates", "criteria": { "roots": [from, to] } })
        ));
    }
    assert!(mixed(
        json!({ "kind": "compare", "left": share, "right": disk })
    ));
    assert!(mixed(
        json!({ "kind": "sync", "left": share, "right": disk, "ops": [] })
    ));
    assert!(mixed(
        json!({ "kind": "dedupe", "groups": [{ "keep": entry(&a), "remove": [entry(&b)] }] })
    ));
    // `/mnt` holds both already
    assert!(mixed(
        json!({ "kind": "duplicates", "criteria": { "roots": [nas.text("mnt")] } })
    ));
    for (from, to) in [
        (&a, &usb),
        (&b, &usb),
        (&b, &nas.text("mnt/cache/appdata")),
        (&a, &nas.text("mnt/user/appdata")),
    ] {
        assert!(
            !mixed(json!({ "kind": "copy", "sources": [from], "targetDir": to })),
            "{from} {to}"
        );
    }
}

/// What a walk reaches is left out as well – and the report names it.
#[test]
fn recursive_jobs_leave_locked_folders_out() {
    use serde_json::json;
    let nas = Nas::new(|s| s.exclude = vec!["/mnt/user/Filme/Alt".into()]);
    fs::create_dir(nas.at("mnt/user/Ziel")).unwrap();
    let (src, dst) = (nas.text("mnt/user/Filme"), nas.text("mnt/user/Ziel"));

    let job = run(json!({ "kind": "copy", "sources": [src], "targetDir": dst })).unwrap();
    let errors = job.summary.unwrap().errors;
    assert_eq!(errors.len(), 1, "{errors:?}");
    assert_eq!(errors[0].path, nas.text("mnt/user/Filme/Alt"));
    assert_eq!(errors[0].error.code, FsErrorCode::PathExcluded);
    assert!(nas.at("mnt/user/Ziel/Filme/a.mkv").exists());
    assert!(!nas.at("mnt/user/Ziel/Filme/Alt").exists());

    let job = run(json!({ "kind": "pack", "sources": [src], "targetDir": dst, "name": "f.zip", "format": "zip" })).unwrap();
    assert_eq!(job.summary.unwrap().items_failed, 1);
    let packed =
        crate::archive::list_directory_or_archive(&nas.at("mnt/user/Ziel/f.zip/Filme")).unwrap();
    assert_eq!(packed.entries.len(), 1);

    // copying back does not write into the locked folder
    fs::create_dir_all(nas.at("mnt/user/Quelle/Filme/Alt")).unwrap();
    fs::write(nas.at("mnt/user/Quelle/Filme/Alt/neu.mkv"), "x").unwrap();
    let job = run(json!({ "kind": "copy", "sources": [nas.text("mnt/user/Quelle/Filme/Alt")], "targetDir": src })).unwrap();
    assert_eq!(
        job.summary.unwrap().errors[0].error.code,
        FsErrorCode::PathExcluded
    );
    let job = run(
        json!({ "kind": "extract", "archive": nas.text("mnt/user/Ziel/f.zip"), "targetDir": nas.text("mnt/user") }),
    );
    assert_eq!(job.err().map(|e| e.code), LOCKED_CODE);
    assert!(!nas.at("mnt/user/Filme/Alt/neu.mkv").exists());

    let never = std::sync::atomic::AtomicBool::new(false);
    let filme = nas.at("mnt/user/Filme");
    let size = crate::dirsize::dir_size(&filme, &never, Duration::from_secs(1), |_| {});
    assert_eq!((size.files, size.unreadable), (1, 1));
}

/// Searching and measuring all shares: what is locked is not in the result, and it says that
/// something is missing.
#[test]
fn search_and_disk_usage_say_that_something_is_left_out() {
    use serde_json::json;
    let nas = Nas::new(|s| s.exclude = vec!["/mnt/user/Filme/Alt".into()]);
    let user = nas.text("mnt/user");

    // helper jobs leave the list when they end: the events have the result
    let events = Arc::new(std::sync::Mutex::new(Vec::<serde_json::Value>::new()));
    let sink = events.clone();
    let manager = JobManager::new(Arc::new(move |event| {
        sink.lock()
            .unwrap()
            .push(serde_json::to_value(event).unwrap());
    }));
    let finish = |spec: serde_json::Value| {
        let id = manager
            .start(serde_json::from_value(spec).unwrap())
            .unwrap();
        let until = Instant::now() + Duration::from_secs(20);
        loop {
            let done = events
                .lock()
                .unwrap()
                .iter()
                .find(|e| e["type"] == "finished" && e["id"] == id.as_str())
                .cloned();
            if let Some(job) = done {
                return job;
            }
            assert!(Instant::now() < until, "the job hangs");
            std::thread::sleep(Duration::from_millis(5));
        }
    };

    let job = finish(json!({ "kind": "search", "criteria": { "roots": [user], "name": "*" } }));
    let found = events
        .lock()
        .unwrap()
        .iter()
        .filter(|e| e["type"] == "searchHits")
        .map(|e| e.to_string())
        .collect::<String>();
    assert!(found.contains("a.mkv"), "{found}");
    for locked in ["b.mkv", "docker.img", "settings.json"] {
        assert!(!found.contains(locked), "{locked}: {found}");
    }
    let errors = job["summary"]["errors"].as_array().unwrap();
    let named = |p: &str| errors.iter().any(|e| e["path"] == nas.text(p));
    assert!(named("mnt/user/Filme/Alt"), "{job:#}");

    // the hidden disks are no gap: their files are in the shares
    let all = nas.text("mnt");
    let job = finish(json!({ "kind": "search", "criteria": { "roots": [all], "name": "*" } }));
    let errors = job["summary"]["errors"].to_string();
    assert!(
        errors.contains("docker") || errors.contains("system"),
        "{errors}"
    );
    assert!(
        !errors.contains("disk1") && !errors.contains("user0"),
        "{errors}"
    );

    let job = finish(json!({ "kind": "diskUsage", "roots": [user] }));
    let text = job.to_string();
    assert!(
        !text.contains("docker.img") && !text.contains("b.mkv"),
        "{job:#}"
    );
    assert!(
        job["summary"]["diskUsage"]["unreadable"].as_u64().unwrap() >= 1,
        "{job:#}"
    );
}

/// A folder whose only content is a locked one is not empty.
#[test]
fn cleaning_keeps_the_parent_of_a_locked_folder() {
    let nas = Nas::new(|s| s.exclude = vec!["/mnt/user/Filme/Leer/Privat".into()]);
    fs::create_dir_all(nas.at("mnt/user/Filme/Leer/Privat")).unwrap();
    fs::create_dir_all(nas.at("mnt/user/Filme/Weg")).unwrap();
    let scan = crate::clean::scan(
        &[nas.at("mnt/user/Filme")],
        &Default::default(),
        None,
        &Default::default(),
    )
    .unwrap();
    let found: Vec<&str> = scan.items.iter().map(|i| i.path.as_str()).collect();
    assert_eq!(found, [nas.text("mnt/user/Filme/Weg")]);
}

/// Design E8, review focus 3.
#[test]
fn the_trash_lies_in_the_share() {
    use serde_json::json;
    let nas = Nas::new(|_| {});
    let trash = |path: &str| super::trash(&nas.at(path)).expect("a policy");
    let old = std::time::SystemTime::UNIX_EPOCH + Duration::from_secs(1_000_000);
    let film = nas.at("mnt/user/Filme/Alt/b.mkv");
    fs::File::options()
        .write(true)
        .open(&film)
        .unwrap()
        .set_times(fs::FileTimes::new().set_accessed(old).set_modified(old))
        .unwrap();
    let job = run(json!({ "kind": "delete", "paths": [film], "mode": "trash" })).unwrap();
    assert_eq!(job.summary.unwrap().items_failed, 0);
    let kept = nas.at("mnt/user/Filme/.Recycle.Bin/Alt/b.mkv");
    let meta = fs::metadata(&kept).unwrap();
    assert_eq!(meta.modified().unwrap(), old);
    assert!(
        meta.accessed().unwrap() > old,
        "a cleaner counts from today"
    );

    // the same name again: nothing in the trash is replaced
    fs::write(nas.at("mnt/user/Filme/Alt/b.mkv"), "neu").unwrap();
    trash("mnt/user/Filme/Alt/b.mkv").unwrap();
    assert_eq!(fs::read(&kept).unwrap(), b"mnt/user/Filme/Alt/b.mkv");
    assert_eq!(
        fs::read(nas.at("mnt/user/Filme/.Recycle.Bin/Alt/b (1).mkv")).unwrap(),
        b"neu"
    );

    // a share that is a link to the pool, a drive, a folder with content
    trash("mnt/user/appdata/plex").unwrap();
    assert!(nas.at("mnt/cache/appdata/.Recycle.Bin/plex/db").exists());
    trash("mnt/disks/usb/Fotos/x.jpg").unwrap();
    assert!(nas.at("mnt/disks/usb/.Recycle.Bin/Fotos/x.jpg").exists());
    // through a link into another share: the trash of that share
    symlink(nas.at("mnt/user/Backup"), nas.at("mnt/user/Filme/b")).unwrap();
    trash("mnt/user/Filme/b/geheim.txt").unwrap();
    assert!(nas.at("mnt/user/Backup/.Recycle.Bin/geheim.txt").exists());

    // no way into the trash: a share, what lies there already
    let code = |r: Result<(), FsError>| r.unwrap_err().code;
    assert_eq!(code(trash("mnt/user/Backup")), FsErrorCode::NoTrash);
    assert_eq!(
        code(trash("mnt/user/Filme/.Recycle.Bin/Alt")),
        FsErrorCode::NoTrash
    );
    assert_eq!(
        code(trash("mnt/user/Filme/.Recycle.Bin")),
        FsErrorCode::NoTrash
    );
    assert_eq!(
        code(trash("mnt/user/system/docker")),
        FsErrorCode::PathExcluded
    );
    // a planted link instead of the folder leads nowhere
    fs::create_dir(nas.at("mnt/user/Neu")).unwrap();
    fs::write(nas.at("mnt/user/Neu/x"), "x").unwrap();
    symlink(
        nas.at("mnt/user/Backup"),
        nas.at("mnt/user/Neu/.Recycle.Bin"),
    )
    .unwrap();
    assert_eq!(code(trash("mnt/user/Neu/x")), FsErrorCode::TrashFailed);
    assert!(nas.at("mnt/user/Neu/x").exists());
}

/// Design E6: moved to another drive, a file still belongs to its container. Needs root,
/// which the tests have in the Linux container only.
#[test]
fn a_move_to_another_drive_keeps_the_owner() {
    use crate::jobs::copy::{Mode, run};
    use std::os::unix::fs::MetadataExt;
    // SAFETY: a plain query
    if unsafe { libc::geteuid() } != 0 {
        return;
    }
    let nas = Nas::new(|_| {});
    let owner = |p: &str| {
        fs::symlink_metadata(nas.at(p))
            .map(|m| (m.uid(), m.gid()))
            .unwrap()
    };
    for p in ["mnt/user/Filme/Alt", "mnt/user/Filme/Alt/b.mkv"] {
        std::os::unix::fs::lchown(nas.at(p), Some(99), Some(100)).unwrap();
    }
    let go = |mode| {
        let sources = [nas.at("mnt/user/Filme/Alt")];
        let control = Default::default();
        run(
            "t",
            &sources,
            &nas.at("mnt/user/Backup"),
            &Default::default(),
            mode,
            &control,
            &|_| {},
        )
    };
    go(Mode::Copy);
    assert_eq!(
        owner("mnt/user/Backup/Alt/b.mkv"),
        (0, 0),
        "a copy is a new file"
    );
    fs::remove_dir_all(nas.at("mnt/user/Backup/Alt")).unwrap();
    go(Mode::Move { force_copy: true });
    assert_eq!(owner("mnt/user/Backup/Alt"), (99, 100));
    assert_eq!(owner("mnt/user/Backup/Alt/b.mkv"), (99, 100));
    assert!(!nas.at("mnt/user/Filme/Alt").exists());
}

// ---- what an independent review found (design 089, "Review") ----

/// `FNF_EXCLUDE` may name a file. Merging a folder, answering "overwrite" or "rename",
/// unpacking: none of them may replace it – not even through a link.
#[test]
fn a_locked_file_is_never_replaced() {
    use serde_json::json;
    let nas = Nas::new(|s| s.exclude = vec!["/mnt/user/Backup/2025/tresor.kdbx".into()]);
    let safe = nas.at("mnt/user/Backup/2025/tresor.kdbx");
    fs::write(&safe, "original").unwrap();
    let source = nas.at("mnt/user/Quelle/2025");
    fs::create_dir_all(&source).unwrap();
    symlink(nas.at("mnt/user/Backup/2025"), nas.at("mnt/user/Filme/weg")).unwrap();
    let fill = || {
        fs::write(source.join("tresor.kdbx"), "böse").unwrap();
        fs::write(source.join("b.txt"), "b").unwrap();
    };
    fill();
    let (from, file) = (
        nas.text("mnt/user/Quelle/2025"),
        nas.text("mnt/user/Quelle/2025/tresor.kdbx"),
    );
    let (backup, year) = (
        nas.text("mnt/user/Backup"),
        nas.text("mnt/user/Backup/2025"),
    );
    let over = json!({ "conflictDefault": "overwrite" });
    let zip = nas.text("mnt/user/Quelle/a.zip");
    run(json!({ "kind": "pack", "sources": [from], "targetDir": nas.text("mnt/user/Quelle"), "name": "a.zip", "format": "zip" })).unwrap();
    for spec in [
        json!({ "kind": "copy", "sources": [from], "targetDir": backup, "options": over }),
        json!({ "kind": "copy", "sources": [file], "targetDir": year, "options": over }),
        json!({ "kind": "copy", "sources": [file], "targetDir": nas.text("mnt/user/Filme/weg"), "options": over }),
        json!({ "kind": "extract", "archive": zip, "targetDir": backup, "options": over }),
        json!({ "kind": "move", "sources": [from], "targetDir": backup, "options": over }),
    ] {
        fill();
        let errors = match run(spec.clone()) {
            Ok(job) => job.summary.unwrap().errors,
            Err(e) => panic!("{spec}: {e:?}"),
        };
        assert_eq!(errors.len(), 1, "{spec}: {errors:?}");
        assert_eq!(errors[0].error.code, FsErrorCode::PathExcluded, "{spec}");
        assert_eq!(fs::read(&safe).unwrap(), "original".as_bytes(), "{spec}");
    }
    assert!(
        nas.at("mnt/user/Backup/2025/b.txt").exists(),
        "the rest arrives"
    );
    assert!(
        source.join("tresor.kdbx").exists(),
        "what did not arrive stays"
    );

    // a new name typed as the answer to a conflict
    use crate::jobs::{Decision, JobEvent};
    fs::write(nas.at("mnt/user/Backup/2025/frei.txt"), "alt").unwrap();
    fs::write(nas.at("mnt/user/Quelle/frei.txt"), "böse").unwrap();
    let control = Arc::new(crate::jobs::Control::default());
    let answer = control.clone();
    let (_, summary) = crate::jobs::copy::run(
        "t",
        &[nas.at("mnt/user/Quelle/frei.txt")],
        Path::new(&year),
        &Default::default(),
        crate::jobs::copy::Mode::Copy,
        &control,
        &move |e| {
            if let JobEvent::Conflict { conflict, .. } = e {
                assert!(
                    conflict.target.ends_with("frei.txt"),
                    "nothing is told about a locked file"
                );
                let new_name = Some("tresor.kdbx".to_owned());
                answer.answer(conflict.conflict_id, Decision::Rename { new_name }, false);
            }
        },
    );
    assert_eq!(summary.errors[0].error.code, FsErrorCode::PathExcluded);
    assert_eq!(fs::read(&safe).unwrap(), b"original");
}

/// The server writes with the rights of root. Another container can put links into a share:
/// a temporary file must not be opened through one.
#[test]
fn planted_links_are_not_written_through() {
    let nas = Nas::new(|_| {});
    let victim = nas.at("mnt/user/system/docker/docker.img");
    let before = fs::read(&victim).unwrap();
    let dir = nas.at("mnt/user/Backup");
    for n in 0..5 {
        symlink(&victim, dir.join(format!(".fnf-t-{n}.part"))).unwrap();
    }
    let (state, _) = crate::jobs::copy::run(
        "t",
        &[nas.at("mnt/user/Filme/a.mkv")],
        &dir,
        &Default::default(),
        crate::jobs::copy::Mode::Copy,
        &Default::default(),
        &|_| {},
    );
    assert_eq!(state, crate::jobs::JobState::Done);
    let sums = dir.join("liste.sha256");
    symlink(
        &victim,
        dir.join(format!("liste.sha256.tmp-{}", std::process::id())),
    )
    .unwrap();
    crate::fs_atomic::write_atomic(&sums, b"x").unwrap();
    assert_eq!(fs::read(&sums).unwrap(), b"x");
    assert_eq!(fs::read(&victim).unwrap(), before);
}

/// A job may wait for hours behind another one; meanwhile a folder on the way can become a
/// link into a locked one.
#[test]
fn a_waiting_job_is_checked_again_when_it_runs() {
    use serde_json::json;
    let nas = Nas::new(|_| {});
    let manager = JobManager::new(Arc::new(|_| {}));
    let start = |spec: serde_json::Value| manager.start(serde_json::from_value(spec).unwrap());
    // the same names behind the link
    fs::write(nas.at("mnt/user/system/docker/b.mkv"), "x").unwrap();
    fs::write(nas.at("mnt/user/Filme/warten.txt"), "neu").unwrap();
    fs::write(nas.at("mnt/user/Backup/warten.txt"), "alt").unwrap();
    // asks because the target exists – and waits
    let first = start(json!({ "kind": "copy", "sources": [nas.text("mnt/user/Filme/warten.txt")], "targetDir": nas.text("mnt/user/Backup") })).unwrap();
    let second = start(json!({ "kind": "delete", "paths": [nas.text("mnt/user/Filme/Alt/b.mkv")], "mode": "permanent" })).unwrap();
    fs::rename(nas.at("mnt/user/Filme/Alt"), nas.at("mnt/user/Filme/Weg")).unwrap();
    symlink(
        nas.at("mnt/user/system/docker"),
        nas.at("mnt/user/Filme/Alt"),
    )
    .unwrap();
    manager.cancel(&first);
    let until = Instant::now() + Duration::from_secs(20);
    let job = loop {
        let job = manager.list().into_iter().find(|j| j.id == second).unwrap();
        if job.state.is_finished() {
            break job;
        }
        assert!(Instant::now() < until, "the job hangs");
        std::thread::sleep(Duration::from_millis(5));
    };
    assert!(nas.at("mnt/user/system/docker/b.mkv").exists());
    assert_eq!(job.summary.unwrap().error.map(|e| e.code), LOCKED_CODE);
}

/// Whoever locks a folder on a pool means the folder – not one of its two names.
#[test]
fn a_lock_on_a_pool_holds_for_the_share() {
    let nas = Nas::new(|s| {
        s.exclude = vec!["/mnt/cache/appdata/plex".into(), "/mnt/disk1/Filme".into()];
        s.show_disks = true;
    });
    for locked in [
        "mnt/cache/appdata/plex/db",
        "mnt/user/appdata/plex/db",
        "mnt/disk1/Filme/a.mkv",
        "mnt/user/Filme/a.mkv",
        "mnt/user0/Filme",
    ] {
        assert_eq!(
            code(check(&nas.at(locked), Follow::Yes)),
            LOCKED_CODE,
            "{locked}"
        );
    }
    assert_eq!(nas.names("mnt/user"), ["Backup", "appdata"]);
}

/// Mistakes in `FNF_EXCLUDE` would leave open what was meant to be locked.
#[test]
fn mistakes_in_the_list_of_locked_folders_are_found() {
    let nas = Nas::new(|_| {});
    let policy = |exclude: &str| {
        Policy::new(Settings {
            root: nas.root.clone(),
            view: nas.root.clone(),
            exclude: vec![exclude.into()],
            show: Vec::new(),
            show_disks: false,
            own: Vec::new(),
            private: Vec::new(),
        })
    };
    let two = policy("/mnt/user/Backup /mnt/user/Filme").unwrap_err();
    assert!(
        two.starts_with("FNF_EXCLUDE: entry 1") && two.contains("comma"),
        "{two}"
    );
    assert_eq!(
        policy("/mnt/user/Bakup")
            .unwrap()
            .missing(&["/mnt/user/Bakup".into()]),
        [0]
    );
    // Linux only: macOS finds a folder under every spelling
    // a folder a Mac created may be spelled with combining characters
    fs::create_dir(nas.at("mnt/user/Bu\u{308}ro")).unwrap();
    if fs::symlink_metadata(nas.at("mnt/user/B\u{fc}ro")).is_err() {
        let lock = policy("/mnt/user/B\u{fc}ro").unwrap();
        for spelled in ["mnt/user/Bu\u{308}ro/x", "mnt/user/B\u{fc}ro"] {
            let found = lock.check(&nas.at(spelled), Follow::Yes);
            assert_eq!(code(found), LOCKED_CODE, "{spelled}");
        }
    }
    // where `Backup` and `backup` are two names (Linux), the wrong one locks nothing
    if fs::symlink_metadata(nas.at("mnt/user/backup")).is_err() {
        let case = policy("/mnt/user/backup/2025").unwrap_err();
        assert!(
            case.starts_with("FNF_EXCLUDE: entry 1") && case.contains("lower case"),
            "{case}"
        );
    }
}

/// In the container the app's paths begin at `/` – so do `/config`, `/etc` and `/app`. Only the
/// server's own folder is free for its settings and caches.
#[test]
fn the_server_writes_its_own_folder_and_nothing_else_outside() {
    let nas = Nas::new(|_| {});
    let container = Policy::new(Settings {
        root: nas.root.clone(),
        view: "/".into(),
        exclude: Vec::new(),
        show: Vec::new(),
        show_disks: false,
        own: Vec::new(),
        private: vec!["/config".into()],
    })
    .unwrap();
    for own in [
        "/config/settings.json",
        "/config/cache/archive-view/1/a.txt",
    ] {
        assert!(!container.guards(Path::new(own)), "{own}");
        // nobody gets there with a path of their own
        assert!(container.check(Path::new(own), Follow::Yes).is_err());
    }
    for guarded in [
        "/etc/passwd",
        "/config2/x",
        "/config/../etc/x",
        "/mnt/user/x",
        "/",
    ] {
        assert!(container.guards(Path::new(guarded)), "{guarded}");
    }
}

/// What the watcher reports about `/mnt` and `/mnt/user` names no locked folder.
#[test]
fn the_watcher_is_silent_about_locked_folders() {
    let nas = Nas::new(|_| {});
    let names = |dir: &str, names: &[&str]| {
        let event = crate::watch::changes(&nas.at(dir), names.iter().map(OsString::from).collect());
        serde_json::to_string(&event).unwrap()
    };
    let user = names("mnt/user", &["system", "Filme", "Weg"]);
    assert!(user.contains("Filme") && user.contains("Weg"), "{user}");
    assert!(!user.contains("system"), "{user}");
    assert_eq!(names("mnt", &["disk1", "cache", "disk9"]), "null");
    assert_eq!(names("mnt/user/appdata", &["files-and-folders"]), "null");
}

/// `weg/NeuerShare` with a link `weg -> /mnt/user` would be a new share.
#[test]
fn no_share_is_created_through_a_link() {
    let nas = Nas::new(|_| {});
    symlink(nas.at("mnt/user"), nas.at("mnt/user/Filme/weg")).unwrap();
    symlink(nas.at("mnt/user/system"), nas.at("mnt/user/Filme/sys")).unwrap();
    for name in ["weg/NeuerShare", "weg/NeuerShare/x", "sys/x", "sys/x/y"] {
        let made = crate::fileops::make_dir(&nas.at("mnt/user/Filme"), name);
        assert_eq!(made.err().map(|e| e.code), LOCKED_CODE, "{name}");
    }
    assert!(!nas.at("mnt/user/NeuerShare").exists());
    assert!(!nas.at("mnt/user/system/x").exists());
    crate::fileops::make_dir(&nas.at("mnt/user/Filme"), "a/b/c").unwrap();
    crate::fileops::make_dir(&nas.at("mnt/user/Filme"), "a/b/d").unwrap();
    assert!(nas.at("mnt/user/Filme/a/b/d").is_dir());
}

/// A deleted file `Alt` in the trash is in the way of the folder `Alt` a later one needs.
#[test]
fn a_file_in_the_trash_does_not_block_a_folder() {
    let nas = Nas::new(|_| {});
    let trash = |path: &str| super::trash(&nas.at(path)).expect("a policy").unwrap();
    fs::rename(nas.at("mnt/user/Filme/Alt"), nas.at("mnt/user/Filme/Neu")).unwrap();
    fs::write(nas.at("mnt/user/Filme/Alt"), "eine Datei").unwrap();
    trash("mnt/user/Filme/Alt");
    fs::rename(nas.at("mnt/user/Filme/Neu"), nas.at("mnt/user/Filme/Alt")).unwrap();
    fs::write(nas.at("mnt/user/Filme/Alt/c.mkv"), "c").unwrap();
    trash("mnt/user/Filme/Alt/b.mkv");
    trash("mnt/user/Filme/Alt/c.mkv");
    let kept = nas.at("mnt/user/Filme/.Recycle.Bin");
    assert_eq!(fs::read(kept.join("Alt")).unwrap(), b"eine Datei");
    assert!(kept.join("Alt (1)/b.mkv").exists() && kept.join("Alt (1)/c.mkv").exists());
}

/// Whatever creates, replaces or renames something goes through this module (or
/// `platform::rename_noreplace`, which asks it): a direct call would write under a locked name
/// or through a planted link. Files that write only into folders of the app are named here, a
/// single line says why (`// direct: …`).
#[test]
fn nothing_writes_on_its_own() {
    const DIRECT: [&str; 7] = [
        "fs::rename(",
        "fs::copy(",
        "fs::write(",
        "fs::hard_link(",
        "fs::create_dir(",
        "fs::create_dir_all(",
        "File::create(",
    ];
    const OWN: [&str; 10] = [
        "archive/view.rs",
        "commands/update.rs",
        "access.rs",
        "commands/url_download.rs",
        "fs_atomic.rs",
        "image_overview/thumbs.rs",
        // server connections: not in the server version
        "jobs/transfer.rs",
        "mcp/server.rs",
        "platform.rs",
        "platform/origin_mark.rs",
    ];
    for (rel, code) in sources() {
        if OWN.contains(&rel.as_str()) {
            continue;
        }
        for (i, line) in code.lines().enumerate() {
            let direct = DIRECT.iter().any(|d| line.contains(d));
            let explained = i > 0
                && code
                    .lines()
                    .nth(i - 1)
                    .is_some_and(|l| l.contains("// direct: "));
            assert!(
                !direct || explained || line.trim_start().starts_with("//"),
                "{rel}:{}",
                i + 1
            );
        }
    }
}

/// The sources of this library without their tests.
fn sources() -> Vec<(String, String)> {
    let src = Path::new(env!("CARGO_MANIFEST_DIR")).join("src");
    let mut stack = vec![src.clone()];
    let mut out = Vec::new();
    while let Some(dir) = stack.pop() {
        for e in fs::read_dir(&dir).unwrap() {
            let path = e.unwrap().path();
            if path.is_dir() {
                stack.push(path);
                continue;
            }
            let rel = path
                .strip_prefix(&src)
                .unwrap()
                .to_string_lossy()
                .into_owned();
            if !rel.ends_with(".rs") || rel.contains("tests") {
                continue;
            }
            let text = fs::read_to_string(&path).unwrap();
            let code = text.split("mod tests {").next().unwrap().to_owned();
            out.push((rel, code));
        }
    }
    assert!(out.len() > 100, "the sources were found");
    out
}

/// Every walk goes through [`read_dir`]: a direct call would enter a locked folder. Files
/// that read only folders of the app itself are named here.
#[test]
fn no_walk_reads_folders_on_its_own() {
    const OWN: [&str; 14] = [
        "access.rs",
        "archive/view.rs",
        "fs_atomic.rs",
        "image_overview/thumbs.rs",
        "metadata/run.rs",
        "mr_import/mod.rs",
        "platform/attributes.rs",
        "platform/terminal_run.rs",
        "platform/volumes.rs",
        "session.rs",
        "remote/sftp.rs",
        "remote/testserver.rs",
        "terminal/pty.rs",
        "tools.rs",
    ];
    for (rel, code) in sources() {
        if OWN.contains(&rel.as_str()) {
            continue;
        }
        for (i, line) in code.lines().enumerate() {
            let direct = line.contains("read_dir(") && !line.contains("access::read_dir(");
            assert!(
                !direct || line.trim_start().starts_with("//"),
                "{rel}:{}",
                i + 1
            );
        }
    }
}
