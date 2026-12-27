//! Jobs `molePreview`, `moleClean`, `moleInstall` (design 082) with fake `mo` and `brew`:
//! shell scripts that log how they were started. No real Mole, no Homebrew, no network.

use super::tests_engine::{Harness, WAIT};
use super::*;
use crate::error::FsErrorCode;
use crate::mole::preview::{Report, System};
use crate::mole::{EnvProvider, MoleEnv, MoleHub, MoleOp};
use std::fs;
use std::os::unix::fs::PermissionsExt;
use std::path::{Path, PathBuf};
use std::sync::Arc;
use std::thread;
use std::time::{Duration, Instant};
use tempfile::{TempDir, tempdir};

/// `$FAKE_LOG/mode` says how the fake behaves; it logs arguments, terminal, folder and
/// environment of every run that is not `--version`.
const FAKE_MO: &str = r#"#!/bin/sh
if [ "$1" = "--version" ]; then
  echo "Mole version $(cat "$FAKE_LOG/version" 2>/dev/null || echo 1.53.0)"
  exit 0
fi
{ printf '%s\n' "$@"; echo "==="; } >> "$FAKE_LOG/args"
if [ -t 0 ]; then echo tty; else echo notty; fi >> "$FAKE_LOG/tty"
if read -r line; then echo "read:$line"; else echo eof; fi >> "$FAKE_LOG/stdin"
pwd >> "$FAKE_LOG/cwd"
echo "$PATH" >> "$FAKE_LOG/path"
echo "$TERM" >> "$FAKE_LOG/term"
mode=$(cat "$FAKE_LOG/mode" 2>/dev/null)
[ "$mode" = silent ] && sleep 300
if [ "$mode" = dots ]; then
  # progress without a line end (a download): output all the same
  for i in 1 2 3 4 5; do printf '.'; sleep 0.2; done
  echo
fi
case "$1 $2" in
  "clean --dry-run")
    echo "Clean Your Mac"
    if [ "$mode" = admin ]; then
      echo "✓ Admin access available, system preview included"
    else
      echo "◎ System caches need sudo, run sudo -v && mo clean --dry-run for full preview"
    fi
    echo "✓ Whitelist: 1 core patterns active"
    echo "  ↳ /keep/*"
    printf '\033[0;32m➤ Dev tools\033[0m\n'
    echo "  → npm cache · would clean"
    echo "➤ Browsers"
    echo "  ✓ Nothing to clean"
    if [ "$mode" != stale ]; then
      printf '# Mole Cleanup Preview - now\n\n=== Dev tools ===\n/tmp/fake cache ä  # 1KB\n' > "$FAKE_LIST"
    fi
    if [ "$mode" = previewfail ]; then
      echo "boom: cannot scan" >&2
      exit 1
    fi
    echo "Potential space: 1KB | Items: 1 | Categories: 1";;
  "clean ")
    case "$mode" in
      sudo)
        echo "Running in non-interactive mode"
        echo "  System-level cleanup enabled, sudo session active"
        sleep 1
        : > "$FAKE_LOG/marker";;
      nosysline)
        # a Mole that words its lines differently: nothing says the system is skipped
        echo "Running in non-interactive mode"
        echo "➤ Dev tools"
        sleep 1
        : > "$FAKE_LOG/marker";;
      hang)
        echo "  System-level cleanup skipped, requires sudo"
        echo "➤ Dev tools"
        sleep 300 &
        echo $! > "$FAKE_LOG/child"
        wait;;
      *)
        echo "Running in non-interactive mode"
        echo "  System-level cleanup skipped, requires sudo"
        printf '\033[0;32m➤ Dev tools\033[0m\n'
        sleep 0.3
        echo "  ✓ npm cache · cleaned"
        echo "Space freed: 1KB";;
    esac;;
esac
"#;

const FAKE_BREW: &str = r#"#!/bin/sh
{ printf '%s\n' "$@"; echo "==="; } >> "$FAKE_LOG/brew-args"
env | grep -c '^HOMEBREW_' >> "$FAKE_LOG/brew-env"
echo "==> Fetching mole"
echo "==> Pouring mole--1.77.0.arm64_tahoe.bottle.tar.gz"
if [ "$(cat "$FAKE_LOG/mode" 2>/dev/null)" = brewfail ]; then
  echo "Error: no bottle" >&2
  exit 1
