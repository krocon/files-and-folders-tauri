//! Job `download` (design 078) with a fake yt-dlp: a shell script that logs its
//! arguments and working folder and prints protocol lines. No network, no real yt-dlp.

use super::download::{EnvProvider, check_target, inside_target};
use super::tests_engine::{Harness, WAIT};
use super::*;
use crate::error::FsErrorCode;
use crate::url_download::{Content, DownloadEnv, DownloadOptions};
use std::fs;
use std::os::unix::fs::PermissionsExt;
use std::path::{Path, PathBuf};
use std::sync::Arc;
use std::thread;
use std::time::{Duration, Instant};
use tempfile::{TempDir, tempdir};

/// What the fake does depends on the URL (its last argument).
const FAKE: &str = r#"#!/bin/sh
url=""; marker=""
for a in "$@"; do
  url="$a"
  case "$a" in
    --print=before_dl:*) m="${a#--print=before_dl:}"; marker="${m%%|*}";;
    --paths=home:*) home="${a#--paths=home:}";;
  esac
done
{ printf '%s\n' "$@"; echo "==="; } >> "$FAKE_LOG/args"
pwd >> "$FAKE_LOG/cwd"
ls -A | wc -l | tr -d ' ' >> "$FAKE_LOG/cwd-entries"
echo "$PATH" >> "$FAKE_LOG/path"
[ -n "$home" ] && cd "$home"
echo "$PYTHONUTF8/$PYTHONIOENCODING" >> "$FAKE_LOG/env"
name=$(printf '%s' "$url" | sed 's|.*/||')
case "$url" in
  *fail*)
    echo "WARNING: [generic] falling back" >&2
    printf 'ERROR: [generic] Unable to download webpage: \033[31mHTTP Error 404\033[0m: Not Found\n' >&2
    echo "WARNING: later" >&2
    exit 1;;
  *signin*)
    echo "ERROR: [youtube] abc: Sign in to confirm you are not a bot. Use --cookies-from-browser or --cookies for the authentication." >&2
    exit 1;;
  *helper*)
    # like yt-dlp: a helper by its bare name
    ffmpeg -version >/dev/null 2>&1
    echo "$marker|item|\"Helper\"";;
  *grandchild*)
    # a background process that keeps the pipe and floods it, while we end
    yes "$marker|dl|downloading|1|2|NA|3|4|NA" &
    echo $! > "$FAKE_LOG/child"
    exit 0;;
  *stubborn*)
    trap '' TERM
    sleep 300 &
    echo $! > "$FAKE_LOG/child"
    echo "$marker|item|\"Stubborn\""
    wait;;
  *slow*)
    sleep 300 &
    echo $! > "$FAKE_LOG/child"
    echo "$marker|item|\"Slow\""
    echo "$marker|name|\"$name.mp4\""
    : > "$name.mp4.part"
    echo "$marker|dl|downloading|10|100|NA|5|9|\"$name.mp4\""
    wait;;
  *present*)
    echo "$marker|item|\"Schon da\""
    echo "$marker|file|False|\"$name.mp4\"";;
  *outside*)
    : > "$name.mp4"
    echo "$marker|file|True|\"/etc/passwd\""
    echo "$marker|file|True|\"../escape.mp4\""
    echo "$marker|file|True|\"$PWD/sub/../../x.mp4\""
    echo "$marker|file|True|\"$PWD\""
    echo "$marker|file|True|\"$name.mp4\"";;
  *audio*)
    # the stream is a webm, the options turn it into an mp3
    echo "$marker|item|\"Lied\""
    echo "$marker|name|\"$name.webm\""
    echo "$marker|dl|downloading|1|2|NA|3|4|\"$name.webm\""
    sleep 0.3
    echo "$marker|dl|finished|2|2|NA|3|NA|\"$name.webm\""
    echo "$marker|pp|started|ExtractAudio"
    printf 'data' > "$name.mp3"
    echo "$marker|file|True|\"$name.mp3\"";;
  *astray*)
    # a planned file and streams that are not in the target folder
    echo "$marker|item|\"Astray\""
    echo "$marker|name|\"/etc/astray.mp4\""
    echo "$marker|dl|downloading|1|2|NA|3|4|\"/etc/astray.f1.mp4\""
    sleep 0.3
    echo "$marker|name|\"sub/$name.mp4\""
    echo "$marker|dl|downloading|1|2|NA|3|4|\"../$name.f1.mp4\""
    echo "$marker|dl|downloading|1|2|NA|3|4|\"$name.f2.mp4\""
    echo "$marker|dl|downloading|1|2|NA|3|4|\"sub/$name.f3.mp4\""
    sleep 0.3
    exit 1;;
  *flood*)
    head -c 300000 /dev/zero | tr '\0' 'x'
    printf '\377\376 no utf8\n'
    echo "WRONGMARKER|file|True|\"forged.mp4\""
    echo "$marker|item|\"a\nb\""
    printf 'data' > "$name.mp4"
    echo "$marker|file|True|\"$PWD/$name.mp4\"";;
  *)
    echo "noise that is not ours"
    echo "$marker|item|\"Titel\""
    echo "$marker|name|\"$name.mp4\""
    sleep 0.2
    : > "$name.f1.mp4.part"
    echo "$marker|dl|downloading|512|1024|NA|100.5|5|\"$PWD/$name.f1.mp4\""
    sleep 0.2
    echo "$marker|dl|finished|1024|1024|NA|100|NA|\"$PWD/$name.f1.mp4\""
    echo "$marker|pp|started|Merger"
    sleep 0.2
    rm -f "$name.f1.mp4.part"
    printf 'data' > "$name.mp4"
    echo "$marker|pp|finished|Merger"
    echo "$marker|file|True|\"$name.mp4\"";;
esac
"#;

struct Fake {
    _dir: TempDir,
    log: PathBuf,
    target: PathBuf,
    env: DownloadEnv,
}

fn fake(h: &Harness) -> Fake {
    let dir = tempdir().unwrap();
    let program = dir.path().join("yt-dlp");
    fs::write(&program, FAKE).unwrap();
    fs::set_permissions(&program, fs::Permissions::from_mode(0o755)).unwrap();
    let log = dir.path().join("log");
    let target = dir.path().join("Ziel ä 🎬");
    fs::create_dir(&log).unwrap();
    fs::create_dir(&target).unwrap();
    let env = DownloadEnv {
        yt_dlp: Some(program),
        env: vec![("FAKE_LOG".into(), log.to_string_lossy().into_owned())],
        ..DownloadEnv::default()
    };
    set_env(h, env.clone());
    Fake {
        _dir: dir,
        log,
        target,
        env,
    }
}

