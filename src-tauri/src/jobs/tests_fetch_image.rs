//! Tests for the job `fetchImage` (design 088) against a local HTTP server: what is
//! saved and under which name, what is refused, and that nothing stays after a failure
//! or a cancel.

use super::fetch_image::{self, Limits};
use super::tests_engine::Harness;
use super::*;
use crate::error::FsErrorCode;
use std::fs;
use std::io::{Read, Write};
use std::net::{TcpListener, TcpStream};
use std::path::{Path, PathBuf};
use std::sync::{Arc, Mutex};
use std::thread;
use std::time::{Duration, Instant};
use tempfile::tempdir;

type Handler = Arc<dyn Fn(&str, &mut TcpStream) + Send + Sync>;

/// A server on a free local port: every request goes to `handler` with its path.
/// Returns `http://127.0.0.1:<port>` and the paths asked so far.
fn serve(handler: Handler) -> (String, Arc<Mutex<Vec<String>>>) {
    let listener = TcpListener::bind("127.0.0.1:0").unwrap();
    let base = format!("http://{}", listener.local_addr().unwrap());
    let asked: Arc<Mutex<Vec<String>>> = Arc::default();
    let log = asked.clone();
    thread::spawn(move || {
        for stream in listener.incoming() {
            let Ok(mut stream) = stream else {
                continue;
            };
            let handler = handler.clone();
            let log = log.clone();
            thread::spawn(move || {
                let mut head = Vec::new();
                let mut byte = [0u8; 1];
                while !head.ends_with(b"\r\n\r\n") {
                    match stream.read(&mut byte) {
                        Ok(1) => head.push(byte[0]),
                        _ => return,
                    }
                }
                let text = String::from_utf8_lossy(&head).into_owned();
                let path = text.split_whitespace().nth(1).unwrap_or("/").to_string();
                log.lock().unwrap().push(text);
                handler(&path, &mut stream);
            });
        }
    });
    (base, asked)
}

fn answer(stream: &mut TcpStream, status: &str, headers: &str, body: &[u8]) {
    let head = format!(
        "HTTP/1.1 {status}\r\nContent-Length: {}\r\nConnection: close\r\n{headers}\r\n",
        body.len()
    );
    let _ = stream.write_all(head.as_bytes());
    let _ = stream.write_all(body);
}

/// Begins like a PNG, `len` bytes.
fn png(len: usize) -> Vec<u8> {
    let mut data = b"\x89PNG\r\n\x1a\n".to_vec();
    data.extend((0..len - 8).map(|i| (i % 251) as u8));
    data
}

fn fast() -> Limits {
    Limits {
        max_bytes: 1024 * 1024,
        connect: Duration::from_secs(5),
        stall: Duration::from_secs(5),
        total: Duration::from_secs(30),
    }
}

fn s(p: &Path) -> String {
    p.to_string_lossy().into_owned()
}

fn fetch(url: &str, target: &Path, limits: &Limits) -> (JobState, Summary) {
    fetch_image::run("t1", url, &s(target), limits, &Control::default(), &|_| {})
}

fn code(result: &(JobState, Summary)) -> FsErrorCode {
    assert_eq!(result.0, JobState::Failed);
    result.1.error.as_ref().expect("an error").code
}

fn names(dir: &Path) -> Vec<String> {
    let mut out: Vec<String> = fs::read_dir(dir)
        .unwrap()
        .map(|e| e.unwrap().file_name().to_string_lossy().into_owned())
        .collect();
    out.sort();
    out
}

/// Answers every path with the same picture.
fn picture_server(data: Vec<u8>) -> (String, Arc<Mutex<Vec<String>>>) {
    serve(Arc::new(move |_, stream| {
        answer(stream, "200 OK", "Content-Type: image/png\r\n", &data)
    }))
}