fi
"#;

struct Fake {
    _dir: TempDir,
    log: PathBuf,
    hub: Arc<MoleHub>,
    env: MoleEnv,
}

fn program(dir: &Path, name: &str, body: &str) -> PathBuf {
    let p = dir.join(name);
    fs::write(&p, body).unwrap();
    fs::set_permissions(&p, fs::Permissions::from_mode(0o755)).unwrap();
    p
}

fn set_env(hub: &MoleHub, env: MoleEnv) {
    let provider: EnvProvider = Arc::new(move || env.clone());
    hub.set_env(provider);
}

fn fake(h: &Harness) -> Fake {
    let dir = tempdir().unwrap();
    let log = dir.path().join("log");
    fs::create_dir(&log).unwrap();
    let list = dir.path().join("clean-list.txt");
    let env = MoleEnv {
        supported: true,
        mole: Some(program(dir.path(), "mo", FAKE_MO)),
        brew: Some(program(dir.path(), "brew", FAKE_BREW)),
        env: vec![
            ("FAKE_LOG".into(), log.to_string_lossy().into_owned()),
            ("FAKE_LIST".into(), list.to_string_lossy().into_owned()),
            ("PATH".into(), "/usr/bin:relative:/bin:.".into()),
        ],
        home: dir.path().join("home"),
        list_file: list,
        whitelist_file: dir.path().join("whitelist"),
        silence_limit: Duration::from_secs(60),
    };
    let hub = MoleHub::new();
    set_env(&hub, env.clone());
    h.mgr.set_mole(hub.clone());
    Fake {
        _dir: dir,
        log,
        hub,
        env,
    }
}

fn mode(f: &Fake, mode: &str) {
    fs::write(f.log.join("mode"), mode).unwrap();
}

fn logged(f: &Fake, name: &str) -> String {
    fs::read_to_string(f.log.join(name)).unwrap_or_default()
}

/// The argument arrays `mo` (or `brew`) was started with.
fn runs(f: &Fake, name: &str) -> Vec<Vec<String>> {
    logged(f, name)
        .split("===\n")
        .filter(|r| !r.is_empty())
        .map(|r| r.lines().map(String::from).collect())
        .collect()
}

fn code(info: &JobInfo) -> Option<FsErrorCode> {
    info.summary.as_ref()?.error.as_ref().map(|e| e.code)
}

fn start_code(h: &Harness, spec: JobSpec) -> Option<FsErrorCode> {
    h.mgr.start(spec).err().map(|e| e.code)
}

/// The Mole events of job `id`: (partial, report, lines).
fn reports(h: &Harness, id: &str) -> Vec<(bool, Option<Report>, Vec<String>)> {
    h.events
        .lock()
        .unwrap()
        .iter()
        .filter_map(|e| match e {
            JobEvent::MoleReport {
                id: of,
                partial,
                report,
                lines,
                ..
            } if of == id => Some((*partial, report.as_deref().cloned(), lines.clone())),
            _ => None,
        })
        .collect()
}

/// The areas each Mole event of job `id` names (all of them so far, in order).
fn sections(h: &Harness, id: &str) -> Vec<Vec<String>> {
    h.events
        .lock()
        .unwrap()
        .iter()
        .filter_map(|e| match e {
            JobEvent::MoleReport {
                id: of, sections, ..
            } if of == id => Some(sections.clone()),
            _ => None,
        })
        .collect()
}

fn preview(h: &Harness) -> JobInfo {
    let id = h.mgr.start(JobSpec::MolePreview {}).unwrap();
    h.finish(&id)
}

fn alive(pid: i32) -> bool {
    // SAFETY: signal 0 only checks for existence.
    unsafe { libc::kill(pid, 0) == 0 }
}

fn wait_for(what: &str, cond: impl Fn() -> bool) {
    let deadline = Instant::now() + WAIT;
    while !cond() {
        assert!(Instant::now() < deadline, "{what}");
        thread::sleep(Duration::from_millis(10));
    }
}

