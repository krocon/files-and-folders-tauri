//! Finding, starting and caching ExifTool (design 083 §5). The fake `exiftool` is a
//! shell script that logs how it was started; the `real_*` tests use the installed one
//! (`cargo test --lib metadata:: -- --ignored`), only ever reading.

use super::cache::Cache;
use super::parse::{FileMeta, MetaState, MetaTag};
use std::fs;
use std::path::Path;
use std::sync::Arc;
use std::time::SystemTime;

fn meta(text: &str) -> Arc<FileMeta> {
    Arc::new(FileMeta {
        state: MetaState::Ok,
        tags: vec![MetaTag {
            group0: "G".into(),
            group1: "G".into(),
            name: "N".into(),
            text: text.into(),
            raw: None,
            binary: false,
            truncated: false,
        }],
    })
}

#[test]
fn the_cache_answers_only_for_the_same_size_and_time() {
    let mut cache = Cache::new(1 << 20);
    let now = SystemTime::now();
    cache.insert(Path::new("/a"), (3, Some(now)), meta("x"));
    assert_eq!(cache.get(Path::new("/a"), (3, Some(now))), Some(meta("x")));
    assert_eq!(cache.get(Path::new("/b"), (3, Some(now))), None);
    assert_eq!(cache.get(Path::new("/a"), (4, Some(now))), None);
    cache.insert(Path::new("/a"), (3, Some(now)), meta("x"));
    assert_eq!(cache.get(Path::new("/a"), (3, None)), None);
    cache.insert(Path::new("/a"), (3, Some(now)), meta("x"));
    cache.clear();
    assert_eq!(cache.get(Path::new("/a"), (3, Some(now))), None);
    assert_eq!(cache.bytes(), 0);
}

#[test]
fn the_cache_drops_the_least_recently_used_beyond_its_budget() {
    let stamp = (1, None);
    let mut probe = Cache::new(1 << 20);
    probe.insert(Path::new("/a"), stamp, meta(&"x".repeat(100)));
    let one = probe.bytes();
    assert!(one >= 100);
    // many tags with short texts: the structures weigh more than the letters
    let mut tags = meta("x").as_ref().clone();
    tags.tags = vec![tags.tags[0].clone(); 1000];
    let mut many = Cache::new(1 << 20);
    many.insert(Path::new("/a"), stamp, Arc::new(tags));
    assert!(many.bytes() >= 1000 * (std::mem::size_of::<MetaTag>() + 4));
    // and a file without any tag is not free
    let mut none = Cache::new(1 << 20);
    let bare = FileMeta {
        state: MetaState::Ok,
        tags: Vec::new(),
    };
    none.insert(Path::new("/a"), stamp, Arc::new(bare));
    assert!(none.bytes() >= 128);

    let mut cache = Cache::new(2 * one);
    cache.insert(Path::new("/a"), stamp, meta(&"x".repeat(100)));
    cache.insert(Path::new("/b"), stamp, meta(&"x".repeat(100)));
    // /a was used last, so /b is the oldest
    assert!(cache.get(Path::new("/a"), stamp).is_some());
    cache.insert(Path::new("/c"), stamp, meta(&"x".repeat(100)));
    assert!(cache.get(Path::new("/b"), stamp).is_none());
    assert!(cache.get(Path::new("/a"), stamp).is_some());
    assert!(cache.get(Path::new("/c"), stamp).is_some());
    assert!(cache.bytes() <= 2 * one);
    // replacing does not count twice
    cache.insert(Path::new("/c"), stamp, meta(&"x".repeat(100)));
    assert_eq!(cache.bytes(), 2 * one);
    // larger than the whole budget: not kept, the rest stays
    cache.insert(Path::new("/d"), stamp, meta(&"x".repeat(10 * one)));
    assert!(cache.get(Path::new("/d"), stamp).is_none());
    assert!(cache.get(Path::new("/c"), stamp).is_some());
}

/// The source files of the module without this one.
fn sources() -> Vec<(String, String)> {
    let dir = Path::new(env!("CARGO_MANIFEST_DIR")).join("src/metadata");
    let mut out: Vec<(String, String)> = fs::read_dir(dir)
        .unwrap()
        .map(|e| e.unwrap().path())
        .filter(|p| p.extension().is_some_and(|x| x == "rs") && !p.ends_with("tests.rs"))
        .map(|p| {
            (
                p.file_name().unwrap().to_string_lossy().into_owned(),
                fs::read_to_string(&p).unwrap(),
            )
        })
        .collect();
    out.sort();
    out
}

/// Design E-l: one function builds the process, and every argument is a constant of
/// `args.rs` – except the path of the argument file.
#[test]
fn one_place_builds_the_process_from_constant_arguments() {
    let all: String = sources().iter().map(|s| s.1.as_str()).collect();
    assert_eq!(all.matches("Command::new").count(), 1);
    let mut arguments: Vec<&str> = all
        .lines()
        .map(str::trim)
        .filter(|l| l.contains(".arg(") || l.contains(".args("))
        .collect();
    arguments.sort();
    assert_eq!(
        arguments,
        [
            "cmd.arg(args::ARGFILE).arg(argfile.path());",
            "cmd.arg(args::VERSION);",
            "cmd.args(args::CONFIG)",
            "cmd.args(args::READ);",
        ]
    );
}