#[test]
fn a_picture_is_saved_under_the_name_of_its_address() {
    let d = tempdir().unwrap();
    let target = d.path().join("Bilder mit Leerzeichen ä 🎉");
    fs::create_dir(&target).unwrap();
    let data = png(20_000);
    let (base, asked) = picture_server(data.clone());
    let events: Arc<Mutex<Vec<JobEvent>>> = Arc::default();
    let sink = events.clone();

    let (state, summary) = fetch_image::run(
        "j7",
        &format!("{base}/2026/Gr%C3%BC%C3%9Fe.png?width=760&auto=webp"),
        &s(&target),
        &fast(),
        &Control::default(),
        &move |e| sink.lock().unwrap().push(e),
    );

    assert_eq!(state, JobState::Done);
    let saved = target.join("Grüße.png");
    assert_eq!(summary.fetched.as_deref(), Some(s(&saved).as_str()));
    assert_eq!(summary.items_done, 1);
    assert_eq!(summary.bytes_done, 20_000);
    assert_eq!(fs::read(&saved).unwrap(), data);
    // nothing else in the folder – no part file
    assert_eq!(names(&target), ["Grüße.png"]);
    // the panels hear that the folder changed
    assert!(
        events
            .lock()
            .unwrap()
            .iter()
            .any(|e| matches!(e, JobEvent::DirsChanged { dirs } if dirs.contains(&s(&target))))
    );
    // one request, without cookie and referrer
    let asked = asked.lock().unwrap();
    assert_eq!(asked.len(), 1);
    let head = asked[0].to_ascii_lowercase();
    assert!(head.starts_with("get /2026/gr%c3%bc%c3%9fe.png?width=760&auto=webp "));
    // the original format is asked for, not the one a browser would get
    let accept = head
        .lines()
        .find(|line| line.starts_with("accept:"))
        .expect("an accept header");
    assert!(accept.contains("image/jpeg") && !accept.contains("webp"));
    assert!(!head.contains("cookie:") && !head.contains("referer:"));
    #[cfg(target_os = "macos")]
    assert!(crate::platform::origin_mark::read(&saved).is_some());
}

#[test]
fn the_content_names_the_extension_not_the_address_or_the_server() {
    let d = tempdir().unwrap();
    // a PNG behind an address that says jpg, served as text
    let data = png(100);
    let (base, _) = serve(Arc::new(move |_, stream| {
        answer(stream, "200 OK", "Content-Type: text/plain\r\n", &data)
    }));
    let (state, summary) = fetch(&format!("{base}/a/photo.jpg"), d.path(), &fast());
    assert_eq!(state, JobState::Done);
    assert_eq!(
        summary.fetched.as_deref(),
        Some(s(&d.path().join("photo.png")).as_str())
    );
    // an address without a name
    let (state, _) = fetch(&format!("{base}/?id=7"), d.path(), &fast());
    assert_eq!(state, JobState::Done);
    assert_eq!(names(d.path()), ["image.png", "photo.png"]);
}

#[test]
fn an_existing_file_is_never_replaced() {
    let d = tempdir().unwrap();
    fs::write(d.path().join("bild.png"), "mine").unwrap();
    let (base, _) = picture_server(png(5000));
    for _ in 0..2 {
        assert_eq!(
            fetch(&format!("{base}/bild.png"), d.path(), &fast()).0,
            JobState::Done
        );
    }
    assert_eq!(fs::read(d.path().join("bild.png")).unwrap(), b"mine");
    assert_eq!(
        names(d.path()),
        ["bild (1).png", "bild (2).png", "bild.png"]
    );
    assert_eq!(fs::read(d.path().join("bild (2).png")).unwrap(), png(5000));
}

#[test]
fn a_page_instead_of_a_picture_is_refused_and_nothing_stays() {
    let d = tempdir().unwrap();
    let (base, _) = serve(Arc::new(|path, stream| match path {
        "/login.png" => answer(
            stream,
            "200 OK",
            "Content-Type: image/png\r\n",
            b"<!DOCTYPE html><html><body>Please sign in</body></html>",
        ),
        "/big-page.jpg" => answer(
            stream,
            "200 OK",
            "",
            format!("<html>{}</html>", "x".repeat(50_000)).as_bytes(),
        ),
        "/video.gif" => answer(stream, "200 OK", "", b"\0\0\0\x18ftypmp42\0\0\0\0mp42isom"),
        _ => answer(stream, "200 OK", "", b""),
    }));
    for path in ["/login.png", "/big-page.jpg", "/video.gif", "/empty.png"] {
        let result = fetch(&format!("{base}{path}"), d.path(), &fast());
        assert_eq!(code(&result), FsErrorCode::FetchNotImage, "{path}");
    }
    assert!(names(d.path()).is_empty());
}