#[test]
fn preview_reports_the_table() {
    let h = Harness::new();
    let f = fake(&h);
    let id = h.mgr.start(JobSpec::MolePreview {}).unwrap();
    let info = h.finish(&id);
    assert_eq!(info.state, JobState::Done, "{:?}", info.summary);
    // started without a shell, without a terminal, with nothing to read, in `/`
    assert_eq!(runs(&f, "args"), [["clean", "--dry-run"]]);
    assert_eq!(logged(&f, "tty"), "notty\n");
    assert_eq!(logged(&f, "stdin"), "eof\n");
    assert_eq!(logged(&f, "cwd"), "/\n");
    assert_eq!(logged(&f, "term"), "dumb\n");
    assert_eq!(
        logged(&f, "path"),
        "/usr/bin:/bin\n",
        "absolute folders only"
    );
    let events = reports(&h, &id);
    let (partial, report, _) = events.last().unwrap();
    assert!(!partial);
    let report = report.clone().unwrap();
    assert!(report.recognised);
    assert_eq!(report.system, System::Skipped);
    assert_eq!(report.rows.len(), 1);
    assert_eq!(report.rows[0].path, "/tmp/fake cache ä");
    assert_eq!(report.protected, ["/keep/*"]);
    assert!(!report.id.is_empty());
    assert_eq!(f.hub.last(), Some(report));
    assert_eq!(f.hub.running(), None);
    // the section Mole is at shows as the current item, without colours
    assert!(h.events.lock().unwrap().iter().any(|e| matches!(e,
        JobEvent::Progress { id: of, progress } if *of == id
            && progress.current.as_deref() == Some("Dev tools"))));
}

#[test]
fn preview_with_a_stale_list() {
    let h = Harness::new();
    let f = fake(&h);
    // a list of an older run: Mole does not write a new one this time
    fs::write(
        &f.env.list_file,
        "# Mole Cleanup Preview - old\n\n=== Old ===\n/old  # 9GB\n",
    )
    .unwrap();
    let old = std::time::SystemTime::now() - Duration::from_secs(3600);
    fs::File::options()
        .write(true)
        .open(&f.env.list_file)
        .unwrap()
        .set_modified(old)
        .unwrap();
    mode(&f, "stale");
    let info = preview(&h);
    assert_eq!(info.state, JobState::Done);
    let report = f.hub.last().unwrap();
    assert!(!report.recognised);
    assert!(report.rows.is_empty());
    assert!(report.raw.iter().any(|l| l.contains("npm cache")));
    // still enough for the gate of the cleanup: Mole said it skips the system
    assert_eq!(report.system, System::Skipped);
}

#[test]
fn preview_failure_shows_the_text() {
    let h = Harness::new();
    let f = fake(&h);
    mode(&f, "previewfail");
    let id = h.mgr.start(JobSpec::MolePreview {}).unwrap();
    let info = h.finish(&id);
    assert_eq!(info.state, JobState::Failed);
    assert_eq!(code(&info), Some(FsErrorCode::MoleFailed));
    let events = reports(&h, &id);
    let (partial, report, lines) = events.last().unwrap();
    assert!(!partial && report.is_none());
    assert!(lines.iter().any(|l| l == "boom: cannot scan"), "{lines:?}");
    assert_eq!(f.hub.last(), None, "a failed preview is no preview");
}

#[test]
fn clean_needs_a_preview() {
    let h = Harness::new();
    let f = fake(&h);
    assert_eq!(
        start_code(&h, JobSpec::MoleClean {}),
        Some(FsErrorCode::MoleNoPreview)
    );
    assert!(runs(&f, "args").is_empty());
}

#[test]
fn clean_refused_after_admin_preview() {
    let h = Harness::new();
    let f = fake(&h);
    mode(&f, "admin");
    assert_eq!(preview(&h).state, JobState::Done);
    assert_eq!(f.hub.last().unwrap().system, System::Included);
    assert_eq!(
        start_code(&h, JobSpec::MoleClean {}),
        Some(FsErrorCode::MoleAdminSession)
    );
    assert_eq!(runs(&f, "args").len(), 1, "only the preview ran");
}