#[cfg(unix)]
pub(crate) mod unix {
    use super::super::locate::{self, MetaTool};
    use super::super::run::{self, Limits, Running, ToolEnv};
    use super::super::{MetadataHub, ReadSlot, args};
    use super::MetaState;
    use crate::error::FsErrorCode;
    use crate::url_download::tools::ToolState;
    use std::collections::BTreeSet;
    use std::fs;
    use std::os::unix::fs::PermissionsExt;
    use std::path::{Path, PathBuf};
    use std::sync::atomic::{AtomicBool, Ordering};
    use std::sync::{Arc, Mutex};
    use std::thread;
    use std::time::{Duration, Instant};
    use tempfile::{TempDir, tempdir};

    /// `$L/mode`: how reading behaves; `$L/version`: what `-ver` prints.
    const FAKE: &str = r#"#!/bin/sh
for a; do last=$a; done
if [ "$last" = "-ver" ]; then
  printf '<%s>' "$@" >> "$L/probes"; echo >> "$L/probes"
  cat "$L/version" 2>/dev/null || echo 13.68
  exit 0
fi
printf '<%s>\n' "$@" > "$L/args"
env > "$L/env"
pwd > "$L/cwd"
ls -l "$last" > "$L/argfile_ls"
n=$(($(wc -l < "$last")))
echo "$n" >> "$L/runs"
cat "$last" >> "$L/listed"
mode=$(cat "$L/mode" 2>/dev/null)
locked=
hang() { sleep 30 & echo $! > "$L/child"; wait; }
case "$mode" in
  hang) hang;;
  hangbatch) if [ "$n" -gt 1 ] || grep -q stuck "$last"; then hang; fi;;
  bigbatch) if [ "$n" -gt 1 ] || grep -q stuck "$last"; then head -c 200000 /dev/zero; exit 0; fi;;
  slow) sleep 1;;
  noisy) head -c 1000000 /dev/zero >&2;;
  # dies in the middle of its output at a file called crash
  crash)
    if grep -q crash "$last"; then
      printf '[{"SourceFile":"'
      grep -v crash "$last" | head -n 1 | tr -d '\n'
      printf '","File:FileType":{"desc":"File Type","val":"JPEG"}},\n{"SourceF'
      exit 1
    fi;;
  # says nothing at all
  dies) if grep -q crash "$last"; then exit 255; fi;;
  nothing) exit 1;;
  # hangs only in the portion that lists a file called stuck
  stuck) if grep -q stuck "$last"; then hang; fi;;
  # cannot open a file called locked, but still names it
  locked) locked=1;;
  # leaves something behind in its working folder, so that the next start is refused
  dirty) : > ./dirt;;
esac
echo '['
sep=
while IFS= read -r f; do
  [ -e "$f" ] || continue
  case "$locked$f" in
    1*locked*)
      printf '%s{"SourceFile":"%s","ExifTool:Error":{"desc":"Error","val":"Error opening file"},"File:System:FileName":{"desc":"File Name","val":"x"}}\n' "$sep" "$f"
      sep=,
      continue;;
  esac
  printf '%s{"SourceFile":"%s","File:FileType":{"desc":"File Type","val":"JPEG"}}\n' "$sep" "$f"
  sep=,