#[test]
fn an_error_status_is_an_error() {
    let d = tempdir().unwrap();
    let data = png(100);
    let (base, _) = serve(Arc::new(move |path, stream| match path {
        // a picture as the body of an error stays an error
        "/gone.png" => answer(stream, "404 Not Found", "", &data),
        _ => answer(stream, "403 Forbidden", "", b"hotlinking is not allowed"),
    }));
    for path in ["/gone.png", "/protected.png"] {
        let result = fetch(&format!("{base}{path}"), d.path(), &fast());
        assert_eq!(code(&result), FsErrorCode::FetchHttp, "{path}");
    }
    assert!(names(d.path()).is_empty());
}

#[test]
fn too_large_is_refused_before_and_while_loading() {
    let d = tempdir().unwrap();
    let limits = Limits {
        max_bytes: 10_000,
        ..fast()
    };
    let (base, _) = serve(Arc::new(|path, stream| match path {
        // says so up front: nothing is loaded
        "/announced.png" => {
            let _ = stream.write_all(
                b"HTTP/1.1 200 OK\r\nContent-Length: 10001\r\nConnection: close\r\n\r\n",
            );
            let _ = stream.write_all(&png(10_001));
        }
        // no length, goes on and on
        "/endless.png" => {
            let _ = stream.write_all(b"HTTP/1.1 200 OK\r\nConnection: close\r\n\r\n");
            let block = png(4096);
            while stream.write_all(&block).is_ok() {}
        }
        // exactly the limit is fine
        _ => answer(stream, "200 OK", "", &png(10_000)),
    }));
    for path in ["/announced.png", "/endless.png"] {
        let result = fetch(&format!("{base}{path}"), d.path(), &limits);
        assert_eq!(code(&result), FsErrorCode::FetchTooLarge, "{path}");
        assert!(names(d.path()).is_empty(), "{path}");
    }
    assert_eq!(
        fetch(&format!("{base}/ok.png"), d.path(), &limits).0,
        JobState::Done
    );
    assert_eq!(names(d.path()), ["ok.png"]);
}

#[test]
fn redirects_are_followed_a_few_times() {
    let d = tempdir().unwrap();
    let data = png(300);
    let (base, asked) = serve(Arc::new(move |path, stream| {
        if path == "/final.png" {
            return answer(stream, "200 OK", "", &data);
        }
        let next = match path {
            "/moved" => "/final.png".to_string(),
            "/elsewhere" => "ftp://example.invalid/a.png".to_string(),
            other => {
                // /loop/3 → /loop/4 → …
                let n: u32 = other.trim_start_matches("/loop/").parse().unwrap_or(0);
                format!("/loop/{}", n + 1)
            }
        };
        answer(stream, "302 Found", &format!("Location: {next}\r\n"), b"");
    }));

    // the file keeps the name of the address that was dragged
    let (state, summary) = fetch(&format!("{base}/moved"), d.path(), &fast());
    assert_eq!(state, JobState::Done);
    assert_eq!(
        summary.fetched.as_deref(),
        Some(s(&d.path().join("moved.png")).as_str())
    );

    let result = fetch(&format!("{base}/loop/0"), d.path(), &fast());
    assert_eq!(code(&result), FsErrorCode::FetchFailed);
    let loops = asked
        .lock()
        .unwrap()
        .iter()
        .filter(|head| head.starts_with("GET /loop/"))
        .count();
    assert_eq!(loops, fetch_image::MAX_REDIRECTS + 1);

    // never to another scheme
    let result = fetch(&format!("{base}/elsewhere"), d.path(), &fast());
    assert_eq!(code(&result), FsErrorCode::FetchHttp);
    assert_eq!(names(d.path()), ["moved.png"]);
}

