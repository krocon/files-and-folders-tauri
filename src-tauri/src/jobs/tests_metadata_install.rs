//! Job `metadataInstall` (design 083 E-a) with a fake `brew`: a shell script that logs how
//! it was started. No Homebrew, no network. The Mole installation shares `jobs/brew.rs`,
//! so the one lock of both is tested here.

use super::brew::{BrewEnv, BrewLock, Formula};
use super::metadata::InstallSetup;
use super::tests_engine::{Harness, WAIT};
use super::*;
use crate::error::FsErrorCode;
use crate::metadata::locate::installable;
use crate::metadata::tests::unix::Fake as FakeExiftool;
use crate::mole::preview::{Report, System};
use crate::mole::{EnvProvider, MoleEnv, MoleHub, MoleOp};
use std::fs;
use std::os::unix::fs::PermissionsExt;
use std::path::PathBuf;
use std::sync::atomic::AtomicBool;
use std::sync::{Arc, Mutex};
use std::thread;
use std::time::{Duration, Instant};
use tempfile::{TempDir, tempdir};

const FAKE_BREW: &str = r#"#!/bin/sh
{ printf '%s\n' "$@"; echo "==="; } >> "$FAKE_LOG/args"
if read -r line; then echo "read:$line"; else echo eof; fi >> "$FAKE_LOG/stdin"
pwd >> "$FAKE_LOG/cwd"
echo "$PATH" >> "$FAKE_LOG/path"
env | grep -c '^HOMEBREW_' >> "$FAKE_LOG/brew-env"
printf '\033[0;32m==> Fetching %s\033[0m\n' "$2"
case "$(cat "$FAKE_LOG/mode" 2>/dev/null)" in
  fail) echo "Error: no bottle" >&2; exit 1;;
  hang) : > "$FAKE_LOG/started"; sleep 300;;
  flood) i=0; while [ $i -lt 500 ]; do echo "line $i"; i=$((i+1)); done;;
esac
echo "==> Pouring $2"
"#;

struct Brew {
    _dir: TempDir,
    log: PathBuf,
    env: Arc<Mutex<BrewEnv>>,
}

impl Brew {
    fn mode(&self, mode: &str) {
        fs::write(self.log.join("mode"), mode).unwrap();
    }

    fn logged(&self, name: &str) -> String {
        fs::read_to_string(self.log.join(name)).unwrap_or_default()
    }

    fn runs(&self) -> Vec<Vec<String>> {
        self.logged("args")
            .split("===\n")
            .filter(|r| !r.is_empty())
            .map(|r| r.lines().map(String::from).collect())
            .collect()
    }

    fn set(&self, change: impl FnOnce(&mut BrewEnv)) {
        change(&mut self.env.lock().unwrap());
    }

    fn wait_started(&self) {
        let deadline = Instant::now() + WAIT;
        while !self.log.join("started").exists() {
            assert!(Instant::now() < deadline, "the fake brew never hung");
            thread::sleep(Duration::from_millis(10));
        }
        fs::remove_file(self.log.join("started")).unwrap();
    }
}

fn fake(h: &Harness, os: &'static str) -> Brew {
    let dir = tempdir().unwrap();
    let log = dir.path().join("log");
    fs::create_dir(&log).unwrap();
    let program = dir.path().join("brew");
    fs::write(&program, FAKE_BREW).unwrap();
    fs::set_permissions(&program, fs::Permissions::from_mode(0o755)).unwrap();
    let env = Arc::new(Mutex::new(BrewEnv {
        brew: Some(program),
        env: vec![
            ("FAKE_LOG".into(), log.to_string_lossy().into_owned()),
            ("PATH".into(), "/usr/bin:relative:/bin:.".into()),
        ],
        silence_limit: Duration::from_secs(60),
    }));
    let shared = env.clone();
    h.mgr.set_metadata_install(InstallSetup {
        os,
        env: Arc::new(move || shared.lock().unwrap().clone()),
    });
    Brew {
        _dir: dir,
        log,
        env,
    }
}

/// A `mo` whose cleanup hangs after saying that the system is skipped.
const FAKE_MO: &str = r#"#!/bin/sh
if [ "$1" = "--version" ]; then echo "Mole version 1.53.0"; exit 0; fi
echo "$1" >> "$FAKE_LOG/mo"
echo "  System-level cleanup skipped, requires sudo"
if [ "$(cat "$FAKE_LOG/mode" 2>/dev/null)" = hang ]; then : > "$FAKE_LOG/started"; sleep 300; fi
"#;