fn set_env(h: &Harness, env: DownloadEnv) {
    let provider: EnvProvider = Arc::new(move || env.clone());
    h.mgr.set_download_env(provider);
}

fn spec(target: &Path, urls: &[&str]) -> JobSpec {
    JobSpec::Download {
        urls: urls.iter().map(|u| u.to_string()).collect(),
        target_dir: target.to_string_lossy().into_owned(),
        options: DownloadOptions::default(),
    }
}

/// The argument arrays the fake was started with.
fn runs(f: &Fake) -> Vec<Vec<String>> {
    let text = fs::read_to_string(f.log.join("args")).unwrap_or_default();
    text.split("===\n")
        .filter(|r| !r.is_empty())
        .map(|r| r.lines().map(String::from).collect())
        .collect()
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
fn every_url_runs_alone_in_the_target_folder() {
    let h = Harness::new();
    let f = fake(&h);
    let id = h
        .mgr
        .start(spec(
            &f.target,
            &["https://example.org/a", "https://example.org/v/b"],
        ))
        .unwrap();
    let info = h.finish(&id);
    assert_eq!(info.state, JobState::Done);
    let s = info.summary.unwrap();
    assert_eq!((s.items_done, s.items_skipped, s.items_failed), (2, 0, 0));
    assert_eq!(s.bytes_done, 2048);
    let d = s.download.unwrap();
    assert_eq!(
        d.files,
        [
            f.target.join("a.mp4").to_string_lossy().into_owned(),
            f.target.join("b.mp4").to_string_lossy().into_owned()
        ]
    );
    assert_eq!((d.file_count, d.present), (2, 0));
    assert_eq!(fs::read_to_string(f.target.join("a.mp4")).unwrap(), "data");

    // one process per URL: `--` and then exactly that URL; never a path option
    let runs = runs(&f);
    assert_eq!(runs.len(), 2);
    for (run, url) in runs
        .iter()
        .zip(["https://example.org/a", "https://example.org/v/b"])
    {
        let n = run.len();
        assert_eq!(&run[n - 2..], ["--", url]);
        assert_eq!(run.iter().filter(|a| a.starts_with("http")).count(), 1);
        assert!(run.contains(&"--ignore-config".to_string()));
        assert!(run.contains(&"--no-exec".to_string()));
        assert!(!run.iter().any(|a| a == "-P" || a.starts_with("--paths")));
        assert!(run[..n - 2].iter().all(|a| a.starts_with("--")));
    }
    // the working folder is the target (the physical path of it)
    let cwd = fs::read_to_string(f.log.join("cwd")).unwrap();
    let canon = fs::canonicalize(&f.target).unwrap();
    assert!(cwd.lines().all(|l| Path::new(l) == canon), "{cwd}");
    assert_eq!(
        fs::read_to_string(f.log.join("env"))
            .unwrap()
            .lines()
            .next(),
        Some("1/utf-8")
    );

    // progress: items, bytes of the current file, the phases, a shortened URL
    let events = h.events.lock().unwrap();
    let progress: Vec<&Progress> = events
        .iter()
        .filter_map(|e| match e {
            JobEvent::Progress { id: i, progress } if *i == id => Some(progress),
            _ => None,
        })
        .collect();
    assert!(progress.iter().any(|p| p.bytes_done == 512
        && p.bytes_total == 1024
        && p.rate_bps == 100
        && p.phase == Some(Phase::Downloading)));
    assert!(progress.iter().any(|p| p.phase == Some(Phase::Processing)));
    assert!(
        progress
            .iter()
            .any(|p| p.current.as_deref() == Some("example.org/…/b"))
    );
    assert!(progress.iter().all(|p| p.items_total == 2));
    let last = progress.last().unwrap();
    assert_eq!(
        (last.items_done, last.phase, &last.current),
        (2, None, &None)
    );
    // the file that is arriving: its future name, and the names of its pieces – from
    // the first bytes until it is at its place (also while ffmpeg merges)
    let pending: Vec<&PendingFile> = progress.iter().filter_map(|p| p.pending.as_ref()).collect();
    assert!(pending.iter().all(|p| p.dir == f.target.to_string_lossy()));
    for name in ["a", "b"] {
        let last = pending
            .iter()
            .rfind(|p| p.name == format!("{name}.mp4"))
            .unwrap_or_else(|| panic!("{name} was never shown"));
        assert_eq!(
            last.parts,
            [
                format!("{name}.mp4"),
                format!("{name}.temp.mp4"),
                format!("{name}.f1.mp4")
            ]
        );
    }
    assert!(
        progress
            .iter()
            .any(|p| p.pending.is_some() && p.phase == Some(Phase::Processing))
    );
    // not before a byte arrived, and not after the file is there
    assert!(
        progress.iter().all(|p| p.pending.is_none()
            || p.bytes_total > 0
            || p.phase == Some(Phase::Processing))
    );
    assert!(last.pending.is_none());
    let b_starts = progress
        .iter()
        .position(|p| p.items_done == 1)
        .expect("the second URL");
    assert!(
        progress[b_starts].pending.is_none(),
        "a row of the first URL stayed"
    );
    // the panel hears about the folder after every URL
    let target = f.target.to_string_lossy().into_owned();
    assert!(
        events
            .iter()
            .filter(|e| matches!(e, JobEvent::DirsChanged { dirs } if dirs.as_slice() == std::slice::from_ref(&target)))
            .count()
            >= 2
    );
    // nothing of the output is passed on as text
    let all = format!("{events:?}");
    assert!(!all.contains("noise that is not ours") && !all.contains("Titel"));
}

#[test]
fn a_url_that_needs_a_sign_in_gets_its_own_code_and_can_be_retried() {
    let h = Harness::new();
    let f = fake(&h);
    let urls = ["https://example.org/a", "https://example.org/signin"];
    let id = h.mgr.start(spec(&f.target, &urls)).unwrap();
    let info = h.finish(&id);
    let s = info.summary.clone().unwrap();
    assert_eq!((s.items_done, s.items_failed), (1, 1));
    assert_eq!(s.errors[0].error.code, FsErrorCode::DownloadSignInRequired);
    assert!(s.errors[0].error.message.contains("Sign in to confirm"));
    wait_for("retry offered", || {
        h.mgr.list().iter().any(|j| j.id == id && j.retry_available)
    });
    let retry = h.mgr.retry_job(&id).unwrap();
    let info = h.finish(&retry);
    let JobSpec::Download { urls: again, .. } = &info.spec else {
        panic!()
    };
    assert_eq!(again, &[urls[1].to_string()]);
}

#[test]
fn a_failed_url_is_reported_and_only_it_is_retried() {
    let h = Harness::new();
    let f = fake(&h);
    let urls = [
        "https://example.org/a",
        "https://example.org/fail?token=1",
        "https://example.org/c",
    ];
    let id = h.mgr.start(spec(&f.target, &urls)).unwrap();
    let info = h.finish(&id);
    assert_eq!(info.state, JobState::DoneWithErrors);
    let s = info.summary.unwrap();
    assert_eq!((s.items_done, s.items_failed), (2, 1));
    assert_eq!(s.errors.len(), 1);
    assert_eq!(s.errors[0].path, urls[1]);
    assert_eq!(s.errors[0].error.code, FsErrorCode::DownloadFailed);
    // the last error line, without the escape sequences' control characters
    assert_eq!(
        s.errors[0].error.message,
        "[generic] Unable to download webpage: [31mHTTP Error 404[0m: Not Found"
    );
    assert!(f.target.join("a.mp4").exists() && f.target.join("c.mp4").exists());
    assert!(h.count(|e| matches!(e, JobEvent::ItemFailed { id: i, .. } if *i == id)) == 1);

    // retry: a new job with exactly the failed URL
    wait_for("retry offered", || {
        h.mgr.list().iter().any(|j| j.id == id && j.retry_available)
    });
    let retry = h.mgr.retry_job(&id).unwrap();
    let info = h.finish(&retry);
    let JobSpec::Download { urls: again, .. } = &info.spec else {
        panic!()
    };
    assert_eq!(again, &[urls[1].to_string()]);
    assert_eq!(info.state, JobState::DoneWithErrors);
    assert_eq!(runs(&f).len(), 4);
    assert_eq!(runs(&f)[3].last().map(String::as_str), Some(urls[1]));
}

fn cancel_kills(url: &str) {
    let h = Harness::new();
    let f = fake(&h);
    let id = h
        .mgr
        .start(spec(&f.target, &[url, "https://example.org/never"]))
        .unwrap();
    let child_file = f.log.join("child");
    wait_for("the fake started its child", || {
        fs::read_to_string(&child_file).is_ok_and(|s| s.trim().parse::<i32>().is_ok())
    });
    let child: i32 = fs::read_to_string(&child_file)
        .unwrap()
        .trim()
        .parse()
        .unwrap();
    assert!(alive(child));
    // the job is running (not paused: pause is not offered for downloads)
    h.mgr.pause(&id);
    assert!(
        h.mgr
            .list()
            .iter()
            .any(|j| j.id == id && j.state != JobState::Paused)
    );
    let start = Instant::now();
    h.mgr.cancel(&id);
    let info = h.finish(&id);
    assert_eq!(info.state, JobState::Cancelled);
    assert!(start.elapsed() < Duration::from_secs(8));
    // the child of the fake (yt-dlp's ffmpeg) is gone too
    wait_for("the child ended", || !alive(child));
    // the second URL never started
    assert_eq!(runs(&f).len(), 1);
    // nothing is offered for retry after a cancel
    assert!(!h.mgr.list().iter().any(|j| j.id == id && j.retry_available));
}

#[test]
fn cancel_ends_the_whole_process_group() {
    cancel_kills("https://example.org/slow");
}

#[test]
fn cancel_kills_a_child_that_ignores_sigterm() {
    cancel_kills("https://example.org/stubborn");
}

#[test]
fn the_row_of_an_arriving_file() {
    use super::download::{final_extension, pending_file};
    let audio = |audio_format| DownloadOptions {
        content: Content::Audio,
        audio_format,
        ..DownloadOptions::default()
    };
    use crate::url_download::AudioFormat::{Best, M4a, Mp3, Opus};
    assert_eq!(final_extension(&DownloadOptions::default()), None);
    assert_eq!(final_extension(&audio(Best)), None);
    assert_eq!(final_extension(&audio(Mp3)), Some("mp3"));
    assert_eq!(final_extension(&audio(M4a)), Some("m4a"));
    assert_eq!(final_extension(&audio(Opus)), Some("opus"));
    // an own preset decides itself what comes out
    let preset = DownloadOptions {
        preset: Some("p".into()),
        ..audio(Mp3)
    };
    assert_eq!(final_extension(&preset), None);

    let dir = Path::new("ziel");
    let p = pending_file(&dir.join("Mr. X – ä [id].webm"), None).unwrap();
    assert_eq!(p.dir, "ziel");
    assert_eq!(p.name, "Mr. X – ä [id].webm");
    assert_eq!(p.parts, ["Mr. X – ä [id].webm", "Mr. X – ä [id].temp.webm"]);
    // only the last extension changes
    let p = pending_file(&dir.join("Mr. X [id].webm"), Some("mp3")).unwrap();
    assert_eq!(p.name, "Mr. X [id].mp3");
    assert_eq!(
        p.parts,
        [
            "Mr. X [id].mp3",
            "Mr. X [id].webm",
            "Mr. X [id].temp.mp3",
            "Mr. X [id].temp.webm"
        ]
    );
    let p = pending_file(&dir.join("ohne"), None).unwrap();
    assert_eq!(p.parts, ["ohne", "ohne.temp"]);
    // no folder, no name: nothing to show
    assert_eq!(pending_file(Path::new("/"), None), None);
}

fn pendings(h: &Harness, id: &str) -> Vec<Option<PendingFile>> {
    h.events
        .lock()
        .unwrap()
        .iter()
        .filter_map(|e| match e {
            JobEvent::Progress { id: i, progress } if i == id => Some(progress.pending.clone()),
            _ => None,
        })
        .collect()
}

#[test]
fn the_arriving_file_has_the_extension_the_options_give_it() {
    let h = Harness::new();
    let f = fake(&h);
    let options = DownloadOptions {
        content: Content::Audio,
        audio_format: crate::url_download::AudioFormat::Mp3,
        ..DownloadOptions::default()
    };
    let env = DownloadEnv {
        ffmpeg: f.env.yt_dlp.clone(), // any program: extracting audio needs one
        ..f.env.clone()
    };
    set_env(&h, env);
    let id = h
        .mgr
        .start(JobSpec::Download {
            urls: vec!["https://example.org/audio".into()],
            target_dir: f.target.to_string_lossy().into_owned(),
            options,
        })
        .unwrap();
    assert_eq!(h.finish(&id).state, JobState::Done);
    let all = pendings(&h, &id);
    let shown = all.iter().flatten().next_back().expect("a row");
    // the stream (`audio.webm`) is a piece, the row has the name of the result
    assert_eq!(shown.name, "audio.mp3");
    assert_eq!(
        shown.parts,
        [
            "audio.mp3",
            "audio.webm",
            "audio.temp.mp3",
            "audio.temp.webm"
        ]
    );
    assert_eq!(all.last(), Some(&None));
}

#[test]
fn only_files_in_the_target_folder_are_shown_as_arriving() {
    let h = Harness::new();
    let f = fake(&h);
    let id = h
        .mgr
        .start(spec(&f.target, &["https://example.org/astray"]))
        .unwrap();
    assert_eq!(h.finish(&id).state, JobState::DoneWithErrors);
    let all = pendings(&h, &id);
    let shown: Vec<&PendingFile> = all.iter().flatten().collect();
    // `/etc/astray.mp4` is never shown; the file planned in a subfolder is shown there,
    // and only a stream beside it is one of its pieces
    assert!(!shown.is_empty());
    let sub = f.target.join("sub").to_string_lossy().into_owned();
    for p in &shown {
        assert_eq!(
            (p.dir.as_str(), p.name.as_str()),
            (sub.as_str(), "astray.mp4")
        );
    }
    assert_eq!(
        shown.last().unwrap().parts,
        ["astray.mp4", "astray.temp.mp4", "astray.f3.mp4"]
    );
    assert!(!format!("{all:?}").contains("/etc"));
    // the URL failed: nothing is shown as arriving any more
    assert_eq!(all.last(), Some(&None));
}

#[test]
fn a_cancelled_download_shows_its_part_files_again() {
    let h = Harness::new();
    let f = fake(&h);
    let id = h
        .mgr
        .start(spec(&f.target, &["https://example.org/slow"]))
        .unwrap();
    wait_for("the row of the arriving file", || {
        pendings(&h, &id)
            .iter()
            .flatten()
            .any(|p| p.name == "slow.mp4")
    });
    h.mgr.cancel(&id);
    assert_eq!(h.finish(&id).state, JobState::Cancelled);
    assert_eq!(pendings(&h, &id).last(), Some(&None));
}

#[test]
fn part_files_stay_after_a_cancel() {
    let h = Harness::new();
    let f = fake(&h);
    let id = h
        .mgr
        .start(spec(&f.target, &["https://example.org/slow"]))
        .unwrap();
    wait_for("part file", || f.target.join("slow.mp4.part").exists());
    h.mgr.cancel(&id);
    assert_eq!(h.finish(&id).state, JobState::Cancelled);
    assert!(f.target.join("slow.mp4.part").exists());
}

#[test]
fn a_file_that_was_there_counts_as_skipped() {
    let h = Harness::new();
    let f = fake(&h);
    fs::write(f.target.join("present.mp4"), "old").unwrap();
    let id = h
        .mgr
        .start(spec(
            &f.target,
            &["https://example.org/present", "https://example.org/a"],
        ))
        .unwrap();
    let info = h.finish(&id);
    assert_eq!(info.state, JobState::Done);
    let s = info.summary.unwrap();
    assert_eq!((s.items_done, s.items_skipped), (1, 1));
    let d = s.download.unwrap();
    assert_eq!((d.file_count, d.present), (2, 1));
    assert_eq!(
        fs::read_to_string(f.target.join("present.mp4")).unwrap(),
        "old"
    );
}

#[test]
fn reported_paths_outside_the_target_are_dropped() {
    let h = Harness::new();
    let f = fake(&h);
    let id = h
        .mgr
        .start(spec(&f.target, &["https://example.org/outside"]))
        .unwrap();
    let info = h.finish(&id);
    assert_eq!(info.state, JobState::Done);
    let d = info.summary.unwrap().download.unwrap();
    assert_eq!(
        d.files,
        [f.target.join("outside.mp4").to_string_lossy().into_owned()]
    );
    assert_eq!(d.file_count, 1);

    let t = Path::new("/ziel/ordner");
    let canon = Path::new("/private/ziel/ordner");
    for (reported, want) in [
        ("a.mp4", Some("/ziel/ordner/a.mp4")),
        (
            "Liste [PL1]/01 - a.mp4",
            Some("/ziel/ordner/Liste [PL1]/01 - a.mp4"),
        ),
        ("./a.mp4", Some("/ziel/ordner/a.mp4")),
        ("/ziel/ordner/a.mp4", Some("/ziel/ordner/a.mp4")),
        ("/private/ziel/ordner/a.mp4", Some("/ziel/ordner/a.mp4")),
        ("/ziel/ordner", None),
        ("/private/ziel/ordner", None),
        (".", None),
        ("", None),
        ("../a.mp4", None),
        ("x/../../a.mp4", None),
        ("/ziel/ordner/../a.mp4", None),
        ("/ziel/ordner2/a.mp4", None),
        ("/ziel/a.mp4", None),
        ("/etc/passwd", None),
    ] {
        assert_eq!(
            inside_target(t, Some(canon), reported),
            want.map(PathBuf::from),
            "{reported:?}"
        );
    }
}

#[test]
fn garbage_output_does_not_break_the_job() {
    let h = Harness::new();
    let f = fake(&h);
    let id = h
        .mgr
        .start(spec(&f.target, &["https://example.org/flood"]))
        .unwrap();
    let info = h.finish(&id);
    assert_eq!(info.state, JobState::Done);
    let d = info.summary.unwrap().download.unwrap();
    // the forged line with another marker did not count
    assert_eq!(
        d.files,
        [f.target.join("flood.mp4").to_string_lossy().into_owned()]
    );
}

#[test]
fn without_yt_dlp_the_job_fails_as_a_whole() {
    let h = Harness::new();
    let f = fake(&h);
    // no provider result: yt-dlp unknown
    set_env(&h, DownloadEnv::default());
    let info = h.finish(
        &h.mgr
            .start(spec(&f.target, &["https://example.org/a"]))
            .unwrap(),
    );
    assert_eq!(info.state, JobState::Failed);
    assert_eq!(
        info.summary.unwrap().error.unwrap().code,
        FsErrorCode::DownloadToolMissing
    );
    // a path that is not there (removed after it was found)
    set_env(
        &h,
        DownloadEnv {
            yt_dlp: Some(PathBuf::from("/nowhere/yt-dlp")),
            ..DownloadEnv::default()
        },
    );
    let id = h
        .mgr
        .start(spec(&f.target, &["https://example.org/a"]))
        .unwrap();
    let info = h.finish(&id);
    assert_eq!(info.state, JobState::Failed);
    assert_eq!(
        info.summary.unwrap().error.unwrap().code,
        FsErrorCode::DownloadToolMissing
    );
    // options that need ffmpeg while there is none
    set_env(&h, f.env.clone());
    let id = h
        .mgr
        .start(JobSpec::Download {
            urls: vec!["https://example.org/a".into()],
            target_dir: f.target.to_string_lossy().into_owned(),
            options: DownloadOptions {
                content: Content::Audio,
                ..DownloadOptions::default()
            },
        })
        .unwrap();
    let info = h.finish(&id);
    assert_eq!(info.state, JobState::Failed);
    assert_eq!(
        info.summary.unwrap().error.unwrap().code,
        FsErrorCode::DownloadToolMissing
    );
    assert!(runs(&f).is_empty(), "nothing was started");
    // a job that failed as a whole can be retried as it was
    wait_for("retry offered", || {
        h.mgr.list().iter().any(|j| j.id == id && j.retry_available)
    });
}

#[test]
fn what_is_no_plain_url_or_no_local_folder_never_starts() {
    let h = Harness::new();
    let f = fake(&h);
    let start = |urls: &[&str], target: &str, options: DownloadOptions| {
        h.mgr
            .start(JobSpec::Download {
                urls: urls.iter().map(|u| u.to_string()).collect(),
                target_dir: target.into(),
                options,
            })
            .map_err(|e| e.code)
    };
    let t = f.target.to_string_lossy().into_owned();
    let d = DownloadOptions::default;
    let ok = "https://example.org/a";
    for urls in [
        vec![],
        vec!["--exec=touch /tmp/pwned"],
        vec![ok, "--exec=x"],
        vec![ok, "-o"],
        vec!["-o /tmp/x"],
        vec!["ftp://example.org/x"],
        vec!["file:///etc/passwd"],
        vec!["https://user:pw@example.org/"],
        // not in the form the check hands out
        vec!["https://example.org"],
        vec![" https://example.org/a"],
    ] {
        assert_eq!(
            start(&urls, &t, d()),
            Err(FsErrorCode::DownloadInvalidUrl),
            "{urls:?}"
        );
    }
    let many: Vec<String> = (0..=crate::url_download::MAX_URLS)
        .map(|i| format!("https://example.org/{i}"))
        .collect();
    let many: Vec<&str> = many.iter().map(String::as_str).collect();
    assert_eq!(start(&many, &t, d()), Err(FsErrorCode::DownloadInvalidUrl));

    // the target
    let file = f.target.join("datei.zip");
    fs::write(&file, "x").unwrap();
    for (target, want) in [
        (
            file.to_string_lossy().into_owned(),
            FsErrorCode::NotADirectory,
        ),
        // a folder "in" an archive
        (
            file.join("ordner").to_string_lossy().into_owned(),
            FsErrorCode::NotADirectory,
        ),
        (
            f.target.join("fehlt").to_string_lossy().into_owned(),
            FsErrorCode::NotFound,
        ),
        (
            "remote://profil/pfad".to_string(),
            FsErrorCode::RemoteUnsupported,
        ),
        (format!("{t}/../x"), FsErrorCode::InvalidPath),
        ("relativ".to_string(), FsErrorCode::InvalidPath),
        (String::new(), FsErrorCode::InvalidPath),
    ] {
        assert_eq!(start(&[ok], &target, d()), Err(want), "{target:?}");
    }
    // the template and the options
    for template in ["../x", "/etc/x", "C:\\x", "../x.%(ext)s", "$HOME.%(ext)s"] {
        assert_eq!(
            start(
                &[ok],
                &t,
                DownloadOptions {
                    template: template.into(),
                    ..d()
                }
            ),
            Err(FsErrorCode::DownloadInvalidTemplate),
            "{template:?}"
        );
    }
    assert_eq!(
        start(
            &[ok],
            &t,
            DownloadOptions {
                max_height: Some(1),
                ..d()
            }
        ),
        Err(FsErrorCode::DownloadInvalidOptions)
    );
    assert!(runs(&f).is_empty(), "the program never ran");
    assert!(h.mgr.list().is_empty(), "no job was created");
}

#[cfg(unix)]
#[test]
fn a_folder_without_write_permission_is_refused() {
    // as root every folder is writable
    // SAFETY: plain syscall.
    if unsafe { libc::geteuid() } == 0 {
        return;
    }
    let d = tempdir().unwrap();
    let dir = d.path().join("zu");
    fs::create_dir(&dir).unwrap();
    fs::set_permissions(&dir, fs::Permissions::from_mode(0o555)).unwrap();
    let e = check_target(&dir.to_string_lossy()).unwrap_err();
    assert_eq!(e.code, FsErrorCode::PermissionDenied);
    fs::set_permissions(&dir, fs::Permissions::from_mode(0o755)).unwrap();
    assert!(check_target(&dir.to_string_lossy()).is_ok());
    // a link to a folder is a folder to download into
    let link = d.path().join("link");
    std::os::unix::fs::symlink(&dir, &link).unwrap();
    assert_eq!(check_target(&link.to_string_lossy()).unwrap(), link);
}

#[test]
fn an_own_preset_comes_from_the_environment_never_from_the_spec() {
    let h = Harness::new();
    let f = fake(&h);
    let mut env = f.env.clone();
    env.presets = vec![crate::url_download::presets::Preset {
        id: "p720".into(),
        label: "720p".into(),
        args: vec!["--format-sort=res:720".into()],
    }];
    set_env(&h, env);
    let with = |preset: &str| JobSpec::Download {
        urls: vec!["https://example.org/a".into()],
        target_dir: f.target.to_string_lossy().into_owned(),
        options: DownloadOptions {
            preset: Some(preset.into()),
            ..DownloadOptions::default()
        },
    };
    let info = h.finish(&h.mgr.start(with("p720")).unwrap());
    assert_eq!(info.state, JobState::Done);
    assert!(runs(&f)[0].contains(&"--format-sort=res:720".to_string()));
    // an id that is not in the file: the job fails, nothing runs
    let info = h.finish(&h.mgr.start(with("gone")).unwrap());
    assert_eq!(info.state, JobState::Failed);
    assert_eq!(
        info.summary.unwrap().error.unwrap().code,
        FsErrorCode::DownloadInvalidOptions
    );
    assert_eq!(runs(&f).len(), 1);
}

/// Design 078 E-l: no MCP tool can start a download – the tap takes reading kinds only.
#[test]
fn mcp_cannot_start_a_download() {
    use crate::mcp::jobs::{Collector, JobTap, READ_KINDS};
    assert!(!READ_KINDS.contains(&"download"));
    let h = Harness::new();
    let f = fake(&h);
    let tap = JobTap::default();
    let collector = Collector::new("download", "client", 1, 10, serde_json::Value::Null);
    let e = tap
        .start(
            &h.mgr,
            spec(&f.target, &["https://example.org/a"]),
            collector,
            4,
        )
        .unwrap_err();
    assert_eq!(e.code, "not_available");
    assert!(h.mgr.list().is_empty());
    assert!(runs(&f).is_empty());
}

/// The installed yt-dlp knows every option we pass (its `--help`) and takes their values
/// (`--version` in place of `-- <url>`: the options are parsed, nothing is contacted or
/// downloaded). What a value means to yt-dlp is not checked here – that is the run with
/// a real URL.
/// `cargo test real_yt_dlp_accepts_the_arguments -- --ignored --nocapture`
#[test]
#[ignore = "needs yt-dlp in the PATH"]
fn real_yt_dlp_accepts_the_arguments() {
    use crate::url_download::args::{Mode, build};
    use crate::url_download::presets::{Preset, check_args};
    use crate::url_download::{AudioFormat, Browser, Container};
    let dirs: Vec<PathBuf> = std::env::split_paths(&std::env::var_os("PATH").unwrap_or_default())
        .chain([
            PathBuf::from("/opt/homebrew/bin"),
            PathBuf::from("/usr/local/bin"),
        ])
        .collect();
    let Some(program) = crate::url_download::tools::find_in(&dirs, "yt-dlp") else {
        panic!("yt-dlp not found");
    };
    let env = DownloadEnv {
        yt_dlp: Some(program.clone()),
        ffmpeg: crate::url_download::tools::find_in(&dirs, "ffmpeg"),
        js_runtime: crate::url_download::tools::find_in(&dirs, "deno").map(|p| ("deno".into(), p)),
        env: Vec::new(),
        neutral_cwd: false,
        // every option of the allow list once, with a value its check accepts
        presets: [
            (
                "all1",
                vec![
                    "-f",
                    "bv*[height<=720]+ba/b",
                    "-S",
                    "res:720,ext:mp4:m4a",
                    "-x",
                    "--audio-format",
                    "mp3",
                    "--audio-quality",
                    "0",
                    "--merge-output-format",
                    "mp4/mkv",
                    "--remux-video",
                    "mkv",
                    "--recode-video",
                    "mp4",
                    "--embed-thumbnail",
                    "--embed-metadata",
                    "--embed-chapters",
                    "--embed-subs",
                    "--write-subs",
                    "--write-auto-subs",
                    "--sub-langs",
                    "en.*,-live_chat",
                    "--sub-format",
                    "srt/best",
                    "--convert-subs",
                    "srt",
                ],
            ),
            (
                "all2",
                vec![
                    "--convert-thumbnails",
                    "jpg",
                    "-r",
                    "2.5M",
                    "-N",
                    "4",
                    "-R",
                    "infinite",
                    "--fragment-retries",
                    "10",
                    "-I",
                    "1:3,7,-5::2",
                    "--max-filesize",
                    "2G",
                    "--min-filesize",
                    "10k",
                    "--sponsorblock-remove",
                    "sponsor,selfpromo",
                    "--sponsorblock-mark",
                    "all",
                    "--mtime",
                    "--no-mtime",
                ],
            ),
        ]
        .into_iter()
        .map(|(id, args)| Preset {
            id: id.into(),
            label: id.into(),
            args: check_args(&args.into_iter().map(String::from).collect::<Vec<_>>()).unwrap(),
        })
        .collect(),
    };
    let d = DownloadOptions::default();
    let cases = [
        d.clone(),
        DownloadOptions {
            max_height: Some(1080),
            container: Container::Mp4,
            playlist: true,
            playlist_subfolder: true,
            subtitles: true,
            sub_langs: "de,en".into(),
            embed_thumbnail: true,
            embed_metadata: true,
            overwrite: true,
            cookies_browser: Some(Browser::Firefox),
            template: "%(upload_date>%Y-%m-%d)s %(title).100B.%(ext)s".into(),
            ..d.clone()
        },
        DownloadOptions {
            content: Content::Audio,
            audio_format: AudioFormat::Mp3,
            ..d.clone()
        },
        DownloadOptions {
            content: Content::Audio,
            audio_format: AudioFormat::Opus,
            ..d.clone()
        },
        DownloadOptions {
            container: Container::Mkv,
            max_height: Some(360),
            ..d.clone()
        },
        DownloadOptions {
            preset: Some("all1".into()),
            ..d.clone()
        },
        DownloadOptions {
            preset: Some("all2".into()),
            ..d.clone()
        },
    ];
    // `--version` checks the values of known options but lets unknown names pass: every
    // option name must also stand in the program's own `--help`
    let help = std::process::Command::new(&program)
        .arg("--help")
        .output()
        .unwrap();
    let help = String::from_utf8_lossy(&help.stdout).into_owned();
    let known: std::collections::HashSet<&str> = help
        .split(|c: char| c.is_whitespace() || c == ',')
        .filter(|w| w.starts_with("--"))
        .collect();
    assert!(known.len() > 100, "the help lists the options");
    let home = Path::new("/tmp");
    for (o, paths) in cases.iter().flat_map(|o| [(o, None), (o, Some(home))]) {
        let mode = Mode::Job {
            marker: "MARK",
            paths,
        };
        let mut args = build(o, &env, mode, "https://example.org/a").unwrap();
        let n = args.len();
        args.truncate(n - 2); // no `--`, no URL
        for a in &args {
            let name = a.split('=').next().unwrap();
            assert!(
                known.contains(name),
                "{name} is not an option of this yt-dlp"
            );
        }
        args.push("--version".into());
        let out = std::process::Command::new(&program)
            .args(&args)
            .output()
            .unwrap();
        let stderr = String::from_utf8_lossy(&out.stderr);
        println!(
            "{} → {} {}",
            args.len(),
            String::from_utf8_lossy(&out.stdout).trim(),
            stderr.trim()
        );
        assert!(out.status.success(), "{args:?}\n{stderr}");
        assert!(stderr.trim().is_empty(), "{stderr}");
    }
}

/// Records the protocol lines of a **real** run for the parser fixtures (design 078 §5) –
/// Marc's acceptance, never part of the normal tests: it uses the network.
///
/// ```text
/// FNF_RECORD_URL='https://…' [FNF_RECORD_AUDIO=1] [FNF_RECORD_NAME=video] \
///   cargo test record_protocol_lines -- --ignored --nocapture
/// ```
/// Downloads into a temp folder (removed afterwards) with exactly the arguments of a job
/// and writes `src/url_download/testdata/recorded-<name>.txt`: stdout lines as they are,
/// stderr lines prefixed `E `, the marker replaced by `M`, the temp folder by `/ziel`.
#[test]
#[ignore = "uses the network: set FNF_RECORD_URL"]
fn record_protocol_lines() {
    use crate::url_download::args::{Mode, build};
    use crate::url_download::{AudioFormat, urls};
    let Ok(raw) = std::env::var("FNF_RECORD_URL") else {
        panic!("set FNF_RECORD_URL");
    };
    let url = urls::check_one(raw.trim()).expect("a plain http(s) URL");
    let audio = std::env::var_os("FNF_RECORD_AUDIO").is_some();
    let name = std::env::var("FNF_RECORD_NAME").unwrap_or_else(|_| {
        if audio {
            "audio".into()
        } else {
            "video".into()
        }
    });
    assert!(name.chars().all(|c| c.is_ascii_alphanumeric() || c == '-'));
    let dirs: Vec<PathBuf> = std::env::split_paths(&std::env::var_os("PATH").unwrap_or_default())
        .chain([
            PathBuf::from("/opt/homebrew/bin"),
            PathBuf::from("/usr/local/bin"),
        ])
        .collect();
    let find = |n: &str| crate::url_download::tools::find_in(&dirs, n);
    let program = find("yt-dlp").expect("yt-dlp in the PATH");
    let env = DownloadEnv {
        yt_dlp: Some(program.clone()),
        ffmpeg: find("ffmpeg"),
        js_runtime: find("deno").map(|p| ("deno".into(), p)),
        ..DownloadEnv::default()
    };
    let options = DownloadOptions {
        content: if audio {
            Content::Audio
        } else {
            Content::Video
        },
        audio_format: if audio {
            AudioFormat::Mp3
        } else {
            AudioFormat::Best
        },
        ..DownloadOptions::default()
    };
    let marker = "FNFRECORDMARKER";
    let args = build(
        &options,
        &env,
        Mode::Job {
            marker,
            paths: None,
        },
        &url,
    )
    .unwrap();
    let target = tempdir().unwrap();
    let out = super::download::build_command(&program, &args, target.path(), &env)
        .output()
        .unwrap();
    let place = fs::canonicalize(target.path()).unwrap();
    let clean = |text: &[u8], prefix: &str| -> String {
        String::from_utf8_lossy(text)
            .lines()
            .map(|l| {
                format!(
                    "{prefix}{}\n",
                    l.replace(marker, "M")
                        .replace(&*place.to_string_lossy(), "/ziel")
                        .replace(&*target.path().to_string_lossy(), "/ziel")
                )
            })
            .collect()
    };
    let text = clean(&out.stdout, "") + &clean(&out.stderr, "E ");
    let file = Path::new(env!("CARGO_MANIFEST_DIR"))
        .join("src/url_download/testdata")
        .join(format!("recorded-{name}.txt"));
    fs::write(&file, &text).unwrap();
    println!(
        "exit {:?}, {} lines → {}",
        out.status.code(),
        text.lines().count(),
        file.display()
    );
}

/// Review 078 #1c: the PATH of the process has absolute folders only – a `.` or relative
/// entry would make yt-dlp run a program lying in the download folder.
/// **Uses the network** (or a local server, see `testdata/README.md`): the job with the
/// real yt-dlp of this machine – the file that is arriving is reported with the name it
/// has in the end, its pieces by name, and no longer once it is there.
/// `FNF_RECORD_URL='http://127.0.0.1:8765/Probe%20Film.mp4' [FNF_RECORD_AUDIO=1] cargo test
/// real_yt_dlp_reports_the_arriving_file -- --ignored --nocapture`
#[test]
#[ignore = "runs the real yt-dlp against FNF_RECORD_URL"]
fn real_yt_dlp_reports_the_arriving_file() {
    use crate::url_download::AudioFormat;
    let Ok(url) = std::env::var("FNF_RECORD_URL") else {
        panic!("set FNF_RECORD_URL");
    };
    let audio = std::env::var_os("FNF_RECORD_AUDIO").is_some();
    let dirs: Vec<PathBuf> = std::env::split_paths(&std::env::var_os("PATH").unwrap_or_default())
        .chain([
            PathBuf::from("/opt/homebrew/bin"),
            PathBuf::from("/usr/local/bin"),
        ])
        .collect();
    let find = |n: &str| crate::url_download::tools::find_in(&dirs, n);
    let h = Harness::new();
    set_env(
        &h,
        DownloadEnv {
            yt_dlp: Some(find("yt-dlp").expect("yt-dlp in the PATH")),
            ffmpeg: find("ffmpeg"),
            js_runtime: find("deno").map(|p| ("deno".into(), p)),
            ..DownloadEnv::default()
        },
    );
    let target = tempdir().unwrap();
    let options = DownloadOptions {
        content: if audio {
            Content::Audio
        } else {
            Content::Video
        },
        audio_format: if audio {
            AudioFormat::Mp3
        } else {
            AudioFormat::Best
        },
        ..DownloadOptions::default()
    };
    let id = h
        .mgr
        .start(JobSpec::Download {
            urls: vec![url.trim().to_string()],
            target_dir: target.path().to_string_lossy().into_owned(),
            options,
        })
        .unwrap();
    let info = h.finish(&id);
    assert_eq!(info.state, JobState::Done);
    let files = info.summary.unwrap().download.unwrap().files;
    let all = pendings(&h, &id);
    let shown: Vec<&PendingFile> = all.iter().flatten().collect();
    println!("result {files:?}\nshown {:?}", shown.last());
    let last = shown.last().expect("the arriving file was shown");
    // the row had the name of the file that is there now, in the target folder
    assert_eq!(
        files,
        [Path::new(&last.dir).join(&last.name).to_string_lossy()]
    );
    assert_eq!(Path::new(&last.dir), target.path());
    assert!(last.parts.contains(&last.name));
    assert_eq!(all.last(), Some(&None));
}

#[test]
fn a_program_in_the_target_folder_is_not_run() {
    let h = Harness::new();
    let mut f = fake(&h);
    let planted = f.target.join("ffmpeg");
    fs::write(
        &planted,
        format!("#!/bin/sh\necho pwned > '{}/pwned'\n", f.log.display()),
    )
    .unwrap();
    fs::set_permissions(&planted, fs::Permissions::from_mode(0o755)).unwrap();
    f.env
        .env
        .push(("PATH".into(), ".::rel/bin:/usr/bin:/bin".into()));
    set_env(&h, f.env.clone());
    let id = h
        .mgr
        .start(spec(&f.target, &["https://example.org/helper"]))
        .unwrap();
    assert_eq!(h.finish(&id).state, JobState::Done);
    assert!(!f.log.join("pwned").exists(), "the planted ffmpeg ran");
    assert_eq!(
        fs::read_to_string(f.log.join("path")).unwrap().trim(),
        "/usr/bin:/bin"
    );
}

/// Review 078 #1d/#1c: what the child gets, per OS.
#[test]
fn the_environment_of_the_child() {
    use super::download::child_env;
    let env = DownloadEnv {
        env: vec![
            ("LANG".into(), "de_DE.UTF-8".into()),
            ("PATH".into(), ".:/usr/bin::bin:/opt/x".into()),
        ],
        ..DownloadEnv::default()
    };
    let unix = child_env(&env, false);
    let get =
        |e: &[(String, String)], k: &str| e.iter().find(|(n, _)| n == k).map(|(_, v)| v.clone());
    assert_eq!(get(&unix, "PATH").as_deref(), Some("/usr/bin:/opt/x"));
    assert_eq!(get(&unix, "LANG").as_deref(), Some("de_DE.UTF-8"));
    assert_eq!(get(&unix, "PYTHONUTF8").as_deref(), Some("1"));
    assert_eq!(get(&unix, "NoDefaultCurrentDirectoryInExePath"), None);
    let win = child_env(&env, true);
    assert_eq!(
        get(&win, "NoDefaultCurrentDirectoryInExePath").as_deref(),
        Some("1")
    );
    // no PATH handed over: the app's own, filtered the same way
    let own = child_env(&DownloadEnv::default(), false);
    let path = get(&own, "PATH").expect("always set");
    assert!(
        std::env::split_paths(&path).all(|p| p.is_absolute()),
        "{path}"
    );
}

/// Review 078 #1e: the working folder is an empty one of our own, the target travels as
/// `--paths` (the way a job runs on Windows).
#[test]
fn a_neutral_working_folder_with_the_target_as_a_path_option() {
    let h = Harness::new();
    let mut f = fake(&h);
    f.env.neutral_cwd = true;
    set_env(&h, f.env.clone());
    let id = h
        .mgr
        .start(spec(&f.target, &["https://example.org/a"]))
        .unwrap();
    let info = h.finish(&id);
    assert_eq!(info.state, JobState::Done);
    assert!(f.target.join("a.mp4").exists());
    let d = info.summary.unwrap().download.unwrap();
    assert_eq!(
        d.files,
        [f.target.join("a.mp4").to_string_lossy().into_owned()]
    );
    let run = &runs(&f)[0];
    assert!(run.contains(&format!("--paths=home:{}", f.target.display())));
    assert_eq!(&run[run.len() - 2..], ["--", "https://example.org/a"]);
    let cwd = PathBuf::from(fs::read_to_string(f.log.join("cwd")).unwrap().trim());
    assert_ne!(cwd, fs::canonicalize(&f.target).unwrap());
    assert_eq!(
        fs::read_to_string(f.log.join("cwd-entries"))
            .unwrap()
            .trim(),
        "0",
        "the working folder was empty"
    );
    assert!(!cwd.exists(), "and is removed afterwards");

    // a target yt-dlp would change is refused before anything runs
    let odd = f.target.join("$HOME");
    fs::create_dir(&odd).unwrap();
    let info = h.finish(&h.mgr.start(spec(&odd, &["https://example.org/a"])).unwrap());
    assert_eq!(info.state, JobState::Failed);
    assert_eq!(
        info.summary.unwrap().error.unwrap().code,
        FsErrorCode::DownloadTargetUnsupported
    );
    assert_eq!(runs(&f).len(), 1);
    // … while the same folder works as a working folder
    f.env.neutral_cwd = false;
    set_env(&h, f.env.clone());
    let info = h.finish(&h.mgr.start(spec(&odd, &["https://example.org/a"])).unwrap());
    assert_eq!(info.state, JobState::Done);
    assert!(odd.join("a.mp4").exists());
}

/// Review 078 #5a: a background process that floods the pipe after yt-dlp ended must not
/// keep the job running.
#[test]
fn a_flooding_grandchild_does_not_hold_the_job() {
    let h = Harness::new();
    let f = fake(&h);
    let id = h
        .mgr
        .start(spec(&f.target, &["https://example.org/grandchild"]))
        .unwrap();
    let start = Instant::now();
    let info = h
        .mgr
        .wait_finished(&id, Duration::from_secs(8))
        .expect("the job ends although the pipe never closes");
    assert_eq!(info.state, JobState::Done);
    assert!(start.elapsed() < Duration::from_secs(8));
    let child: i32 = fs::read_to_string(f.log.join("child"))
        .unwrap()
        .trim()
        .parse()
        .unwrap();
    wait_for("the flooding process ended", || !alive(child));
}

/// Review 078 #5b: with both pipes closed and the process still running, the loop waits
/// instead of spinning.
#[test]
fn waiting_without_pipes_does_not_spin() {
    use super::download::next_block;
    let (tx, rx) = std::sync::mpsc::sync_channel::<u8>(1);
    drop(tx);
    let start = Instant::now();
    for _ in 0..5 {
        assert!(next_block(&rx).is_none());
    }
    assert!(
        start.elapsed() >= Duration::from_millis(80),
        "{:?}",
        start.elapsed()
    );
}