#[test]
fn a_silent_server_ends_the_job() {
    let d = tempdir().unwrap();
    let limits = Limits {
        max_bytes: 1024 * 1024,
        connect: Duration::from_millis(300),
        stall: Duration::from_millis(300),
        total: Duration::from_secs(30),
    };
    let (base, _) = serve(Arc::new(|path, stream| {
        if path == "/half.png" {
            // promises 100 000 bytes, sends 8 000 and then nothing
            let _ = stream.write_all(b"HTTP/1.1 200 OK\r\nContent-Length: 100000\r\n\r\n");
            let _ = stream.write_all(&png(8000));
        }
        // "/never": no answer at all
        thread::sleep(Duration::from_secs(20));
    }));
    for path in ["/never.png", "/half.png"] {
        let started = Instant::now();
        let result = fetch(&format!("{base}{path}"), d.path(), &limits);
        assert_eq!(code(&result), FsErrorCode::FetchFailed, "{path}");
        assert!(started.elapsed() < Duration::from_secs(5), "{path}");
        assert!(names(d.path()).is_empty(), "{path}");
    }
}

#[test]
fn nobody_listens() {
    let d = tempdir().unwrap();
    // a port that was free a moment ago
    let port = TcpListener::bind("127.0.0.1:0")
        .unwrap()
        .local_addr()
        .unwrap()
        .port();
    let result = fetch(&format!("http://127.0.0.1:{port}/a.png"), d.path(), &fast());
    assert_eq!(code(&result), FsErrorCode::FetchFailed);
    assert!(names(d.path()).is_empty());
}

#[test]
fn cancel_in_the_middle_leaves_nothing() {
    let d = tempdir().unwrap();
    let (base, _) = serve(Arc::new(|_, stream| {
        let _ = stream.write_all(b"HTTP/1.1 200 OK\r\nContent-Length: 1000000\r\n\r\n");
        let _ = stream.write_all(&png(16_000));
        thread::sleep(Duration::from_secs(20));
    }));
    let control = Arc::new(Control::default());
    let (c, target, url) = (control.clone(), s(d.path()), format!("{base}/big.png"));
    let job = thread::spawn(move || fetch_image::run("c1", &url, &target, &fast(), &c, &|_| {}));

    // the part file is there once the first bytes were judged
    let part: PathBuf = d.path().join(fetch_image::part_name("c1"));
    let deadline = Instant::now() + Duration::from_secs(10);
    while !part.exists() {
        assert!(Instant::now() < deadline, "the load did not start");
        thread::sleep(Duration::from_millis(10));
    }
    let cancelled_at = Instant::now();
    control.cancel();
    let (state, summary) = job.join().unwrap();
    assert_eq!(state, JobState::Cancelled);
    assert!(summary.fetched.is_none());
    assert!(cancelled_at.elapsed() < Duration::from_secs(3));
    assert!(names(d.path()).is_empty());
}

#[test]
fn a_leftover_part_file_of_an_earlier_run_does_not_stop_the_load() {
    let d = tempdir().unwrap();
    fs::write(d.path().join(fetch_image::part_name("t1")), "old").unwrap();
    let (base, _) = picture_server(png(9000));
    assert_eq!(
        fetch(&format!("{base}/a.png"), d.path(), &fast()).0,
        JobState::Done
    );
    assert_eq!(names(d.path()), ["a.png"]);
    assert_eq!(fs::read(d.path().join("a.png")).unwrap(), png(9000));
}