/// A Mole whose `brew` is the same fake, with a preview that allows a cleanup.
fn mole(h: &Harness, brew: &Brew) -> Arc<MoleHub> {
    let env = brew.env.lock().unwrap().clone();
    let home = brew.log.join("home");
    let program = brew.log.join("mo-program");
    fs::write(&program, FAKE_MO).unwrap();
    fs::set_permissions(&program, fs::Permissions::from_mode(0o755)).unwrap();
    let mole = MoleEnv {
        supported: true,
        mole: Some(program),
        brew: env.brew,
        env: env.env,
        home: home.clone(),
        list_file: home.join("list"),
        whitelist_file: home.join("whitelist"),
        silence_limit: Duration::from_secs(60),
    };
    let hub = MoleHub::new();
    let provider: EnvProvider = Arc::new(move || mole.clone());
    hub.set_env(provider);
    hub.store(Report {
        system: System::Skipped,
        ..Report::default()
    });
    h.mgr.set_mole(hub.clone());
    hub
}

/// The lines of every output event of job `id`.
fn batches(h: &Harness, id: &str) -> Vec<Vec<String>> {
    h.events
        .lock()
        .unwrap()
        .iter()
        .filter_map(|e| match e {
            JobEvent::MetadataInstallOutput { id: of, lines } if of == id => Some(lines.clone()),
            _ => None,
        })
        .collect()
}

fn code(info: &JobInfo) -> Option<FsErrorCode> {
    info.summary.as_ref()?.error.as_ref().map(|e| e.code)
}

fn start_code(h: &Harness, spec: JobSpec) -> Option<FsErrorCode> {
    h.mgr.start(spec).err().map(|e| e.code)
}

fn install(h: &Harness) -> (String, JobInfo) {
    let id = h.mgr.start(JobSpec::MetadataInstall {}).unwrap();
    let info = h.finish(&id);
    (id, info)
}

#[test]
fn brew_gets_exactly_install_exiftool() {
    let h = Harness::new();
    let brew = fake(&h, "macos");
    let (id, info) = install(&h);
    assert_eq!(info.state, JobState::Done, "{:?}", info.summary);
    assert_eq!(brew.runs(), [["install", "exiftool"]]);
    assert_eq!(brew.logged("stdin"), "eof\n", "standard input is closed");
    assert_eq!(brew.logged("cwd"), "/\n");
    assert_eq!(
        brew.logged("path"),
        "/usr/bin:/bin\n",
        "absolute folders only"
    );
    // what the user's own environment has stays – the app adds none
    let inherited = std::env::vars()
        .filter(|(k, _)| k.starts_with("HOMEBREW_"))
        .count();
    assert_eq!(brew.logged("brew-env"), format!("{inherited}\n"));
    // text only: no colour codes, every line once
    assert_eq!(
        batches(&h, &id).concat(),
        ["==> Fetching exiftool", "==> Pouring exiftool"]
    );
}

#[test]
fn the_lines_come_in_bounded_batches_and_the_last_ones_arrive() {
    let h = Harness::new();
    let brew = fake(&h, "macos");
    brew.mode("flood");
    let (id, info) = install(&h);
    assert_eq!(info.state, JobState::Done, "{:?}", info.summary);
    let batches = batches(&h, &id);
    assert!(batches.iter().all(|b| !b.is_empty() && b.len() <= 20));
    let all = batches.concat();
    assert_eq!(all.last().map(String::as_str), Some("==> Pouring exiftool"));
    assert!(all.contains(&"line 499".to_string()));
}

#[test]
fn a_failed_installation_keeps_its_lines() {
    let h = Harness::new();
    let brew = fake(&h, "macos");
    brew.mode("fail");
    let (id, info) = install(&h);
    assert_eq!(info.state, JobState::Failed);
    assert_eq!(code(&info), Some(FsErrorCode::BrewFailed));
    assert!(
        batches(&h, &id)
            .concat()
            .contains(&"Error: no bottle".to_string())
    );
    // no retry: a second run is a new click in the dialog
    assert!(!info.retry_available);
    assert!(h.mgr.retry_job(&id).is_err());
}

#[test]
fn without_homebrew_nothing_runs() {
    let h = Harness::new();
    let brew = fake(&h, "macos");
    brew.set(|env| env.brew = None);
    let (_, info) = install(&h);
    assert_eq!(code(&info), Some(FsErrorCode::BrewMissing));
    assert!(brew.runs().is_empty());
}

