//! The terminal hub against real pseudo-terminals (Unix) and its contract.

use super::*;

#[test]
fn a_spawn_request_cannot_name_a_program() {
    let ok: TerminalSpawn =
        serde_json::from_str(r#"{"profileId":"sh","cwd":"/tmp","cols":80,"rows":24}"#).unwrap();
    assert_eq!(ok.profile_id.as_deref(), Some("sh"));
    for extra in [
        r#""command":"/bin/echo""#,
        r#""args":["-c","id"]"#,
        r#""env":{"X":"1"}"#,
    ] {
        let json = format!(r#"{{"cwd":"/tmp","cols":80,"rows":24,{extra}}}"#);
        assert!(
            serde_json::from_str::<TerminalSpawn>(&json).is_err(),
            "{extra} must be refused"
        );
    }
}

#[test]
fn a_chunk_serialises_in_camel_case_without_empty_fields() {
    let chunk = TerminalChunk {
        seq: 3,
        data: "x".into(),
        cwd: None,
        title: None,
        exited: true,
        exit_code: Some(0),
    };
    assert_eq!(
        serde_json::to_string(&chunk).unwrap(),
        r#"{"seq":3,"data":"x","exited":true,"exitCode":0}"#
    );
}

#[cfg(unix)]
mod unix {
    use super::*;
    use std::sync::mpsc::{self, Receiver};
    use std::time::{Duration, Instant};
    use tempfile::TempDir;

    fn request(cwd: &std::path::Path) -> TerminalSpawn {
        TerminalSpawn {
            profile_id: Some("sh".into()),
            cwd: Some(cwd.to_string_lossy().into_owned()),
            cols: 100,
            rows: 30,
        }
    }

    fn start(hub: &TerminalHub, cwd: &std::path::Path) -> (TerminalInfo, Receiver<TerminalChunk>) {
        let (tx, rx) = mpsc::channel();
        let info = hub
            .spawn(request(cwd), None, move |chunk| {
                let _ = tx.send(chunk);
            })
            .expect("spawn sh");
        (info, rx)
    }

    /// Reads until `done` says so (or the shell ends); returns the output and the exit chunk.
    fn read_until(
        rx: &Receiver<TerminalChunk>,
        done: impl Fn(&str) -> bool,
    ) -> (String, Option<TerminalChunk>) {
        let mut out = String::new();
        let deadline = Instant::now() + Duration::from_secs(10);
        while Instant::now() < deadline {
            match rx.recv_timeout(Duration::from_millis(200)) {
                Ok(chunk) => {
                    out.push_str(&chunk.data);
                    if chunk.exited {
                        return (out, Some(chunk));
                    }
                    if done(&out) {
                        return (out, None);
                    }
                }
                Err(mpsc::RecvTimeoutError::Timeout) => {}
                Err(_) => break,
            }
        }
        (out, None)
    }

    /// The pid after `JOB=` in a line of the output, e.g. `$ JOB=8866=` (the shell
    /// may put its prompt in front; the echoed input `JOB=$!=` has no number).
    fn job_pid(out: &str) -> Option<u32> {
        out.lines()
            .filter_map(|l| {
                let rest = &l[l.find("JOB=")? + 4..];
                rest.trim_end().strip_suffix('=')?.parse().ok()
            })
            .next_back()
    }

    fn assert_gone(what: &str, pid: u32) {
        // closing may take the hang-up and the reader grace; a slow runner needs more
        for _ in 0..400 {
            let output = std::process::Command::new("ps")
                .args(["-o", "stat=", "-p", &pid.to_string()])
                .output()
                .expect("ps");
            let stat = String::from_utf8_lossy(&output.stdout).trim().to_string();
            if stat.is_empty() {
                return;
            }
            std::thread::sleep(Duration::from_millis(25));
        }
        panic!("{what} {pid} is still there");
    }

    #[test]
    fn runs_a_shell_in_a_folder_with_blanks_umlauts_and_emoji() {
        let temp = TempDir::new().unwrap();
        let dir = std::fs::canonicalize(temp.path())
            .unwrap()
            .join("Über uns 😀");
        std::fs::create_dir(&dir).unwrap();
        let hub = TerminalHub::default();
        let (info, rx) = start(&hub, &dir);
        assert_eq!(info.profile_id, "sh");
        assert_eq!(hub.count(), 1);

        hub.resize(&info.session_id, 132, 41).unwrap();
        hub.write(
            &info.session_id,
            "echo MARK_$((6*7)); pwd; stty size; exit 3\n",
        )
        .unwrap();
        let (out, exit) = read_until(&rx, |_| false);
        assert!(out.contains("MARK_42"), "{out}");
        assert!(out.contains("Über uns 😀"), "{out}");
        assert!(out.contains("41 132"), "{out}");
        let exit = exit.expect("exit chunk");
        assert_eq!(exit.exit_code, Some(3));
        assert_eq!(hub.close(&info.session_id), Some(3));
        assert_eq!(hub.count(), 0);
        // closing again is harmless
        assert_eq!(hub.close(&info.session_id), None);
    }

    /// Review 080 #2: input nobody reads fills the queue; closing must not wait for it.
    #[test]
    fn closing_does_not_wait_for_input_nobody_reads() {
        let temp = TempDir::new().unwrap();
        let hub = std::sync::Arc::new(TerminalHub::default());
        let (info, _rx) = start(&hub, temp.path());
        hub.write(&info.session_id, "sleep 30\n").unwrap();
        std::thread::sleep(Duration::from_millis(300));
        let writer = {
            let hub = std::sync::Arc::clone(&hub);
            let id = info.session_id.clone();
            std::thread::spawn(move || {
                let chunk = "x".repeat(60_000);
                for _ in 0..40 {
                    if hub.write(&id, &chunk).is_err() {
                        break;
                    }
                }
            })
        };
        std::thread::sleep(Duration::from_millis(200));
        let began = std::time::Instant::now();
        hub.close(&info.session_id);
        assert!(
            began.elapsed() < Duration::from_secs(3),
            "{:?}",
            began.elapsed()
        );
        writer.join().unwrap();
        assert_eq!(hub.count(), 0);
    }

    #[test]
    fn interrupt_ends_the_running_command_not_the_shell() {
        let temp = TempDir::new().unwrap();
        let hub = TerminalHub::default();
        let (info, rx) = start(&hub, temp.path());
        hub.write(&info.session_id, "sleep 30; echo AFTER_$?\n")
            .unwrap();
        std::thread::sleep(Duration::from_millis(300));
        // Ctrl+C is a byte the user types (ETX), not a command of its own
        hub.write(&info.session_id, "\x03").unwrap();
        hub.write(&info.session_id, "echo STILL_$((1+1))\n")
            .unwrap();
        let (out, exit) = read_until(&rx, |o| o.contains("STILL_2"));
        assert!(out.contains("STILL_2"), "{out}");
        assert!(exit.is_none());
        hub.close(&info.session_id);
    }

    #[test]
    fn closing_leaves_no_child_and_no_background_job() {
        let temp = TempDir::new().unwrap();
        let hub = TerminalHub::default();
        let (info, rx) = start(&hub, temp.path());
        let shell_pid = hub.pty.pid(&info.session_id).expect("pid");
        hub.write(&info.session_id, "sleep 60 & echo JOB=$!=\n")
            .unwrap();
        let (out, _) = read_until(&rx, |o| job_pid(o).is_some());
        let job = job_pid(&out).unwrap_or_else(|| panic!("no job pid in {out}"));
        hub.close(&info.session_id);
        assert_gone("shell", shell_pid);
        assert_gone("background job", job);
    }

    #[test]
    fn close_all_and_drop_end_every_shell() {
        let temp = TempDir::new().unwrap();
        let mut pids = Vec::new();
        {
            let hub = TerminalHub::default();
            for _ in 0..2 {
                let (info, _rx) = start(&hub, temp.path());
                pids.push(hub.pty.pid(&info.session_id).unwrap());
            }
            hub.close_all();
            assert_eq!(hub.count(), 0);
            let (info, _rx) = start(&hub, temp.path());
            pids.push(hub.pty.pid(&info.session_id).unwrap());
        }
        for pid in pids {
            assert_gone("shell", pid);
        }
    }

    #[test]
    fn refuses_what_is_no_local_folder_and_what_is_out_of_range() {
        let temp = TempDir::new().unwrap();
        let file = temp.path().join("a.txt");
        std::fs::write(&file, "x").unwrap();
        let hub = TerminalHub::default();
        let spawn = |r: TerminalSpawn| hub.spawn(r, None, |_| {}).unwrap_err().code;

        assert_eq!(spawn(request(&file)), FsErrorCode::NotADirectory);
        assert_eq!(
            spawn(request(&temp.path().join("missing"))),
            FsErrorCode::NotFound
        );
        let mut remote = request(temp.path());
        remote.cwd = Some("remote://abc/home".into());
        assert!(hub.spawn(remote, None, |_| {}).is_err());
        let mut relative = request(temp.path());
        relative.cwd = Some("some/folder".into());
        assert!(hub.spawn(relative, None, |_| {}).is_err());
        // no folder = home; without a home that is an error, with one the shell starts there
        let mut nowhere = request(temp.path());
        nowhere.cwd = None;
        assert_eq!(spawn(nowhere.clone()), FsErrorCode::NoHomeDirectory);
        let info = hub.spawn(nowhere, Some(temp.path()), |_| {}).unwrap();
        assert_eq!(std::path::Path::new(&info.cwd), temp.path());
        hub.close(&info.session_id);
        let mut tiny = request(temp.path());
        tiny.cols = 1;
        assert_eq!(spawn(tiny), FsErrorCode::TerminalInvalidInput);
        let mut huge = request(temp.path());
        huge.rows = 501;
        assert_eq!(spawn(huge), FsErrorCode::TerminalInvalidInput);
        let mut unknown = request(temp.path());
        unknown.profile_id = Some("/bin/echo".into());
        assert_eq!(spawn(unknown), FsErrorCode::TerminalProfile);
        assert_eq!(hub.count(), 0);
    }

    #[test]
    fn the_number_of_sessions_and_the_input_size_are_limited() {
        let temp = TempDir::new().unwrap();
        let hub = TerminalHub::default();
        let mut open = Vec::new();
        for _ in 0..MAX_SESSIONS {
            open.push(start(&hub, temp.path()));
        }
        assert_eq!(
            hub.spawn(request(temp.path()), None, |_| {})
                .unwrap_err()
                .code,
            FsErrorCode::TerminalTooMany
        );
        let id = &open[0].0.session_id;
        let big = "x".repeat(MAX_INPUT_BYTES + 1);
        assert_eq!(
            hub.write(id, &big).unwrap_err().code,
            FsErrorCode::TerminalInvalidInput
        );
        hub.close(id);
        assert_eq!(
            hub.write(id, "x").unwrap_err().code,
            FsErrorCode::TerminalClosed
        );
        // one closed, one more fits
        open.push(start(&hub, temp.path()));
        hub.close_all();
    }

    #[test]
    fn the_cd_line_is_quoted_and_has_no_line_end() {
        let temp = TempDir::new().unwrap();
        let dir = std::fs::canonicalize(temp.path())
            .unwrap()
            .join("it's $HOME; rm");
        std::fs::create_dir(&dir).unwrap();
        let hub = TerminalHub::default();
        let (info, rx) = start(&hub, temp.path());
        let line = hub
            .quote_cd(&info.session_id, &dir.to_string_lossy())
            .unwrap();
        assert!(line.starts_with("cd '"), "{line}");
        assert!(!line.contains('\n') && !line.contains('\r'));
        // the shell really ends up there, and nothing else ran
        hub.write(
            &info.session_id,
            &format!("{line}\npwd; echo END_$((2+2))\n"),
        )
        .unwrap();
        let (out, _) = read_until(&rx, |o| o.contains("END_4"));
        assert!(
            out.contains("it's $HOME; rm\r\n") || out.contains("it's $HOME; rm\n"),
            "{out}"
        );

        assert!(hub.quote_cd(&info.session_id, "remote://x/y").is_err());
        assert_eq!(
            hub.quote_cd(
                &info.session_id,
                &temp.path().join("nope").to_string_lossy()
            )
            .unwrap_err()
            .code,
            FsErrorCode::NotFound
        );
        hub.close(&info.session_id);
        assert_eq!(
            hub.quote_cd(&info.session_id, &dir.to_string_lossy())
                .unwrap_err()
                .code,
            FsErrorCode::TerminalClosed
        );
    }

    #[test]
    fn title_and_folder_come_out_of_the_stream() {
        let temp = TempDir::new().unwrap();
        let hub = TerminalHub::default();
        let (tx, rx) = mpsc::channel();
        let info = hub
            .spawn(request(temp.path()), None, move |c| {
                let _ = tx.send(c);
            })
            .unwrap();
        hub.write(
            &info.session_id,
            "printf '\\033]2;my title\\007\\033]7;file://h/tmp/x%%20y\\007'; exit\n",
        )
        .unwrap();
        let (mut title, mut cwd) = (None, None);
        let deadline = Instant::now() + Duration::from_secs(10);
        while Instant::now() < deadline {
            let Ok(chunk) = rx.recv_timeout(Duration::from_millis(200)) else {
                continue;
            };
            title = chunk.title.or(title);
            cwd = chunk.cwd.or(cwd);
            if chunk.exited {
                break;
            }
        }
        assert_eq!(title.as_deref(), Some("my title"));
        assert_eq!(cwd.as_deref(), Some("/tmp/x y"));
        hub.close(&info.session_id);
    }

    #[test]
    fn quote_package_script_validates_manifest_and_quotes_for_the_shell() {
        let temp = TempDir::new().unwrap();
        let manifest = temp.path().join("package.json");
        std::fs::write(temp.path().join("pnpm-lock.yaml"), "").unwrap();
        std::fs::write(
            &manifest,
            r#"{"scripts":{"build":"ng build","weird; name":"echo ok"}}"#,
        )
        .unwrap();
        let hub = TerminalHub::default();
        let (info, _rx) = start(&hub, temp.path());

        let line = hub
            .quote_package_script(&info.session_id, &manifest.to_string_lossy(), "build")
            .unwrap();
        assert_eq!(line, "pnpm run build");
        assert!(!line.contains('\n') && !line.contains('\r'));

        let quoted = hub
            .quote_package_script(&info.session_id, &manifest.to_string_lossy(), "weird; name")
            .unwrap();
        assert_eq!(quoted, "pnpm run 'weird; name'");

        assert_eq!(
            hub.quote_package_script(&info.session_id, &manifest.to_string_lossy(), "nope")
                .unwrap_err()
                .code,
            FsErrorCode::TerminalInvalidInput
        );
        assert!(
            hub.quote_package_script(&info.session_id, "remote://x/package.json", "build")
                .is_err()
        );
        hub.close(&info.session_id);
        assert_eq!(
            hub.quote_package_script(&info.session_id, &manifest.to_string_lossy(), "build")
                .unwrap_err()
                .code,
            FsErrorCode::TerminalClosed
        );
    }
}