/// Review 088 #7: a failed or cancelled load removes only what it wrote itself.
#[test]
fn a_part_file_the_job_did_not_write_stays() {
    let d = tempdir().unwrap();
    let foreign = d.path().join(fetch_image::part_name("t1"));
    fs::write(&foreign, "half a picture of somebody else").unwrap();
    let (base, _) = serve(Arc::new(|path, stream| match path {
        "/gone.png" => answer(stream, "404 Not Found", "", b""),
        _ => answer(stream, "200 OK", "", b"<html>no picture</html>"),
    }));
    for path in ["/gone.png", "/page.png"] {
        assert_eq!(
            fetch(&format!("{base}{path}"), d.path(), &fast()).0,
            JobState::Failed
        );
        assert_eq!(
            fs::read(&foreign).unwrap(),
            b"half a picture of somebody else",
            "{path}"
        );
    }
    // two apps count their jobs alike: the process is part of the name
    assert!(fetch_image::part_name("j1").contains(&std::process::id().to_string()));
    assert_ne!(fetch_image::part_name("j1"), fetch_image::part_name("j2"));
}

/// Review 088 #2: a server that keeps the connection alive with a byte now and then.
#[test]
fn a_dripping_server_ends_at_the_limit_for_the_whole_load() {
    let d = tempdir().unwrap();
    let limits = Limits {
        total: Duration::from_millis(600),
        ..fast()
    };
    let (base, _) = serve(Arc::new(|_, stream| {
        let _ = stream.write_all(b"HTTP/1.1 200 OK\r\nContent-Length: 1000000\r\n\r\n");
        let _ = stream.write_all(&png(8000));
        // never silent for long, never done
        while stream.write_all(b"x").is_ok() {
            thread::sleep(Duration::from_millis(50));
        }
    }));
    let started = Instant::now();
    let result = fetch(&format!("{base}/drip.png"), d.path(), &limits);
    assert_eq!(code(&result), FsErrorCode::FetchFailed);
    assert!(started.elapsed() < Duration::from_secs(5));
    assert!(names(d.path()).is_empty());
}

#[test]
fn cancel_before_the_server_answered() {
    let d = tempdir().unwrap();
    let (base, asked) = serve(Arc::new(|_, _stream| {
        thread::sleep(Duration::from_secs(20))
    }));
    let control = Arc::new(Control::default());
    let (c, target, url) = (control.clone(), s(d.path()), format!("{base}/slow.png"));
    let job = thread::spawn(move || fetch_image::run("c2", &url, &target, &fast(), &c, &|_| {}));
    let deadline = Instant::now() + Duration::from_secs(10);
    while asked.lock().unwrap().is_empty() {
        assert!(Instant::now() < deadline, "the request did not arrive");
        thread::sleep(Duration::from_millis(10));
    }
    let cancelled_at = Instant::now();
    control.cancel();
    assert_eq!(job.join().unwrap().0, JobState::Cancelled);
    assert!(cancelled_at.elapsed() < Duration::from_secs(3));
    assert!(names(d.path()).is_empty());
}

#[test]
fn the_target_is_checked_before_anything_is_asked() {
    let d = tempdir().unwrap();
    let file = d.path().join("datei.txt");
    fs::write(&file, "x").unwrap();
    let (base, asked) = picture_server(png(100));
    let url = format!("{base}/a.png");

    let missing = fetch(&url, &d.path().join("fehlt"), &fast());
    assert_eq!(code(&missing), FsErrorCode::NotFound);
    let not_a_folder = fetch(&url, &file, &fast());
    assert_eq!(code(&not_a_folder), FsErrorCode::NotADirectory);
    let server = fetch_image::run(
        "t1",
        &url,
        "remote://profil/bilder",
        &fast(),
        &Control::default(),
        &|_| {},
    );
    assert_eq!(code(&server), FsErrorCode::RemoteUnsupported);
    let scheme = fetch("ftp://example.invalid/a.png", d.path(), &fast());
    assert_eq!(code(&scheme), FsErrorCode::DownloadInvalidUrl);

    assert!(asked.lock().unwrap().is_empty());
    assert_eq!(names(d.path()), ["datei.txt"]);
}

// --- through the manager ---------------------------------------------------------------