#[test]
fn clean_runs_and_streams() {
    let h = Harness::new();
    let f = fake(&h);
    assert_eq!(preview(&h).state, JobState::Done);
    let id = h.mgr.start(JobSpec::MoleClean {}).unwrap();
    let info = h.finish(&id);
    assert_eq!(info.state, JobState::Done, "{:?}", info.summary);
    assert_eq!(
        runs(&f, "args"),
        [vec!["clean", "--dry-run"], vec!["clean"]]
    );
    assert_eq!(logged(&f, "tty"), "notty\nnotty\n");
    let events = reports(&h, &id);
    let (partial, report, lines) = events.last().unwrap();
    assert!(!partial && report.is_none());
    assert_eq!(
        lines,
        &[
            "Running in non-interactive mode",
            "  System-level cleanup skipped, requires sudo",
            "➤ Dev tools",
            "  ✓ npm cache · cleaned",
            "Space freed: 1KB"
        ]
    );
    assert!(
        events
            .iter()
            .any(|(partial, _, lines)| *partial && !lines.is_empty())
    );
    // the preview no longer describes the disk: a second cleanup needs a new one
    assert_eq!(f.hub.last(), None);
    assert_eq!(
        start_code(&h, JobSpec::MoleClean {}),
        Some(FsErrorCode::MoleNoPreview)
    );
}

#[test]
fn clean_stops_at_a_sudo_session() {
    let h = Harness::new();
    let f = fake(&h);
    assert_eq!(preview(&h).state, JobState::Done);
    mode(&f, "sudo");
    let id = h.mgr.start(JobSpec::MoleClean {}).unwrap();
    let info = h.finish(&id);
    assert_eq!(info.state, JobState::Failed);
    assert_eq!(code(&info), Some(FsErrorCode::MoleAdminSession));
    thread::sleep(Duration::from_millis(1300));
    assert!(!f.log.join("marker").exists(), "Mole ran on after the line");
    assert_eq!(f.hub.last(), None);
}

#[test]
fn cancel_ends_the_whole_group() {
    let h = Harness::new();
    let f = fake(&h);
    assert_eq!(preview(&h).state, JobState::Done);
    mode(&f, "hang");
    let id = h.mgr.start(JobSpec::MoleClean {}).unwrap();
    wait_for("the fake's child", || f.log.join("child").exists());
    wait_for("the pid", || !logged(&f, "child").trim().is_empty());
    let pid: i32 = logged(&f, "child").trim().parse().unwrap();
    assert!(alive(pid));
    h.mgr.cancel(&id);
    let info = h.finish(&id);
    assert_eq!(info.state, JobState::Cancelled);
    wait_for("the grandchild to be gone", || !alive(pid));
    assert_eq!(f.hub.running(), None);
}

#[test]
fn silence_is_a_timeout() {
    let h = Harness::new();
    let f = fake(&h);
    set_env(
        &f.hub,
        MoleEnv {
            silence_limit: Duration::from_millis(300),
            ..f.env.clone()
        },
    );
    mode(&f, "silent");
    let info = preview(&h);
    assert_eq!(info.state, JobState::Failed);
    assert_eq!(code(&info), Some(FsErrorCode::TimedOut));
    assert_eq!(f.hub.running(), None);
}

#[test]
fn only_one_at_a_time() {
    let h = Harness::new();
    let f = fake(&h);
    assert_eq!(preview(&h).state, JobState::Done);
    mode(&f, "hang");
    let id = h.mgr.start(JobSpec::MoleClean {}).unwrap();
    wait_for("the cleanup to run", || {
        f.hub.running() == Some(MoleOp::Clean)
    });
    assert_eq!(
        start_code(&h, JobSpec::MolePreview {}),
        Some(FsErrorCode::MoleBusy)
    );
    assert_eq!(
        start_code(&h, JobSpec::MoleInstall {}),
        Some(FsErrorCode::MoleBusy)
    );
    h.mgr.cancel(&id);
    h.finish(&id);
}