done < "$last"
echo ']'
[ "$mode" = status1 ] && exit 1
exit 0
"#;

    /// The fake ExifTool in a folder of its own, also used by the job and command tests.
    pub(crate) struct Fake {
        dir: TempDir,
        env: ToolEnv,
    }

    fn script(path: &Path, log: &Path) {
        let body = FAKE.replacen(
            "#!/bin/sh\n",
            &format!("#!/bin/sh\nL='{}'\n", log.display()),
            1,
        );
        fs::write(path, body).unwrap();
        fs::set_permissions(path, fs::Permissions::from_mode(0o755)).unwrap();
    }

    impl Fake {
        pub(crate) fn new() -> Self {
            let dir = tempdir().unwrap();
            let bin = dir.path().join("bin");
            fs::create_dir(&bin).unwrap();
            fs::create_dir(dir.path().join("files")).unwrap();
            script(&bin.join("exiftool"), dir.path());
            let env = ToolEnv {
                program: None,
                path_dirs: vec![
                    bin,
                    PathBuf::from("relative"),
                    PathBuf::from("/usr/bin"),
                    PathBuf::from("/bin"),
                ],
                locale: vec![
                    ("LANG".into(), "de_DE.UTF-8".into()),
                    ("LC_CTYPE".into(), "UTF-8".into()),
                    ("PERL5LIB".into(), "/tmp/evil".into()),
                ],
                home: dir.path().join("cache/home"),
                args_dir: dir.path().join("cache/args"),
            };
            Self { dir, env }
        }

        fn program(&self) -> PathBuf {
            self.dir.path().join("bin/exiftool")
        }

        /// The environment as `run::read` wants it: the program resolved.
        fn resolved(&self) -> ToolEnv {
            ToolEnv {
                program: Some(self.program()),
                ..self.env.clone()
            }
        }

        pub(crate) fn set(&self, what: &str, value: &str) {
            fs::write(self.dir.path().join(what), value).unwrap();
        }

        pub(crate) fn log(&self, what: &str) -> String {
            fs::read_to_string(self.dir.path().join(what)).unwrap_or_default()
        }

        /// The number of files of every reading run.
        pub(crate) fn runs(&self) -> Vec<usize> {
            self.log("runs")
                .lines()
                .map(|l| l.trim().parse().unwrap())
                .collect()
        }

        fn probes(&self) -> usize {
            self.log("probes").lines().count()
        }

        pub(crate) fn file(&self, name: &str) -> PathBuf {
            let p = self.dir.path().join("files").join(name);
            if !p.exists() {
                fs::write(&p, "x").unwrap();
            }
            p
        }

        pub(crate) fn files(&self, n: usize) -> Vec<PathBuf> {
            (0..n).map(|i| self.file(&format!("{i}.jpg"))).collect()
        }

        /// A hub whose environment the test can change afterwards.
        pub(crate) fn hub(&self) -> (MetadataHub, Arc<Mutex<ToolEnv>>) {
            let env = Arc::new(Mutex::new(self.env.clone()));
            let shared = env.clone();
            (
                MetadataHub::new(Arc::new(move || shared.lock().unwrap().clone())),
                env,
            )
        }

        /// Until the fake wrote this log.
        fn wait_for(&self, what: &str) {
            let deadline = Instant::now() + Duration::from_secs(10);
            while self.log(what).is_empty() {
                assert!(Instant::now() < deadline, "no {what}");
                thread::sleep(Duration::from_millis(10));
            }
        }

        pub(crate) fn child_pid(&self) -> i32 {
            let deadline = Instant::now() + Duration::from_secs(10);
            loop {
                if let Ok(pid) = self.log("child").trim().parse() {
                    return pid;
                }
                assert!(Instant::now() < deadline, "the fake never hung");
                thread::sleep(Duration::from_millis(10));
            }
        }
    }

    pub(crate) fn assert_gone(pid: i32) {
        let deadline = Instant::now() + Duration::from_secs(5);
        // SAFETY: signal 0 only checks for existence.
        while unsafe { libc::kill(pid, 0) } == 0 {
            assert!(Instant::now() < deadline, "a child of ExifTool survived");
            thread::sleep(Duration::from_millis(20));
        }
    }

    fn states(metas: &[impl std::borrow::Borrow<super::FileMeta>]) -> Vec<MetaState> {
        metas.iter().map(|m| m.borrow().state).collect()
    }

    fn go() -> AtomicBool {
        AtomicBool::new(false)
    }

    fn short() -> Limits {
        Limits {
            portion_timeout: Duration::from_millis(600),
            per_file: Duration::ZERO,
            single_timeout: Duration::from_millis(600),
            portion_output: 100_000,
            single_output: 50_000,
        }
    }

    #[test]
    fn the_arguments_are_exactly_these() {
        let f = Fake::new();
        let hub = f.hub().0;
        let got = hub.get(&[f.file("a.jpg")], &go()).unwrap();
        assert_eq!(states(&got), [MetaState::Ok]);
        assert_eq!(got[0].tags[0].text, "JPEG");
        let args = f.log("args");
        let args: Vec<&str> = args.lines().collect();
        assert_eq!(
            args[..args.len() - 1],
            [
                "<-config>",
                "<>",
                "<-charset>",
                "<filename=utf8>",
                "<-json>",
                "<-l>",
                "<-G0:1>",
                "<-api>",
                "<QuickTimeUTC=1>",
                "<-api>",
                "<LargeFileSupport=1>",
                "<-api>",
                "<StructFormat=JSONQ>",
                "<-q>",
                "<-q>",
                "<-@>",
            ]
        );
        let argfile = args.last().unwrap().trim_matches(['<', '>']);
        let argfile = Path::new(argfile);
        assert_eq!(argfile.parent(), Some(f.env.args_dir.as_path()));
        assert!(f.log("argfile_ls").starts_with("-rw-------"));
        assert!(!argfile.exists(), "the argument file is removed");
        assert_eq!(f.log("probes"), "<-config><><-ver>\n");
        assert_eq!(args::VERSION, "-ver");
        assert_eq!(
            f.log("listed"),
            format!("{}\n", f.file("a.jpg").display()),
            "one path per line"
        );
    }

    #[test]
    fn the_environment_is_exactly_the_allowed_one() {
        // SAFETY: no test reads these two; they must not reach the child
        unsafe {
            std::env::set_var("PERL5LIB", "/tmp/evil-perl");
            std::env::set_var("EXIFTOOL_HOME", "/tmp/evil-home");
        }
        let f = Fake::new();
        f.hub().0.get(&[f.file("a.jpg")], &go()).unwrap();
        let env = f.log("env");
        // what /bin/sh adds by itself
        let names: BTreeSet<&str> = env
            .lines()
            .filter_map(|l| l.split_once('=').map(|(k, _)| k))
            .filter(|k| !["PWD", "SHLVL", "_", "OLDPWD"].contains(k))
            .collect();
        let mut want = BTreeSet::from(["PATH", "LANG", "LC_CTYPE", "EXIFTOOL_HOME", "HOME"]);
        if std::env::var_os("TMPDIR").is_some() {
            want.insert("TMPDIR");
        }
        assert_eq!(names, want);
        let home = f.env.home.display().to_string();
        let bin = f.dir.path().join("bin");
        for line in [
            format!("PATH={}:/usr/bin:/bin", bin.display()),
            format!("HOME={home}"),
            format!("EXIFTOOL_HOME={home}"),
            "LANG=de_DE.UTF-8".to_string(),
        ] {
            assert!(env.lines().any(|l| l == line), "{line}\n{env}");
        }
        assert_eq!(
            fs::canonicalize(f.log("cwd").trim()).unwrap(),
            fs::canonicalize(&f.env.home).unwrap()
        );
        for dir in [&f.env.home, &f.env.args_dir] {
            let mode = fs::metadata(dir).unwrap().permissions().mode();
            assert_eq!(mode & 0o777, 0o700);
        }
    }

    #[test]
    fn nothing_starts_while_the_home_folder_is_not_empty() {
        let f = Fake::new();
        fs::create_dir_all(&f.env.home).unwrap();
        fs::write(f.env.home.join(".ExifTool_config"), "x").unwrap();
        let hub = f.hub().0;
        let e = hub.get(&[f.file("a.jpg")], &go()).unwrap_err();
        assert_eq!(e.code, FsErrorCode::MetadataFailed);
        assert_eq!(hub.status().tool.state, ToolState::Failed);
        let running = Running::default();
        let e = run::read(&f.resolved(), &[f.file("a.jpg")], &go(), &running).unwrap_err();
        assert_eq!(e.code, FsErrorCode::MetadataFailed);
        assert_eq!(f.probes(), 0);
        assert!(f.runs().is_empty());
    }

    #[test]
    fn files_are_read_in_portions_of_forty() {
        let f = Fake::new();
        let files = f.files(95);
        let got = f.hub().0.get(&files, &go()).unwrap();
        assert_eq!(got.len(), 95);
        assert!(got.iter().all(|m| m.state == MetaState::Ok));
        assert_eq!(f.runs(), [40, 40, 15]);
    }

    #[test]
    fn a_portion_that_takes_too_long_is_read_file_by_file() {
        // a run counts once the program has started: a busy CI machine needs more than `short()`
        let limits = Limits {
            portion_timeout: Duration::from_secs(3),
            single_timeout: Duration::from_secs(3),
            ..short()
        };
        let f = Fake::new();
        f.set("mode", "hangbatch");
        let files = [f.file("a.jpg"), f.file("stuck.jpg"), f.file("b.jpg")];
        let got =
            run::read_with(&f.resolved(), &files, &go(), &Running::default(), &limits).unwrap();
        assert_eq!(
            states(&got),
            [MetaState::Ok, MetaState::Unreadable, MetaState::Ok]
        );
        assert_eq!(f.runs(), [3, 1, 1, 1]);
        assert_gone(f.child_pid());
    }

    /// Nothing else to tell apart: no second run for the same file.
    #[test]
    fn one_file_gets_the_single_limits_and_one_run() {
        let limits = Limits {
            portion_timeout: Duration::from_secs(20),
            portion_output: 1_000_000,
            ..short()
        };
        for mode in ["hangbatch", "bigbatch"] {
            let f = Fake::new();
            f.set("mode", mode);
            let start = Instant::now();
            let files = [f.file("stuck.jpg")];
            let got =
                run::read_with(&f.resolved(), &files, &go(), &Running::default(), &limits).unwrap();
            assert_eq!(states(&got), [MetaState::Unreadable], "{mode}");
            assert_eq!(f.runs(), [1], "{mode}");
            assert!(start.elapsed() < Duration::from_secs(10), "{mode}");
        }
    }

    #[test]
    fn a_new_read_in_a_slot_ends_the_one_before() {
        let f = Fake::new();
        f.set("mode", "stuck");
        let hub = f.hub().0;
        let (stuck, other) = (f.file("stuck.jpg"), f.file("a.jpg"));
        thread::scope(|s| {
            let first = hub.begin(ReadSlot::Quick);
            let hub = &hub;
            let old = s.spawn(move || hub.read_one(&stuck, &first));
            let pid = f.child_pid();
            let start = Instant::now();
            let second = hub.begin(ReadSlot::Quick);
            let new = hub.read_one(&other, &second).unwrap();
            assert_eq!(new.state, MetaState::Ok);
            let error = old.join().unwrap().unwrap_err();
            assert_eq!(error.code, FsErrorCode::MetadataFailed);
            assert!(start.elapsed() < Duration::from_secs(5));
            assert_gone(pid);
        });
    }

    #[test]
    fn slots_do_not_disturb_each_other() {
        let f = Fake::new();
        f.set("mode", "slow");
        let hub = f.hub().0;
        let (a, b) = (f.file("a.jpg"), f.file("b.jpg"));
        thread::scope(|s| {
            let first = hub.begin(ReadSlot::Viewer);
            let hub = &hub;
            let one = s.spawn(move || hub.read_one(&a, &first));
            f.wait_for("runs");
            let second = hub.begin(ReadSlot::Properties);
            assert_eq!(hub.read_one(&b, &second).unwrap().state, MetaState::Ok);
            assert_eq!(one.join().unwrap().unwrap().state, MetaState::Ok);
        });
    }

    #[test]
    fn the_slots_on_the_wire() {
        for (name, slot) in [
            ("viewer", ReadSlot::Viewer),
            ("quick", ReadSlot::Quick),
            ("properties", ReadSlot::Properties),
            ("rename", ReadSlot::Rename),
        ] {
            assert_eq!(
                serde_json::from_value::<ReadSlot>(name.into()).unwrap(),
                slot
            );
        }
        assert!(serde_json::from_value::<ReadSlot>("other".into()).is_err());
    }

    #[test]
    fn a_portion_with_too_much_output_is_read_file_by_file() {
        let f = Fake::new();
        f.set("mode", "bigbatch");
        let files = [f.file("a.jpg"), f.file("stuck.jpg"), f.file("b.jpg")];
        let got =
            run::read_with(&f.resolved(), &files, &go(), &Running::default(), &short()).unwrap();
        assert_eq!(
            states(&got),
            [MetaState::Ok, MetaState::Unreadable, MetaState::Ok]
        );
        assert_eq!(f.runs(), [3, 1, 1, 1]);
    }

    /// An output that breaks off says nothing about the other files of the portion.
    #[test]
    fn a_portion_whose_output_breaks_off_is_read_file_by_file() {
        for mode in ["crash", "dies"] {
            let f = Fake::new();
            f.set("mode", mode);
            let files = [f.file("a.jpg"), f.file("crash.jpg"), f.file("b.jpg")];
            let got = f.hub().0.get(&files, &go()).unwrap();
            assert_eq!(
                states(&got),
                [MetaState::Ok, MetaState::Unreadable, MetaState::Ok],
                "{mode}"
            );
            assert_eq!(f.runs(), [3, 1, 1, 1], "{mode}");
        }
    }

    /// Status 1 only says that a file failed.
    #[test]
    fn status_one_with_a_complete_answer_is_not_read_again() {
        let f = Fake::new();
        f.set("mode", "status1");
        let files = f.files(3);
        let got = f.hub().0.get(&files, &go()).unwrap();
        assert_eq!(states(&got), [MetaState::Ok; 3]);
        assert_eq!(f.runs(), [3]);
        // no file of the portion could be read: ExifTool prints nothing
        f.set("mode", "nothing");
        let files = [f.file("x.jpg"), f.file("y.jpg")];
        let got = f.hub().0.get(&files, &go()).unwrap();
        assert_eq!(states(&got), [MetaState::Unreadable; 2]);
        assert_eq!(f.runs(), [3, 2]);
    }

    /// CVE-2022-23935: ExifTool before 12.38 ran a name ending in `|` as a command.
    #[test]
    fn a_name_ending_in_a_pipe_is_never_given_to_the_program() {
        let f = Fake::new();
        let pipes = [f.file("x;touch RAN;echo|"), f.file("y| ")];
        let files = [pipes[0].clone(), f.file("a|b.jpg"), pipes[1].clone()];
        let want = [MetaState::Skipped, MetaState::Ok, MetaState::Skipped];
        let got = f.hub().0.get(&files, &go()).unwrap();
        assert_eq!(states(&got), want);
        let got = run::read(&f.resolved(), &files, &go(), &Running::default()).unwrap();
        assert_eq!(states(&got), want);
        assert_eq!(f.runs(), [1, 1]);
        let listed = f.log("listed");
        assert!(listed.lines().all(|l| l.ends_with("a|b.jpg")), "{listed}");
    }

    #[test]
    fn a_flood_on_stderr_does_not_block() {
        let f = Fake::new();
        f.set("mode", "noisy");
        let got = f.hub().0.get(&[f.file("a.jpg")], &go()).unwrap();
        assert_eq!(states(&got), [MetaState::Ok]);
    }

    #[test]
    fn cancel_ends_the_whole_group() {
        let f = Fake::new();
        f.set("mode", "hang");
        let (hub, _) = f.hub();
        let cancel = go();
        let files = f.files(50);
        thread::scope(|s| {
            let run = s.spawn(|| hub.get(&files, &cancel).unwrap());
            let pid = f.child_pid();
            let start = Instant::now();
            cancel.store(true, Ordering::SeqCst);
            let got = run.join().unwrap();
            assert!(start.elapsed() < Duration::from_secs(5));
            assert_eq!(got.len(), 50);
            assert!(got.iter().all(|m| m.state == MetaState::Skipped));
            assert_gone(pid);
        });
        assert_eq!(f.runs(), [40], "no further portion, no single runs");
    }

    #[test]
    fn shutdown_ends_a_running_child_and_starts_nothing_more() {
        let f = Fake::new();
        f.set("mode", "hang");
        let (hub, _) = f.hub();
        let files = f.files(50);
        thread::scope(|s| {
            let run = s.spawn(|| hub.get(&files, &go()).unwrap());
            let pid = f.child_pid();
            let start = Instant::now();
            hub.shutdown();
            assert_gone(pid);
            let got = run.join().unwrap();
            assert!(start.elapsed() < Duration::from_secs(5));
            assert!(got.iter().all(|m| m.state == MetaState::Skipped));
        });
        assert_eq!(f.runs(), [40]);
        hub.get(&files, &go()).unwrap();
        assert_eq!(f.runs(), [40]);
    }

    #[test]
    fn paths_that_do_not_fit_a_line_are_skipped_without_a_start() {
        let f = Fake::new();
        let bad = [
            PathBuf::from("relative.jpg"),
            f.dir.path().join("line\nbreak.jpg"),
            f.dir.path().join("return\rbreak.jpg"),
        ];
        let got = f.hub().0.get(&bad, &go()).unwrap();
        assert_eq!(states(&got), [MetaState::Skipped; 3]);
        let got = run::read(&f.resolved(), &bad, &go(), &Running::default()).unwrap();
        assert_eq!(states(&got), [MetaState::Skipped; 3]);
        assert!(f.runs().is_empty());
    }

    #[test]
    fn what_cannot_be_stated_is_unreadable_without_a_start() {
        let f = Fake::new();
        let got = f
            .hub()
            .0
            .get(
                &[f.dir.path().join("gone.jpg"), f.dir.path().join("files")],
                &go(),
            )
            .unwrap();
        assert_eq!(states(&got), [MetaState::Unreadable; 2]);
        assert!(f.runs().is_empty());
    }

    #[test]
    fn a_missing_program_is_an_error() {
        let f = Fake::new();
        fs::remove_file(f.program()).unwrap();
        let (hub, env) = f.hub();
        // /usr/bin and /bin have no exiftool
        let e = hub.get(&[f.file("a.jpg")], &go()).unwrap_err();
        assert_eq!(e.code, FsErrorCode::MetadataToolMissing);
        assert_eq!(hub.status().tool.state, ToolState::Missing);
        env.lock().unwrap().program = Some("/nowhere/exiftool".into());
        let status = hub.status();
        assert_eq!(status.tool.state, ToolState::Missing);
        assert!(status.tool.configured);
    }

    #[test]
    fn a_program_that_does_not_start_is_an_error() {
        let f = Fake::new();
        fs::write(f.program(), "#!/nowhere/interpreter\n").unwrap();
        let hub = f.hub().0;
        let e = hub.get(&[f.file("a.jpg")], &go()).unwrap_err();
        assert_eq!(e.code, FsErrorCode::MetadataFailed);
        assert_eq!(hub.status().tool.state, ToolState::Failed);
        let e = run::read(
            &f.resolved(),
            &[f.file("a.jpg")],
            &go(),
            &Running::default(),
        )
        .unwrap_err();
        assert_eq!(e.code, FsErrorCode::MetadataFailed);
    }

    #[test]
    fn old_versions_are_locked_out_or_warned_about() {
        let f = Fake::new();
        let hub = f.hub().0;
        f.set("version", "12.37");
        let status = hub.status();
        assert_eq!(status.tool.state, ToolState::TooOld);
        let e = hub.get(&[f.file("a.jpg")], &go()).unwrap_err();
        assert_eq!(e.code, FsErrorCode::MetadataToolTooOld);
        assert!(f.runs().is_empty());
        for (version, hint) in [("12.38", true), ("13.60", true), ("13.68", false)] {
            f.set("version", version);
            let status = hub.status();
            assert_eq!(status.tool.state, ToolState::Ok, "{version}");
            assert_eq!(status.tool.version.as_deref(), Some(version));
            assert_eq!(status.security_hint, hint, "{version}");
        }
        assert_eq!(locate::MIN_VERSION, [12, 38, 0]);
        assert_eq!(locate::SECURITY_VERSION, [13, 68, 0]);
        let json = serde_json::to_value(hub.status()).unwrap();
        assert_eq!(json["securityHint"], false);
        assert_eq!(json["tool"]["state"], "ok");
    }

    #[test]
    fn the_windows_keep_open_build_is_refused() {
        let f = Fake::new();
        let other = f.dir.path().join("exiftool(-k).exe");
        script(&other, f.dir.path());
        let (hub, env) = f.hub();
        env.lock().unwrap().program = Some(other);
        let MetaTool { tool, .. } = hub.status();
        assert_eq!(tool.state, ToolState::Failed);
        assert!(tool.configured);
        let e = hub.get(&[f.file("a.jpg")], &go()).unwrap_err();
        assert_eq!(e.code, FsErrorCode::MetadataFailed);
        assert_eq!(f.probes(), 0, "it is never started");
    }

    #[test]
    fn the_cache_saves_starts_until_the_file_changes() {
        let f = Fake::new();
        let hub = f.hub().0;
        let a = f.file("a.jpg");
        let files = std::slice::from_ref(&a);
        hub.get(files, &go()).unwrap();
        let got = hub.get(files, &go()).unwrap();
        assert_eq!(states(&got), [MetaState::Ok]);
        assert_eq!((f.probes(), f.runs().len()), (1, 1));
        // only the file that is new is read
        hub.get(&[a.clone(), f.file("b.jpg")], &go()).unwrap();
        assert_eq!(f.runs(), [1, 1]);
        fs::write(&a, "longer").unwrap();
        hub.get(files, &go()).unwrap();
        assert_eq!(f.runs().len(), 3);
        // same size, other time
        let file = fs::File::options().write(true).open(&a).unwrap();
        file.set_modified(std::time::UNIX_EPOCH + Duration::from_secs(1_000))
            .unwrap();
        hub.get(files, &go()).unwrap();
        assert_eq!(f.runs().len(), 4);
        hub.clear();
        hub.get(files, &go()).unwrap();
        assert_eq!((f.probes(), f.runs().len()), (2, 5));
        // gone: not the cached answer
        fs::remove_file(&a).unwrap();
        let got = hub.get(files, &go()).unwrap();
        assert_eq!(states(&got), [MetaState::Unreadable]);
    }

    /// A `chmod` changes neither size nor time: the answer must not outlive it.
    #[test]
    fn an_unreadable_answer_is_not_cached() {
        let f = Fake::new();
        let hub = f.hub().0;
        let files = [f.file("a.jpg"), f.file("locked.jpg")];
        f.set("mode", "locked");
        let got = hub.get(&files, &go()).unwrap();
        assert_eq!(states(&got), [MetaState::Ok, MetaState::Unreadable]);
        assert!(got[1].tags.is_empty());
        // readable now, nothing else about it changed
        f.set("mode", "");
        let got = hub.get(&files, &go()).unwrap();
        assert_eq!(states(&got), [MetaState::Ok, MetaState::Ok]);
        assert_eq!(f.runs(), [2, 1], "only the unreadable one is read again");
        hub.get(&files, &go()).unwrap();
        assert_eq!(f.runs().len(), 2);
    }

    /// Review focus 5: another program is checked again before it reads anything.
    #[test]
    fn a_changed_program_is_probed_again_and_empties_the_cache() {
        let f = Fake::new();
        let (hub, env) = f.hub();
        let files = [f.file("a.jpg")];
        hub.get(&files, &go()).unwrap();
        // updated in place
        let body = fs::read_to_string(f.program()).unwrap();
        fs::write(f.program(), body + "\n# updated\n").unwrap();
        hub.get(&files, &go()).unwrap();
        assert_eq!((f.probes(), f.runs().len()), (2, 2));
        // another program in the setting
        let other = f.dir.path().join("other-exiftool");
        script(&other, f.dir.path());
        env.lock().unwrap().program = Some(other);
        hub.get(&files, &go()).unwrap();
        assert_eq!((f.probes(), f.runs().len()), (3, 3));
        // now too old: nothing is answered from the cache of the old one
        f.set("version", "12.0");
        env.lock().unwrap().program = None;
        let e = hub.get(&files, &go()).unwrap_err();
        assert_eq!(e.code, FsErrorCode::MetadataToolTooOld);
    }

    // ---- the installed ExifTool ----

    fn real_env(dir: &Path) -> Option<ToolEnv> {
        let program = PathBuf::from("/opt/homebrew/bin/exiftool");
        if !program.is_file() {
            eprintln!("skipped: {} is not installed", program.display());
            return None;
        }
        Some(ToolEnv {
            program: Some(program),
            path_dirs: vec!["/usr/bin".into(), "/bin".into()],
            locale: Vec::new(),
            home: dir.join("home"),
            args_dir: dir.join("args"),
        })
    }

    fn real_hub(env: ToolEnv) -> MetadataHub {
        MetadataHub::new(Arc::new(move || env.clone()))
    }

    fn samples() -> PathBuf {
        Path::new(env!("CARGO_MANIFEST_DIR")).join("src/metadata/testdata")
    }

    #[test]
    #[ignore = "needs the installed ExifTool"]
    fn real_exiftool_reads_the_samples() {
        let dir = tempdir().unwrap();
        let Some(env) = real_env(dir.path()) else {
            return;
        };
        let hub = real_hub(env.clone());
        let status = hub.status();
        eprintln!("{status:?}");
        assert_eq!(status.tool.state, ToolState::Ok);
        let files: Vec<PathBuf> = [
            "photo.jpg",
            "song.mp3",
            "report.pdf",
            "doc.docx",
            "voice.m4a",
        ]
        .map(|n| samples().join(n))
        .into();
        let got = hub.get(&files, &go()).unwrap();
        for (file, meta) in files.iter().zip(&got) {
            eprintln!("{}: {} tags", file.display(), meta.tags.len());
            assert_eq!(meta.state, MetaState::Ok, "{}", file.display());
            assert!(meta.tags.iter().any(|t| t.name == "FileType"));
        }
        assert!(
            got[0]
                .tags
                .iter()
                .any(|t| t.name == "Model" && t.text == "X-T5")
        );
        assert_eq!(fs::read_dir(&env.home).unwrap().count(), 0);
        assert_eq!(fs::read_dir(&env.args_dir).unwrap().count(), 0);
    }

    #[test]
    #[ignore = "needs the installed ExifTool"]
    fn real_exiftool_reports_a_locked_file_as_unreadable() {
        let dir = tempdir().unwrap();
        let Some(env) = real_env(dir.path()) else {
            return;
        };
        let files = ["locked.jpg", "open.jpg"].map(|name| {
            let p = dir.path().join(name);
            fs::copy(samples().join("photo.jpg"), &p).unwrap();
            p
        });
        let mode = |mode| fs::set_permissions(&files[0], fs::Permissions::from_mode(mode)).unwrap();
        let hub = real_hub(env);
        mode(0o000);
        let locked = hub.get(&files, &go());
        mode(0o644);
        let locked = locked.unwrap();
        assert_eq!(states(&locked), [MetaState::Unreadable, MetaState::Ok]);
        assert!(locked[0].tags.is_empty());
        let open = hub.get(&files, &go()).unwrap();
        assert_eq!(states(&open), [MetaState::Ok, MetaState::Ok]);
    }

    /// JSON's own `true` would lose the case, and a number its digits.
    #[test]
    #[ignore = "needs the installed ExifTool"]
    fn real_exiftool_keeps_values_as_written() {
        let dir = tempdir().unwrap();
        let Some(env) = real_env(dir.path()) else {
            return;
        };
        let files: Vec<PathBuf> = ["True", "FALSE", "1.10", "007"]
            .iter()
            .map(|title| {
                let p = dir.path().join(format!("{title}.xmp"));
                let xmp = format!(
                    "<x:xmpmeta xmlns:x='adobe:ns:meta/'><rdf:RDF \
                     xmlns:rdf='http://www.w3.org/1999/02/22-rdf-syntax-ns#'>\
                     <rdf:Description xmlns:dc='http://purl.org/dc/elements/1.1/'>\
                     <dc:source>{title}</dc:source></rdf:Description></rdf:RDF></x:xmpmeta>"
                );
                fs::write(&p, xmp).unwrap();
                p
            })
            .collect();
        let got = real_hub(env).get(&files, &go()).unwrap();
        for (file, meta) in files.iter().zip(&got) {
            let source = meta.tags.iter().find(|t| t.name == "Source").unwrap();
            assert_eq!(
                Some(source.text.as_str()),
                file.file_stem().unwrap().to_str()
            );
        }
    }

    /// A configuration file is Perl code ExifTool would run: `-config ""` keeps it out
    /// even where it lies in the home folder.
    #[test]
    #[ignore = "needs the installed ExifTool"]
    fn real_exiftool_ignores_a_config_file() {
        let dir = tempdir().unwrap();
        let Some(mut env) = real_env(dir.path()) else {
            return;
        };
        let marker = dir.path().join("config-was-run");
        let home = dir.path().join("evil-home");
        fs::create_dir(&home).unwrap();
        let config = home.join(".ExifTool_config");
        fs::write(
            &config,
            format!("open(my $f, '>', '{}'); close($f);\n1;\n", marker.display()),
        )
        .unwrap();
        // the file does what it says (run by Perl itself, not by ExifTool)
        let perl = std::process::Command::new("/usr/bin/perl")
            .arg(&config)
            .status()
            .unwrap();
        assert!(perl.success() && marker.exists());
        fs::remove_file(&marker).unwrap();
        env.home = home;
        let program = env.program.clone().unwrap();
        let mut cmd = run::command(&program, &env);
        let out = cmd.arg(args::VERSION).output().unwrap();
        assert!(out.status.success());
        assert!(!marker.exists(), "the configuration file was run");
    }

    #[test]
    #[ignore = "needs the installed ExifTool"]
    fn real_exiftool_argfile_edge_names() {
        let dir = tempdir().unwrap();
        let Some(env) = real_env(dir.path()) else {
            return;
        };
        let folder = dir.path().join(" sp ace ü");
        fs::create_dir(&folder).unwrap();
        let long = format!("{}.jpg", "n".repeat(240));
        let files: Vec<PathBuf> = [
            "-overwrite_original.jpg",
            "#hash.jpg",
            "#[CSTR]x.jpg",
            "trail .jpg ",
            "Grüße 🎉.jpg",
            "-ver",
            " leading.jpg",
            "@.jpg",
            "a=b.jpg",
            "percent %d.jpg",
            "quote\"and\\backslash.jpg",
            "tab\there.jpg",
            long.as_str(),
        ]
        .iter()
        .map(|name| {
            let p = folder.join(name);
            fs::copy(samples().join("photo.jpg"), &p).unwrap();
            p
        })
        .collect();
        let got = real_hub(env).get(&files, &go()).unwrap();
        for (file, meta) in files.iter().zip(&got) {
            assert_eq!(meta.state, MetaState::Ok, "{:?}", file.file_name());
            let name = meta.tags.iter().find(|t| t.name == "FileName").unwrap();
            assert_eq!(Some(name.text.as_str()), file.file_name().unwrap().to_str());
        }
        assert_eq!(fs::read_dir(&folder).unwrap().count(), files.len());
    }

    #[test]
    #[ignore = "needs the installed ExifTool"]
    fn real_exiftool_never_sees_a_pipe_name() {
        let dir = tempdir().unwrap();
        let Some(env) = real_env(dir.path()) else {
            return;
        };
        let folder = dir.path().join("samples");
        fs::create_dir(&folder).unwrap();
        let files = ["x;touch RAN;echo|", "normal.jpg"].map(|name| {
            let p = folder.join(name);
            fs::copy(samples().join("photo.jpg"), &p).unwrap();
            p
        });
        let got = real_hub(env.clone()).get(&files, &go()).unwrap();
        assert_eq!(states(&got), [MetaState::Skipped, MetaState::Ok]);
        let cwd = std::env::current_dir().unwrap();
        for place in [&env.home, &env.args_dir, &folder, &cwd] {
            assert!(!place.join("RAN").exists(), "{}", place.display());
        }
    }
}