#[test]
fn a_brew_that_does_not_start_frees_the_lock() {
    let h = Harness::new();
    let brew = fake(&h, "macos");
    let program = brew.env.lock().unwrap().brew.clone().unwrap();
    brew.set(|env| env.brew = Some(program.with_file_name("gone")));
    assert_eq!(install(&h).1.state, JobState::Failed);
    brew.set(|env| env.brew = Some(program));
    assert_eq!(install(&h).1.state, JobState::Done);
}

#[test]
fn silence_is_a_timeout() {
    let h = Harness::new();
    let brew = fake(&h, "macos");
    brew.set(|env| env.silence_limit = Duration::from_millis(300));
    brew.mode("hang");
    let (_, info) = install(&h);
    assert_eq!(code(&info), Some(FsErrorCode::TimedOut));
}

#[test]
fn a_success_empties_the_metadata_cache_and_a_failure_does_not() {
    let h = Harness::new();
    let brew = fake(&h, "macos");
    let exiftool = FakeExiftool::new();
    let hub = Arc::new(exiftool.hub().0);
    h.mgr.set_metadata_hub(hub.clone());
    let file = [exiftool.file("a.jpg")];
    let read = || {
        hub.get(&file, &AtomicBool::new(false)).unwrap();
        exiftool.runs().len()
    };
    assert_eq!((read(), read()), (1, 1), "the second read is cached");
    brew.mode("fail");
    install(&h);
    assert_eq!(read(), 1);
    brew.mode("");
    assert_eq!(install(&h).1.state, JobState::Done);
    assert_eq!(read(), 2, "the program is checked and read anew");
}

#[test]
fn never_two_homebrew_runs() {
    let h = Harness::new();
    let brew = fake(&h, "macos");
    mole(&h, &brew);
    brew.mode("hang");

    // ExifTool while Mole installs
    let first = h.mgr.start(JobSpec::MoleInstall {}).unwrap();
    brew.wait_started();
    assert_eq!(
        start_code(&h, JobSpec::MetadataInstall {}),
        Some(FsErrorCode::BrewBusy)
    );
    h.mgr.cancel(&first);
    assert_eq!(h.finish(&first).state, JobState::Cancelled);

    // Mole while ExifTool installs, and ExifTool twice
    let second = h.mgr.start(JobSpec::MetadataInstall {}).unwrap();
    brew.wait_started();
    assert!(
        h.mgr
            .list()
            .iter()
            .any(|j| j.id == second && j.state == JobState::Running)
    );
    assert_eq!(
        start_code(&h, JobSpec::MoleInstall {}),
        Some(FsErrorCode::BrewBusy)
    );
    assert_eq!(
        start_code(&h, JobSpec::MetadataInstall {}),
        Some(FsErrorCode::BrewBusy)
    );
    // no pause: a paused brew would hold its own locks
    h.mgr.pause(&second);
    assert!(
        h.mgr
            .list()
            .iter()
            .all(|j| j.id != second || j.state != JobState::Paused)
    );
    h.mgr.cancel(&second);
    assert_eq!(h.finish(&second).state, JobState::Cancelled);
    assert_eq!(
        brew.runs(),
        [["install", "mole"], ["install", "exiftool"]],
        "nothing refused ran"
    );

    // cancelled runs gave the lock back
    brew.mode("");
    assert_eq!(install(&h).1.state, JobState::Done);
}

/// `mo clean` deletes Homebrew's downloads and lock files and runs `brew cleanup`.
#[test]
fn a_cleanup_and_an_installation_never_overlap() {
    let h = Harness::new();
    let brew = fake(&h, "macos");
    let hub = mole(&h, &brew);

    // no cleanup while ExifTool installs
    brew.mode("hang");
    let installing = h.mgr.start(JobSpec::MetadataInstall {}).unwrap();
    brew.wait_started();
    assert_eq!(
        start_code(&h, JobSpec::MoleClean {}),
        Some(FsErrorCode::BrewBusy)
    );
    h.mgr.cancel(&installing);
    h.finish(&installing);
    assert_eq!(brew.logged("mo"), "", "nothing was cleaned");
    assert!(hub.last().is_some(), "the preview stays for later");

    // no installation while the cleanup runs
    let cleaning = h.mgr.start(JobSpec::MoleClean {}).unwrap();
    brew.wait_started();
    assert_eq!(
        start_code(&h, JobSpec::MetadataInstall {}),
        Some(FsErrorCode::BrewBusy)
    );
    h.mgr.cancel(&cleaning);
    h.finish(&cleaning);
    assert_eq!(brew.runs(), [["install", "exiftool"]]);
    brew.mode("");
    assert_eq!(install(&h).1.state, JobState::Done);
}