#[test]
fn mole_gone_or_too_old() {
    let h = Harness::new();
    let f = fake(&h);
    assert_eq!(preview(&h).state, JobState::Done);
    // an older Mole took its place between preview and cleanup
    fs::write(f.log.join("version"), "1.52.9").unwrap();
    let id = h.mgr.start(JobSpec::MoleClean {}).unwrap();
    assert_eq!(code(&h.finish(&id)), Some(FsErrorCode::MoleTooOld));
    // … or it was uninstalled
    set_env(
        &f.hub,
        MoleEnv {
            mole: None,
            ..f.env.clone()
        },
    );
    let info = preview(&h);
    assert_eq!(info.state, JobState::Failed);
    assert_eq!(code(&info), Some(FsErrorCode::MoleMissing));
    assert_eq!(
        runs(&f, "args").len(),
        1,
        "nothing ran but the first preview"
    );
}

#[test]
fn install_runs_brew() {
    let h = Harness::new();
    let f = fake(&h);
    let id = h.mgr.start(JobSpec::MoleInstall {}).unwrap();
    let info = h.finish(&id);
    assert_eq!(info.state, JobState::Done, "{:?}", info.summary);
    assert_eq!(runs(&f, "brew-args"), [["install", "mole"]]);
    // what the user's own environment has stays – the app adds none
    let inherited = std::env::vars()
        .filter(|(k, _)| k.starts_with("HOMEBREW_"))
        .count();
    assert_eq!(logged(&f, "brew-env"), format!("{inherited}\n"));
    let events = reports(&h, &id);
    let (partial, _, lines) = events.last().unwrap();
    assert!(!partial);
    assert_eq!(lines.len(), 2);
    assert!(lines[1].starts_with("==> Pouring mole"));

    mode(&f, "brewfail");
    let id = h.mgr.start(JobSpec::MoleInstall {}).unwrap();
    let info = h.finish(&id);
    assert_eq!(code(&info), Some(FsErrorCode::BrewFailed));
    assert!(
        reports(&h, &id)
            .last()
            .unwrap()
            .2
            .iter()
            .any(|l| l == "Error: no bottle")
    );

    set_env(
        &f.hub,
        MoleEnv {
            brew: None,
            ..f.env.clone()
        },
    );
    let id = h.mgr.start(JobSpec::MoleInstall {}).unwrap();
    assert_eq!(code(&h.finish(&id)), Some(FsErrorCode::BrewMissing));
    assert_eq!(runs(&f, "brew-args").len(), 2);
}