/// The button "Install with Homebrew" (design 083 E-a).
#[cfg(unix)]
#[test]
fn installing_is_offered_on_macos_with_homebrew_when_the_tool_is_missing() {
    use super::locate::can_install;
    use crate::url_download::tools::{ToolState, ToolStatus};
    use std::os::unix::fs::PermissionsExt;
    let dir = tempfile::tempdir().unwrap();
    let dirs = [dir.path().to_path_buf()];
    let status = |state| ToolStatus {
        state,
        ..ToolStatus::default()
    };
    assert!(
        !can_install(&status(ToolState::Missing), "macos", &dirs),
        "no Homebrew"
    );
    let brew = dir.path().join("brew");
    std::fs::write(&brew, "#!/bin/sh\n").unwrap();
    std::fs::set_permissions(&brew, std::fs::Permissions::from_mode(0o755)).unwrap();
    assert!(can_install(&status(ToolState::Missing), "macos", &dirs));
    assert!(!can_install(&status(ToolState::Missing), "linux", &dirs));
    assert!(!can_install(&status(ToolState::Missing), "windows", &dirs));
    for state in [ToolState::Ok, ToolState::TooOld, ToolState::Failed] {
        assert!(!can_install(&status(state), "macos", &dirs), "{state:?}");
    }
    // a configured path that names nothing: installing would not help, the setting decides
    assert!(!can_install(
        &ToolStatus {
            configured: true,
            ..status(ToolState::Missing)
        },
        "macos",
        &dirs
    ));
    let wire = serde_json::to_value(super::MetaTool::default()).unwrap();
    assert_eq!(wire["canInstall"], false);
}

/// The hint names the path that the setting holds and that is no program.
#[cfg(unix)]
#[test]
fn a_configured_path_without_a_program_is_named() {
    let env = super::ToolEnv {
        program: Some("/nowhere/exiftool".into()),
        path_dirs: Vec::new(),
        locale: Vec::new(),
        home: "/nowhere/home".into(),
        args_dir: "/nowhere/args".into(),
    };
    let tool = super::MetadataHub::new(std::sync::Arc::new(move || env.clone())).status();
    assert_eq!(tool.tool.path.as_deref(), Some("/nowhere/exiftool"));
    assert!(tool.tool.configured && !tool.can_install);
    assert_eq!(
        tool.tool.state,
        crate::url_download::tools::ToolState::Missing
    );
}