#[test]
fn the_job_runs_through_the_manager_beside_the_queue() {
    let d = tempdir().unwrap();
    let (base, _) = picture_server(png(3000));
    let h = Harness::new();
    let spec = JobSpec::FetchImage {
        url: format!("{base}/bild.png"),
        target_dir: s(d.path()),
    };
    assert_eq!(spec.kind(), "fetchImage");
    // what the window sends (keep in sync with `jobs.models.ts`)
    let sent = serde_json::json!({
        "kind": "fetchImage",
        "url": format!("{base}/bild.png"),
        "targetDir": s(d.path()),
    });
    assert_eq!(serde_json::from_value::<JobSpec>(sent).unwrap(), spec);
    assert!(spec.is_parallel());
    assert_eq!(spec.target_dirs(), [d.path().to_path_buf()]);

    let id = h.mgr.start(spec).unwrap();
    let info = h.finish(&id);
    assert_eq!(info.state, JobState::Done);
    assert_eq!(
        info.summary.unwrap().fetched.as_deref(),
        Some(s(&d.path().join("bild.png")).as_str())
    );
    assert_eq!(names(d.path()), ["bild.png"]);
}

#[test]
fn the_manager_refuses_what_is_no_plain_address_or_no_local_folder() {
    let d = tempdir().unwrap();
    let h = Harness::new();
    let start = |url: &str, target: &str| {
        h.mgr
            .start(JobSpec::FetchImage {
                url: url.to_string(),
                target_dir: target.to_string(),
            })
            .unwrap_err()
            .code
    };
    let here = s(d.path());
    for url in [
        "",
        "ftp://h.example/a.png",
        "file:///etc/passwd",
        "http://user:secret@h.example/a.png",
        // not the form `check` hands out (it would be rewritten on the way)
        " https://h.example/a.png",
        "HTTPS://H.EXAMPLE/a.png",
    ] {
        assert_eq!(start(url, &here), FsErrorCode::DownloadInvalidUrl, "{url}");
    }
    let ok = "https://h.example/a.png";
    assert_eq!(
        start(ok, "remote://profil/x"),
        FsErrorCode::RemoteUnsupported
    );
    assert_eq!(
        start(ok, &s(&d.path().join("fehlt"))),
        FsErrorCode::NotFound
    );
    assert!(h.mgr.list().is_empty());
}

#[test]
fn a_client_cannot_start_it_and_a_failed_load_can_be_tried_again() {
    assert!(!crate::mcp::jobs::READ_KINDS.contains(&"fetchImage"));

    let d = tempdir().unwrap();
    let (base, _) = serve(Arc::new(|_, stream| {
        answer(stream, "503 Service Unavailable", "", b"")
    }));
    let h = Harness::new();
    let id = h
        .mgr
        .start(JobSpec::FetchImage {
            url: format!("{base}/a.png"),
            target_dir: s(d.path()),
        })
        .unwrap();
    let info = h.finish(&id);
    assert_eq!(info.state, JobState::Failed);
    assert_eq!(
        info.summary.unwrap().error.unwrap().code,
        FsErrorCode::FetchHttp
    );
    assert!(info.retry_available);
}

// --- for real ----------------------------------------------------------------------------

/// The picture of the last real drag, loaded for real into a temporary folder:
/// drag a picture out of a browser (anywhere, e.g. onto the desktop and back), then
/// `cargo test real_dragged_image -- --ignored --nocapture`. Prints the name and the
/// size, never the address.
#[cfg(target_os = "macos")]
#[test]
#[ignore = "needs a picture dragged out of a browser, and the network"]
fn real_dragged_image() {
    let board = crate::platform::drag_board::read();
    println!(
        "drag: {} html snippet(s), link: {}, carries a picture: {}",
        board.html.len(),
        board.url.is_some(),
        board.image_marked
    );
    let url = crate::web_image::pick(&board.html, board.url.as_deref(), board.image_marked)
        .expect("the last drag carried no picture");
    let d = tempdir().unwrap();
    let (state, summary) = fetch(&url, d.path(), &Limits::default());
    println!(
        "{state:?}: {:?}, {} bytes, error: {:?}",
        names(d.path()),
        summary.bytes_done,
        summary.error.map(|e| e.code)
    );
    assert_eq!(state, JobState::Done);
}