#[test]
fn the_specs_take_no_parameters() {
    for (json, want) in [
        (r#"{"kind":"molePreview"}"#, JobSpec::MolePreview {}),
        (
            r#"{"kind":"moleClean","args":["--x"],"program":"/bin/sh"}"#,
            JobSpec::MoleClean {},
        ),
        (
            r#"{"kind":"moleInstall","formula":"evil","env":{"HOMEBREW_X":"1"}}"#,
            JobSpec::MoleInstall {},
        ),
    ] {
        // an unknown key is ignored by serde – there is nothing it could reach
        assert_eq!(serde_json::from_str::<JobSpec>(json).unwrap(), want);
    }
    assert_eq!(JobSpec::MolePreview {}.kind(), "molePreview");
    assert_eq!(JobSpec::MoleClean {}.kind(), "moleClean");
    assert_eq!(JobSpec::MoleInstall {}.kind(), "moleInstall");
    assert_eq!(super::mole::args(MoleOp::Preview), ["clean", "--dry-run"]);
    assert_eq!(super::mole::args(MoleOp::Clean), ["clean"]);
    assert_eq!(super::mole::args(MoleOp::Install), ["install", "mole"]);
    for spec in [
        JobSpec::MolePreview {},
        JobSpec::MoleClean {},
        JobSpec::MoleInstall {},
    ] {
        assert!(spec.is_parallel());
        assert!(spec.changed_paths().is_empty());
        assert!(spec.target_dirs().is_empty());
    }
}

#[test]
fn not_supported_here() {
    let h = Harness::new();
    let f = fake(&h);
    set_env(
        &f.hub,
        MoleEnv {
            supported: false,
            ..f.env.clone()
        },
    );
    let info = preview(&h);
    assert_eq!(code(&info), Some(FsErrorCode::MoleUnsupported));
    assert!(runs(&f, "args").is_empty());
    // and without a hub at all (nothing wired)
    let bare = Harness::new();
    assert_eq!(
        start_code(&bare, JobSpec::MolePreview {}),
        Some(FsErrorCode::MoleUnsupported)
    );
}

#[test]
fn no_pause_and_no_retry_for_a_cleanup() {
    let h = Harness::new();
    let f = fake(&h);
    assert_eq!(preview(&h).state, JobState::Done);
    mode(&f, "hang");
    let id = h.mgr.start(JobSpec::MoleClean {}).unwrap();
    wait_for("the cleanup to run", || {
        f.hub.running() == Some(MoleOp::Clean)
    });
    h.mgr.pause(&id);
    assert_ne!(
        h.mgr.list().iter().find(|j| j.id == id).unwrap().state,
        JobState::Paused
    );
    h.mgr.cancel(&id);
    let info = h.finish(&id);
    assert!(!info.retry_available);
    assert!(h.mgr.retry_job(&id).is_err());
    // a failed preview may be tried again
    mode(&f, "previewfail");
    let id = h.mgr.start(JobSpec::MolePreview {}).unwrap();
    h.finish(&id);
    wait_for("retry offered", || {
        h.mgr.list().iter().any(|j| j.id == id && j.retry_available)
    });
}

/// Design 082 E9: no MCP tool can start a Mole job – not even the preview (it reveals
/// paths outside the client's roots and rewrites Mole's list file).
#[test]
fn mcp_cannot_start_a_mole_job() {
    use crate::mcp::jobs::{Collector, JobTap, READ_KINDS};
    assert!(!READ_KINDS.iter().any(|k| k.starts_with("mole")));
    let h = Harness::new();
    let f = fake(&h);
    for spec in [
        JobSpec::MolePreview {},
        JobSpec::MoleClean {},
        JobSpec::MoleInstall {},
    ] {
        let tap = JobTap::default();
        let collector = Collector::new(spec.kind(), "client", 1, 10, serde_json::Value::Null);
        let e = tap.start(&h.mgr, spec, collector, 4).unwrap_err();
        assert_eq!(e.code, "not_available");
    }
    assert!(h.mgr.list().is_empty());
    assert!(runs(&f, "args").is_empty());
    assert!(runs(&f, "brew-args").is_empty());
}

/// The installed Mole, for real: the preview only (`mo clean --dry-run` – nothing is
/// deleted; Mole rewrites its list file and notes the run in its own log). Checks that
/// the non-interactive mode and the formats are what the parser expects.
/// `cargo test real_mole_preview -- --ignored --nocapture`
#[cfg(feature = "desktop")]
#[test]
#[ignore = "runs the installed Mole (preview only)"]
fn real_mole_preview() {
    let home = PathBuf::from(std::env::var_os("HOME").expect("HOME"));
    let config = tempdir().unwrap();
    let env = crate::commands::mole::mole_env(config.path(), &home);
    assert!(env.supported, "macOS only");
    let mole = env.mole.clone().expect("Mole is installed");
    let h = Harness::new();
    let hub = MoleHub::new();
    set_env(&hub, env.clone());
    h.mgr.set_mole(hub.clone());
    let id = h.mgr.start(JobSpec::MolePreview {}).unwrap();
    let info = h
        .mgr
        .wait_finished(&id, Duration::from_secs(600))
        .expect("the preview did not finish");
    assert_eq!(info.state, JobState::Done, "{:?}", info.summary);
    let report = hub.last().expect("a report");
    println!(
        "{} · recognised {} · system {:?} · {} rows · {} notes · {} protected · trash {:?} · {:?}",
        mole.display(),
        report.recognised,
        report.system,
        report.rows.len(),
        report.notes.len(),
        report.protected.len(),
        report.trash_items,
        report.summary
    );
    assert!(
        report.recognised,
        "format not recognised:\n{}",
        report.raw.join("\n")
    );
    assert_ne!(report.system, System::Unknown);
    assert!(report.summary.is_some());
    // every row is a line of the list Mole just wrote (Trash entries are one row)
    let list = fs::read_to_string(&env.list_file).unwrap();
    for row in report.rows.iter().filter(|r| !r.trash) {
        assert!(
            list.lines()
                .any(|l| l.starts_with(&format!("{}  # ", row.path))),
            "{} is not in the list",
            row.path
        );
    }
    let listed = list
        .lines()
        .filter(|l| l.starts_with('/'))
        .filter(|l| !l.starts_with(&format!("{}/", home.join(".Trash").display())))
        .count();
    assert_eq!(report.rows.iter().filter(|r| !r.trash).count(), listed);
}

/// The dialog ticks the areas off one by one (Marc, 22.12.2026): every event names all
/// areas Mole has started so far – a new area is reported at once, none is ever dropped.
#[test]
fn the_areas_are_reported_as_a_growing_list() {
    let h = Harness::new();
    let f = fake(&h);
    let id = h.mgr.start(JobSpec::MolePreview {}).unwrap();
    assert_eq!(h.finish(&id).state, JobState::Done);
    let seen = sections(&h, &id);
    assert!(seen.contains(&vec!["Dev tools".to_string()]), "{seen:?}");
    assert_eq!(seen.last().unwrap(), &["Dev tools", "Browsers"]);
    // the list only grows
    assert!(seen.windows(2).all(|w| w[1].starts_with(&w[0])), "{seen:?}");
    // while it runs these are partial events without lines of the preview
    let events = reports(&h, &id);
    assert!(
        events
            .iter()
            .any(|(partial, _, lines)| *partial && lines.is_empty())
    );

    let id = h.mgr.start(JobSpec::MoleClean {}).unwrap();
    assert_eq!(h.finish(&id).state, JobState::Done);
    assert_eq!(sections(&h, &id).last().unwrap(), &["Dev tools"]);
    let _ = &f;
}

/// Review 082 #1: a preview that failed or was cancelled leaves no older preview behind –
/// the cleanup must never run on what an earlier scan said.
#[test]
fn a_failed_preview_ends_the_one_before() {
    let h = Harness::new();
    let f = fake(&h);
    assert_eq!(preview(&h).state, JobState::Done);
    assert!(f.hub.last().is_some());
    mode(&f, "previewfail");
    assert_eq!(preview(&h).state, JobState::Failed);
    assert_eq!(f.hub.last(), None);
    assert_eq!(
        start_code(&h, JobSpec::MoleClean {}),
        Some(FsErrorCode::MoleNoPreview)
    );
    assert_eq!(runs(&f, "args").len(), 2, "two previews, no cleanup");
}

/// Review 082 #3: the second safeguard does not hang on one wording. Mole says before its
/// first area whether the system is skipped; without that line the cleanup is ended.
#[test]
fn clean_stops_when_mole_does_not_say_the_system_is_skipped() {
    let h = Harness::new();
    let f = fake(&h);
    assert_eq!(preview(&h).state, JobState::Done);
    mode(&f, "nosysline");
    let id = h.mgr.start(JobSpec::MoleClean {}).unwrap();
    let info = h.finish(&id);
    assert_eq!(info.state, JobState::Failed);
    assert_eq!(code(&info), Some(FsErrorCode::MoleAdminSession));
    thread::sleep(Duration::from_millis(1300));
    assert!(!f.log.join("marker").exists(), "Mole ran on");
}

/// Review 082: output without a line end (the progress of a download) is output – the
/// silence watchdog must not end a run that is visibly working.
#[test]
fn progress_without_line_ends_is_not_silence() {
    let h = Harness::new();
    let f = fake(&h);
    set_env(
        &f.hub,
        MoleEnv {
            silence_limit: Duration::from_millis(500),
            ..f.env.clone()
        },
    );
    mode(&f, "dots");
    let info = preview(&h);
    assert_eq!(info.state, JobState::Done, "{:?}", info.summary);
}