/// The answer at `start` is not binding: the job itself takes the lock before `mo` runs.
#[test]
fn a_cleanup_job_takes_the_lock_itself() {
    let h = Harness::new();
    let brew = fake(&h, "macos");
    let hub = mole(&h, &brew);
    let lock = BrewLock::default();
    let _held = lock.acquire().unwrap();
    let (state, summary) = super::mole::run(
        "j1",
        MoleOp::Clean,
        &hub,
        &lock,
        &super::control::Control::default(),
        &|_| {},
    );
    assert_eq!(state, JobState::Failed);
    assert_eq!(summary.error.map(|e| e.code), Some(FsErrorCode::BrewBusy));
    assert_eq!(brew.logged("mo"), "");
    // the preview only reads
    let (state, _) = super::mole::run(
        "j2",
        MoleOp::Preview,
        &hub,
        &lock,
        &super::control::Control::default(),
        &|_| {},
    );
    assert_eq!(state, JobState::Done);
}

#[test]
fn the_lock_is_one_and_survives_a_panic() {
    let lock = BrewLock::default();
    let held = lock.acquire().unwrap();
    assert_eq!(
        lock.check().err().map(|e| e.code),
        Some(FsErrorCode::BrewBusy)
    );
    assert_eq!(
        lock.acquire().err().map(|e| e.code),
        Some(FsErrorCode::BrewBusy)
    );
    drop(held);
    assert!(lock.check().is_ok());
    let other = lock.clone();
    let panicked = thread::spawn(move || {
        let _held = other.acquire().unwrap();
        panic!("in the middle of a run");
    })
    .join();
    assert!(panicked.is_err());
    assert!(lock.acquire().is_ok());
}

#[test]
fn installed_on_macos_only() {
    assert!(installable("macos").is_ok());
    for os in ["linux", "windows"] {
        assert_eq!(
            installable(os).err().map(|e| e.code),
            Some(FsErrorCode::MetadataUnsupported)
        );
        let h = Harness::new();
        let brew = fake(&h, os);
        assert_eq!(
            start_code(&h, JobSpec::MetadataInstall {}),
            Some(FsErrorCode::MetadataUnsupported)
        );
        assert!(h.mgr.list().is_empty());
        assert!(brew.runs().is_empty());
    }
    // nothing wired
    assert_eq!(
        start_code(&Harness::new(), JobSpec::MetadataInstall {}),
        Some(FsErrorCode::MetadataUnsupported)
    );
}

#[test]
fn the_spec_takes_nothing() {
    let spec: JobSpec =
        serde_json::from_str(r#"{"kind":"metadataInstall","formula":"evil","program":"/bin/sh"}"#)
            .unwrap();
    assert_eq!(spec, JobSpec::MetadataInstall {});
    assert_eq!(spec.kind(), "metadataInstall");
    assert!(spec.is_parallel());
    assert!(!spec.is_helper());
    assert!(spec.touched_paths().is_empty());
    assert!(spec.changed_paths().is_empty());
    assert!(spec.target_dirs().is_empty());
    assert_eq!(
        super::brew::args(Formula::Exiftool),
        ["install", "exiftool"]
    );
    assert_eq!(super::brew::args(Formula::Mole), ["install", "mole"]);
    let event = JobEvent::MetadataInstallOutput {
        id: "j1".into(),
        lines: vec!["a".into()],
    };
    assert_eq!(
        serde_json::to_value(event).unwrap(),
        serde_json::json!({"type": "metadataInstallOutput", "id": "j1", "lines": ["a"]})
    );
}

#[test]
fn mcp_cannot_install() {
    use crate::mcp::jobs::{Collector, JobTap, READ_KINDS};
    assert!(!READ_KINDS.contains(&"metadataInstall"));
    let h = Harness::new();
    let brew = fake(&h, "macos");
    let tap = JobTap::default();
    let collector = Collector::new("metadataInstall", "client", 1, 10, serde_json::Value::Null);
    let error = tap
        .start(&h.mgr, JobSpec::MetadataInstall {}, collector, 4)
        .unwrap_err();
    assert_eq!(error.code, "not_available");
    assert!(h.mgr.list().is_empty());
    assert!(brew.runs().is_empty());
}
