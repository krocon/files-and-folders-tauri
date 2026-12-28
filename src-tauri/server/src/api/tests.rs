use crate::server::testing::*;
use axum::body::Body;
use axum::http::{HeaderValue, Request, StatusCode};
use serde_json::{Value, json};
use std::collections::BTreeMap;
use std::time::{Duration, Instant};

/// Commands only the server has.
const OWN: &[&str] = &["issue_download", "resolve_session", "change_settings"];
/// Commands about the file of a window: the app knows which one it is, a page has to say so.
const OF_A_WINDOW: &[&str] = &["editor_load", "editor_save", "editor_check"];

// ---- the contract with the desktop app ----

/// The commands of `run` and the arguments each asks for.
fn served() -> BTreeMap<String, Vec<String>> {
    let source = include_str!("../api.rs");
    let body = &source[source.find("fn run(").unwrap()..source.find("fn open_overview").unwrap()];
    let mut out: BTreeMap<String, Vec<String>> = BTreeMap::new();
    let mut current = String::new();
    for line in body.lines() {
        if let Some(name) = line
            .strip_prefix("        \"")
            .and_then(|l| l.split_once("\" =>"))
        {
            current = name.0.to_owned();
            out.insert(current.clone(), Vec::new());
        }
        for (i, _) in line.match_indices("c.") {
            let call = &line[i + 2..];
            let method = call.split(['(', ':']).next().unwrap_or_default();
            if ["arg", "path", "readable", "all", "channel"].contains(&method)
                && let Some(name) = call.split_once("(\"").and_then(|(_, r)| r.split_once('"'))
            {
                out.entry(current.clone())
                    .or_default()
                    .push(name.0.to_owned());
            }
        }
    }
    out.insert("list_directory".into(), vec!["path".into()]);
    out
}

/// The arguments of a Tauri command as the frontend sends them (camelCase).
fn arguments(source: &str, command: &str) -> Option<Vec<String>> {
    let (_, rest) = source.split_once(&format!("fn {command}"))?;
    let generic = rest.starts_with("<R: Runtime>(");
    let rest = rest.strip_prefix(if generic { "<R: Runtime>(" } else { "(" })?;
    let mut depth = 1;
    let mut parts = vec![String::new()];
    for c in rest.chars() {
        match c {
            '(' | '<' | '[' => depth += 1,
            ')' | '>' | ']' => depth -= 1,
            _ => {}
        }
        if depth == 0 {
            break;
        }
        if c == ',' && depth == 1 {
            parts.push(String::new());
        } else if let Some(last) = parts.last_mut() {
            last.push(c);
        }
    }
    let names = parts.iter().filter_map(|p| {
        let (name, kind) = p.split_once(':')?;
        let handed_in = ["State<", "AppHandle", "Window", "Webview"];
        if handed_in.iter().any(|t| kind.contains(t)) {
            return None;
        }
        let mut camel = String::new();
        for (i, word) in name.trim().split('_').enumerate() {
            let mut chars = word.chars();
            match chars.next() {
                Some(first) if i > 0 => camel.extend(first.to_uppercase()),
                Some(first) => camel.push(first),
                None => {}
            }
            camel.extend(chars);
        }
        Some(camel)
    });
    Some(names.collect())
}

/// Every command here is one of the app, with the same arguments – the frontend cannot tell
/// the difference – and nothing that starts programs or belongs to the window is among them.
#[test]
fn the_commands_are_those_of_the_app() {
    let lib = include_str!("../../../src/lib.rs");
    let registered = lib.split("generate_handler![").nth(1).unwrap();
    let registered = registered.split("])").next().unwrap();
    let mut sources = vec![include_str!("../../../src/commands.rs").to_owned()];
    let dir = concat!(env!("CARGO_MANIFEST_DIR"), "/../src/commands");
    for file in std::fs::read_dir(dir).unwrap() {
        sources.push(std::fs::read_to_string(file.unwrap().path()).unwrap_or_default());
    }
    let served = served();
    assert!(served.len() > 60, "{}", served.len());
    for (command, args) in &served {
        if OWN.contains(&command.as_str()) {
            continue;
        }
        assert!(
            registered
                .split("::")
                .any(|w| w.split(',').next() == Some(command)),
            "{command} is no command of the app"
        );
        let mut expected = sources
            .iter()
            .find_map(|s| arguments(s, command))
            .unwrap_or_else(|| panic!("{command}"));
        if OF_A_WINDOW.contains(&command.as_str()) {
            expected.push("path".into());
        }
        let mut args = args.clone();
        args.sort();
        args.dedup();
        expected.sort();
        assert_eq!(args, expected, "{command}");
    }
    for word in [
        "shell",
        "terminal",
        "tool",
        "starter",
        "mole",
        "remote",
        "mcp",
        "metadata",
        "download_",
        "run_",
        "import",
        "export",
        "open_",
        "menu",
        "clipboard",
        "server",
    ] {
        let found: Vec<_> = served.keys().filter(|c| c.contains(word)).collect();
        assert!(
            found.is_empty() || found == ["image_overview_open"],
            "{word}: {found:?}"
        );
    }
}

#[tokio::test]
async fn unknown_commands_and_bad_requests() {
    let t = server();
    for command in [
        "run_shell",
        "terminal_spawn",
        "open_file",
        "run_tool",
        "save_session",
        "x",
    ] {
        let (status, json) = t.call(command, json!({})).await;
        assert_eq!(
            (status, &json["code"]),
            (StatusCode::NOT_FOUND, &json!("unknown_command"))
        );
    }
    // a message never repeats what was sent
    let (status, json) = t
        .call("make_dir", json!({ "parent": ["/geheim"], "name": 3 }))
        .await;
    assert_eq!(status, StatusCode::BAD_REQUEST);
    assert!(!json.to_string().contains("geheim"), "{json}");
    for body in ["", "[]", "{", "\"x\""] {
        let mut r = post("list_jobs", &json!({}));
        *r.body_mut() = Body::from(body);
        assert_eq!(t.send(r).await.status(), StatusCode::BAD_REQUEST, "{body}");
    }
    for page in ["", "short", "../../../../../../etc"] {
        let mut r = post("list_jobs", &json!({}));
        r.headers_mut()
            .insert("x-fnf-client", page.parse().unwrap());
        assert_eq!(t.send(r).await.status(), StatusCode::BAD_REQUEST, "{page}");
    }
    // a body that never comes
    let mut r = post("list_jobs", &json!({}));
    let (tx, rx) = tokio::sync::mpsc::channel::<Result<axum::body::Bytes, std::io::Error>>(1);
    struct Never(tokio::sync::mpsc::Receiver<Result<axum::body::Bytes, std::io::Error>>);
    impl futures_core::Stream for Never {
        type Item = Result<axum::body::Bytes, std::io::Error>;
        fn poll_next(
            mut self: std::pin::Pin<&mut Self>,
            cx: &mut std::task::Context<'_>,
        ) -> std::task::Poll<Option<Self::Item>> {
            self.0.poll_recv(cx)
        }
    }
    *r.body_mut() = Body::from_stream(Never(rx));
    assert_eq!(t.send(r).await.status(), StatusCode::REQUEST_TIMEOUT);
    drop(tx);
}

// ---- the built-in editor (design 090) ----

fn save_request(text: &str, expected: &Value, overwrite: bool) -> Value {
    let expected = match expected {
        Value::Null => json!({ "size": 0, "modifiedNs": null }),
        stamp => stamp.clone(),
    };
    json!({
        "text": text, "encoding": "utf-8", "bom": false,
        "expected": expected, "overwrite": overwrite,
    })
}

#[tokio::test]
async fn a_text_file_is_edited() {
    let t = server();
    let path = t.at("mnt/user/Filme/b.txt");
    let load = json!({ "path": path, "encoding": null });
    let file = t.ok("editor_load", load.clone()).await;
    assert_eq!(file["text"], "text b", "{file}");
    assert_eq!(file["path"], path.as_str());
    assert_eq!(file["readOnly"], false);
    let save = |text: &str, stamp: &Value, overwrite| json!({ "path": path, "req": save_request(text, stamp, overwrite) });
    let stamp = t
        .ok("editor_save", save("größer\n", &file["stamp"], false))
        .await;
    assert_eq!(std::fs::read_to_string(&path).unwrap(), "größer\n");
    assert_eq!(t.ok("editor_check", json!({ "path": path })).await, stamp);

    // the other tab, opened before: nothing is lost without a question
    let (_, json) = t
        .call("editor_save", save("alt", &file["stamp"], false))
        .await;
    assert_eq!(json["code"], "changed_on_disk", "{json}");
    assert_eq!(std::fs::read_to_string(&path).unwrap(), "größer\n");
    t.ok("editor_save", save("alt", &file["stamp"], true)).await;
    assert_eq!(std::fs::read_to_string(&path).unwrap(), "alt");

    std::fs::remove_file(&path).unwrap();
    let gone = t.ok("editor_check", json!({ "path": path })).await;
    assert!(gone.is_null(), "{gone}");
    let (_, json) = t.call("editor_load", load).await;
    assert_eq!(json["code"], "not_found", "{json}");
}

#[tokio::test]
async fn the_editor_takes_only_text_files() {
    let t = server();
    for (path, code) in [
        ("mnt/user/Filme/Serie", "not_a_file"),
        ("mnt/user/Filme/packed.zip", "not_text"),
    ] {
        let (_, json) = t
            .call(
                "editor_load",
                json!({ "path": t.at(path), "encoding": null }),
            )
            .await;
        assert_eq!(json["code"], code, "{json}");
    }
}

/// A link stays one, and leads nowhere a page may not go – also one put there meanwhile.
#[tokio::test]
async fn the_editor_and_links() {
    use std::os::unix::fs::symlink;
    let t = server();
    let link = t.at("mnt/user/Filme/kurz.txt");
    symlink(t.at("mnt/user/Filme/Serie/c.txt"), &link).unwrap();
    let file = t
        .ok("editor_load", json!({ "path": link, "encoding": null }))
        .await;
    let save = json!({ "path": link, "req": save_request("neu", &file["stamp"], false) });
    t.ok("editor_save", save).await;
    assert!(std::fs::symlink_metadata(&link).unwrap().is_symlink());
    let target = t.at("mnt/user/Filme/Serie/c.txt");
    assert_eq!(std::fs::read_to_string(target).unwrap(), "neu");

    std::fs::remove_file(&link).unwrap();
    symlink(t.at("mnt/user/Backup/geheim.txt"), &link).unwrap();
    let save = json!({ "path": link, "req": save_request("x", &Value::Null, true) });
    for (command, args) in [
        ("editor_save", save),
        ("editor_load", json!({ "path": link, "encoding": null })),
        ("editor_check", json!({ "path": link })),
    ] {
        let (_, json) = t.call(command, args).await;
        assert_eq!(json["code"], "path_excluded", "{command} {json}");
    }
    let locked = std::fs::read(t.at("mnt/user/Backup/geheim.txt")).unwrap();
    assert_eq!(locked, b"geheim");
}

// ---- locked folders ----

/// Every command that takes a path, with every way into a locked place. `P` stands for the bad
/// path, `N` for a good one.
#[tokio::test(flavor = "multi_thread")]
async fn no_command_reaches_a_locked_folder() {
    let t = server();
    let good = t.at("mnt/user/Filme");
    let mut tried = std::collections::BTreeSet::new();
    let ways = [
        t.at("mnt/user/Backup"),
        t.at("mnt/user/Filme/link"),
        t.at("mnt/user/Filme/../Backup"),
        t.at("mnt/user/system/docker"),
        t.at("mnt/disk1/Filme"),
        t.at("config"),
        "/etc".to_owned(),
        "/".to_owned(),
        "remote://abc/etc".to_owned(),
        "~/Backup".to_owned(),
    ];
    for way in &ways {
        for (command, args) in [
            ("list_directory", json!({ "path": "P" })),
            ("resolve_location", json!({ "input": "P" })),
            ("describe_paths", json!({ "paths": ["P/geheim.txt"] })),
            ("diagnose_missing_path", json!({ "path": "P/x" })),
            ("make_dir", json!({ "parent": "P", "name": "neu" })),
            ("create_file", json!({ "parent": "P", "name": "neu" })),
            ("create_folders", json!({ "parent": "P", "names": ["neu"] })),
            (
                "rename_entry",
                json!({ "path": "P/geheim.txt", "newName": "x", "allowDangerous": true }),
            ),
            (
                "find_empty_dirs",
                json!({ "scanId": "s", "roots": ["P"], "options": {} }),
            ),
            (
                "collect_files",
                json!({ "scanId": "s", "root": "P", "options": {} }),
            ),
            ("get_properties", json!({ "path": "P/geheim.txt" })),
            (
                "read_preview",
                json!({ "path": "P/geheim.txt", "options": null }),
            ),
            (
                "diff_files",
                json!({ "left": "P/geheim.txt", "right": "N/b.txt" }),
            ),
            (
                "diff_files",
                json!({ "left": "N/b.txt", "right": "P/geheim.txt" }),
            ),
            (
                "editor_load",
                json!({ "path": "P/geheim.txt", "encoding": null }),
            ),
            ("editor_check", json!({ "path": "P/geheim.txt" })),
            (
                "editor_save",
                json!({ "path": "P/geheim.txt", "req": save_request("x", &Value::Null, true) }),
            ),
            (
                "editor_save",
                json!({ "path": "P/neu.txt", "req": save_request("x", &Value::Null, true) }),
            ),
            (
                "set_archive_password",
                json!({ "archive": "P/packed.zip", "password": "x" }),
            ),
            ("issue_download", json!({ "path": "P/geheim.txt" })),
            ("issue_download", json!({ "path": "P/packed.zip/a" })),
            (
                "image_overview_open",
                json!({ "root": "P", "recursive": true, "onEvent": "__CHANNEL__:1" }),
            ),
            (
                "start_job",
                json!({ "spec": { "kind": "copy", "sources": ["P/geheim.txt"], "targetDir": "N" } }),
            ),
            (
                "start_job",
                json!({ "spec": { "kind": "delete", "paths": ["P/geheim.txt"], "mode": "trash" } }),
            ),
        ] {
            let text = args
                .to_string()
                .replace("\"P", &format!("\"{way}"))
                .replace("\"N", &format!("\"{good}"));
            let args: Value = serde_json::from_str(&text).unwrap();
            let (status, json) = t.call(command, args).await;
            assert_ne!(status, StatusCode::OK, "{command} {way}: {json}");
            let code = json["code"].as_str().unwrap();
            // a server connection is no path at all here
            let fits = match way.as_str() {
                w if w.starts_with("remote:") => {
                    ["invalid_path", "path_excluded", "remote_unsupported"].contains(&code)
                }
                w if w.contains("..") || w.starts_with('~') => {
                    ["invalid_path", "path_excluded"].contains(&code)
                }
                _ => code == "path_excluded",
            };
            assert!(fits, "{command} {way}: {json}");
            tried.insert(command);
        }
        // these answer without an error, but tell nothing
        let text = |p: &str| p.replace('P', way);
        let (_, thumbs) = t
            .call(
                "duplicate_thumbnails",
                json!({ "paths": [way], "maxPx": 64 }),
            )
            .await;
        assert!(
            thumbs[0].is_null() || thumbs["code"].is_string(),
            "{thumbs}"
        );
        let (_, watched) = t
            .call("watch_dirs", json!({ "dirs": [way], "pollNetwork": true }))
            .await;
        assert!(
            watched["code"].is_string() || watched[0]["mode"] == "off",
            "{way}: {watched}"
        );
        let plan = t
            .call(
                "plan_rename",
                json!({ "items": [{ "path": text("P/geheim.txt"), "newName": "x" }] }),
            )
            .await;
        assert_ne!(plan.0, StatusCode::OK, "{way}: {}", plan.1);
    }
    assert_eq!(
        std::fs::read(t.at("mnt/user/Backup/geheim.txt")).unwrap(),
        b"geheim"
    );
    assert_eq!(
        std::fs::read_dir(t.at("mnt/user/Backup")).unwrap().count(),
        2
    );
    // whatever takes a path is in the list above
    let with_paths = served().into_iter().filter(|(c, args)| {
        ![
            "check_paths",
            "classify_paths",
            "disk_usage_locate",
            "disk_usage_prune",
            "duplicate_thumbnails",
            "watch_dirs",
            "plan_rename",
        ]
        .contains(&c.as_str())
            && args.iter().any(|a| {
                [
                    "path", "paths", "root", "roots", "parent", "input", "left", "right",
                    "archive", "dirs", "spec",
                ]
                .contains(&a.as_str())
            })
    });
    for (command, _) in with_paths {
        assert!(tried.contains(command.as_str()), "{command} is not tested");
    }
}

/// What the palette suggests and lists comes from the folders the app shows.
#[tokio::test(flavor = "multi_thread")]
async fn the_palette_does_not_know_locked_folders() {
    let t = server();
    let mut stream = t.send(events(PAGE, 0)).await.into_body();
    let request = json!({ "text": format!("{}/", t.at("mnt/user")), "tzOffsetMinutes": 0 });
    t.ok(
        "palette_query",
        json!({ "request": request, "onEvent": "__CHANNEL__:7" }),
    )
    .await;
    let all = until(&mut stream, "\"type\":\"done\"").await;
    assert!(
        all.contains("Filme") && all.contains("\"channel\":7"),
        "{all}"
    );
    assert!(!all.contains("Backup") && !all.contains("system"), "{all}");
}

// ---- working with files ----

#[tokio::test(flavor = "multi_thread")]
async fn a_session_with_the_shares() {
    let t = server();
    // the start folder, and `~`
    for path in [Value::Null, json!("~")] {
        let listing = t.ok("list_directory", json!({ "path": path })).await;
        let names: Vec<_> = listing["entries"]
            .as_array()
            .unwrap()
            .iter()
            .map(|e| e["name"].as_str().unwrap())
            .collect();
        assert_eq!(names, ["Filme", "Musik"]);
        assert_eq!(listing["path"], t.at("mnt/user"));
    }
    // an archive is a folder
    let zip = t.at("mnt/user/Filme/packed.zip");
    let listing = t.ok("list_directory", json!({ "path": zip })).await;
    let inside = listing["entries"].as_array().unwrap();
    assert!(!inside.is_empty(), "{listing}");

    let filme = t.at("mnt/user/Filme");
    let made = t
        .ok("make_dir", json!({ "parent": filme, "name": "Neu" }))
        .await;
    assert_eq!(made, t.at("mnt/user/Filme/Neu"));
    let done = t
        .job(
            json!({ "kind": "copy", "sources": [t.at("mnt/user/Filme/a.mkv")], "targetDir": made }),
        )
        .await;
    assert_eq!(done["state"], "done", "{done}");
    let done = t
        .job(json!({ "kind": "delete", "paths": [t.at("mnt/user/Filme/a.mkv")], "mode": "trash" }))
        .await;
    assert_eq!(done["state"], "done", "{done}");
    assert!(std::path::Path::new(&t.at("mnt/user/Filme/.Recycle.Bin/a.mkv")).exists());
    // a share itself needs the second confirmation, `/mnt/user` is never touched
    let (_, checked) = t.call("check_paths", json!({ "paths": [filme] })).await;
    assert_eq!(checked[0]["danger"], "root");
    for (path, sure, expected) in [
        ("mnt/user/Filme", false, "dangerous_path"),
        ("mnt/user", true, "path_excluded"),
        ("mnt", true, "path_excluded"),
    ] {
        let spec = json!({ "kind": "delete", "paths": [t.at(path)], "mode": "trash",
            "allowDangerous": sure });
        let code = t.code("start_job", json!({ "spec": spec })).await;
        assert_eq!(code, expected, "{path}");
    }
    // of whichever server started first in this test program; the starting points themselves
    // are tested with `access`
    let volumes = t.ok("list_volumes", json!({})).await.to_string();
    assert!(!volumes.contains("Backup") && !volumes.contains("system"));
}

/// Jobs of the desktop app that start programs or fetch from the net.
#[tokio::test]
async fn no_job_starts_a_program() {
    let t = server();
    let filme = t.at("mnt/user/Filme");
    for spec in [
        json!({ "kind": "shell", "command": "id", "dir": filme }),
        json!({ "kind": "download", "urls": ["https://example.com/x"], "targetDir": filme, "options": {} }),
        json!({ "kind": "fetchImage", "urls": ["https://example.com/x.png"], "targetDir": filme }),
        json!({ "kind": "metadata", "paths": [format!("{filme}/b.txt")] }),
        json!({ "kind": "metadataInstall" }),
        json!({ "kind": "moleClean" }),
        json!({ "kind": "molePreview" }),
    ] {
        let (status, json) = t.call("start_job", json!({ "spec": spec })).await;
        assert_ne!(status, StatusCode::OK, "{spec}: {json}");
    }
}

#[tokio::test(flavor = "multi_thread")]
async fn previews_images_and_downloads() {
    let t = server();
    let text = t
        .ok(
            "read_preview",
            json!({ "path": t.at("mnt/user/Filme/b.txt"), "options": null }),
        )
        .await;
    assert_eq!(text["text"], "text b");
    // the smallest PNG there is
    let png: &[u8] = b"\x89PNG\r\n\x1a\n\0\0\0\rIHDR\0\0\0\x01\0\0\0\x01\x08\x06\0\0\0\x1f\x15\xc4\x89\0\0\0\rIDATx\x9cc\xf8\xcf\xc0\xf0\x1f\0\x05\0\x01\xff\x89\x99=\x1d\0\0\0\0IEND\xaeB`\x82";
    let image = t.at("mnt/user/Filme/ä b.png");
    std::fs::write(&image, png).unwrap();
    let preview = t
        .ok(
            "read_preview",
            json!({ "path": image, "options": { "imageSlot": "viewer" } }),
        )
        .await;
    let token = preview["token"]
        .as_str()
        .unwrap_or_else(|| panic!("{preview}"));
    assert_eq!(
        t.fetch(get(&format!("/preview/{token}"))).await,
        (StatusCode::OK, png.to_vec())
    );
    for bad in [
        "/preview/x",
        "/preview/..%2f..%2fetc%2fpasswd",
        "/thumb/1.0.0",
        "/thumb/..%2fx",
        "/download/x",
    ] {
        let status = t.send(get(bad)).await.status();
        assert!(status.is_client_error(), "{bad}: {status}");
    }

    let token = t.ok("issue_download", json!({ "path": image })).await;
    let path = format!("/download/{}", token.as_str().unwrap());
    let answer = t.send(get(&path)).await;
    assert_eq!(answer.headers()["content-length"], png.len().to_string());
    assert_eq!(answer.headers()["content-type"], "application/octet-stream");
    assert_eq!(
        answer.headers()["content-disposition"],
        "attachment; filename=\"_ b.png\"; filename*=UTF-8''%C3%A4%20b.png"
    );
    assert_eq!(t.fetch(get(&path)).await.1, png);
    assert_eq!(
        t.code("issue_download", json!({ "path": t.at("mnt/user/Filme") }))
            .await,
        "not_a_file"
    );
    // an entry of an archive
    let zip = t.at("mnt/user/Filme/packed.zip");
    let listing = t.ok("list_directory", json!({ "path": zip })).await;
    let file = listing["entries"]
        .as_array()
        .unwrap()
        .iter()
        .find(|e| e["kind"] == "file")
        .unwrap_or_else(|| panic!("{listing}"))
        .clone();
    let token = t
        .ok("issue_download", json!({ "path": file["path"] }))
        .await;
    let (status, bytes) = t
        .fetch(get(&format!("/download/{}", token.as_str().unwrap())))
        .await;
    assert_eq!(
        (status, bytes.len() as u64),
        (StatusCode::OK, file["size"].as_u64().unwrap())
    );
}

/// An address for a download lives for two minutes, one for a preview as long as its window:
/// meanwhile a folder on the way can become a link into a locked one.
#[tokio::test(flavor = "multi_thread")]
async fn files_are_checked_again_when_they_are_fetched() {
    let t = server();
    let png: &[u8] = b"\x89PNG\r\n\x1a\n\0\0\0\rIHDR\0\0\0\x01\0\0\0\x01\x08\x06\0\0\0\x1f\x15\xc4\x89\0\0\0\rIDATx\x9cc\xf8\xcf\xc0\xf0\x1f\0\x05\0\x01\xff\x89\x99=\x1d\0\0\0\0IEND\xaeB`\x82";
    let dir = t.at("mnt/user/Filme/bilder");
    let image = format!("{dir}/a.png");
    std::fs::create_dir(&dir).unwrap();
    std::fs::write(&image, png).unwrap();
    let locked = t.at("mnt/user/system");
    std::fs::create_dir_all(&locked).unwrap();
    std::fs::write(format!("{locked}/a.png"), png).unwrap();
    let options = json!({ "imageSlot": "viewer" });
    let preview = t
        .ok("read_preview", json!({ "path": image, "options": options }))
        .await;
    let token = t.ok("issue_download", json!({ "path": image })).await;
    let addresses = [
        format!("/preview/{}", preview["token"].as_str().unwrap()),
        format!("/download/{}", token.as_str().unwrap()),
    ];
    for a in &addresses {
        assert_eq!(t.fetch(get(a)).await.0, StatusCode::OK, "{a}");
    }
    std::fs::remove_dir_all(&dir).unwrap();
    std::os::unix::fs::symlink(&locked, &dir).unwrap();
    for a in &addresses {
        assert_eq!(t.fetch(get(a)).await.0, StatusCode::NOT_FOUND, "{a}");
    }
}

/// A picture of our own origin that can hold scripts: its own, stricter policy arrives.
#[tokio::test(flavor = "multi_thread")]
async fn an_svg_keeps_its_strict_policy() {
    let t = server();
    let svg = t.at("mnt/user/Filme/x.svg");
    std::fs::write(
        &svg,
        "<svg xmlns=\"http://www.w3.org/2000/svg\"><script>1</script></svg>",
    )
    .unwrap();
    let options = json!({ "imageSlot": "viewer" });
    let preview = t
        .ok("read_preview", json!({ "path": svg, "options": options }))
        .await;
    let token = preview["token"]
        .as_str()
        .unwrap_or_else(|| panic!("{preview}"));
    let answer = t.send(get(&format!("/preview/{token}"))).await;
    let policies: Vec<_> = answer
        .headers()
        .get_all("content-security-policy")
        .iter()
        .collect();
    assert_eq!(
        policies,
        ["default-src 'none'; style-src 'unsafe-inline'"],
        "one policy, the image's"
    );
}

/// Names go into a header: nothing in them ends it.
#[test]
fn download_names() {
    let name = "a\"b\\c;\r\nX: 1%.txt";
    let header = crate::files::content_disposition(name);
    assert!(!header.contains(['\r', '\n']), "{header}");
    assert!(
        header.starts_with("attachment; filename=\"a_b_c___X: 1_.txt\"; "),
        "{header}"
    );
    assert!(
        header.ends_with("''a%22b%5Cc%3B%0D%0AX%3A%201%25.txt"),
        "{header}"
    );
}

// ---- events ----

#[tokio::test(flavor = "multi_thread")]
async fn a_broken_stream_loses_nothing_and_jobs_go_on() {
    let t = server();
    t.ok("subscribe_jobs", json!({ "onEvent": "__CHANNEL__:3" }))
        .await;
    let response = t.send(events(PAGE, 0)).await;
    assert_eq!(response.headers()["content-type"], "text/event-stream");
    let mut stream = response.into_body();
    let copy = |name: &str| json!({ "kind": "copy", "sources": [t.at(&format!("mnt/user/Filme/{name}"))], "targetDir": t.at("mnt/user/Musik") });
    t.job(copy("a.mkv")).await;
    let seen = until(&mut stream, "\"state\":\"done\"").await;
    assert!(seen.contains("\"channel\":3"), "{seen}");
    let last = seen.matches("data: ").count() as u64;
    drop(stream);
    // nobody listens: the job runs all the same
    t.job(copy("b.txt")).await;
    assert!(std::path::Path::new(&t.at("mnt/user/Musik/b.txt")).exists());
    let mut stream = t.send(events(PAGE, last)).await.into_body();
    let seen = until(&mut stream, "\"state\":\"done\"").await;
    assert!(seen.contains(&format!("\"seq\":{},", last + 1)), "{seen}");
    // a page the server does not know (it was restarted)
    let mut other = t.send(events("page-000000000000-2", 9)).await.into_body();
    assert_eq!(
        next(&mut other).await.unwrap(),
        "event: reset\ndata: {}\n\n"
    );
    assert_eq!(next(&mut other).await, None);
    // a second stream of the same page ends the first
    let mut second = t.send(events(PAGE, last)).await.into_body();
    until(&mut second, "\"state\":\"done\"").await;
    while next(&mut stream).await.is_some() {}
}

/// A page that has not heard anything yet looks like a new one after a restart – unless it
/// says that it had a stream before. Its subscriptions are gone (review 089 B #2).
#[tokio::test]
async fn an_idle_page_notices_a_restart() {
    let t = server();
    let known = |page: &str, after: u64, more: &str| {
        let mut r = get(&format!("/api/events?client={page}&after={after}{more}"));
        r.headers_mut()
            .insert(crate::guard::REQUEST_HEADER, HeaderValue::from_static("1"));
        t.send(r)
    };
    const RESET: &str = "event: reset\ndata: {}\n\n";
    let mut stream = known("page-000000000000-3", 0, "&known=1")
        .await
        .into_body();
    assert_eq!(next(&mut stream).await.unwrap(), RESET);
    // a call that came before the stream changes nothing about it
    t.ok("load_settings", json!({})).await;
    let mut stream = known(PAGE, 0, "&known=1").await.into_body();
    assert_eq!(next(&mut stream).await.unwrap(), RESET);
    // the server knows the page: a quiet line that broke is no reason to start over
    let mut stream = known(PAGE, 0, "").await.into_body();
    assert_eq!(next(&mut stream).await.unwrap(), ": hello\n\n");
    drop(stream);
    let mut stream = known(PAGE, 0, "&known=1").await.into_body();
    assert_eq!(next(&mut stream).await.unwrap(), ": hello\n\n");
}

/// A page in the background only asks now and then: browsers open six connections to a server
/// at most, a stream per page would use them up (review 089 B #7).
#[tokio::test(flavor = "multi_thread")]
async fn a_hidden_page_asks_now_and_then() {
    let t = server();
    t.ok("subscribe_jobs", json!({ "onEvent": "__CHANNEL__:3" }))
        .await;
    let poll = |after: u64| {
        let mut r = get(&format!("/api/events?client={PAGE}&after={after}&once=1"));
        r.headers_mut()
            .insert(crate::guard::REQUEST_HEADER, HeaderValue::from_static("1"));
        let answer = tokio::time::timeout(Duration::from_secs(5), t.fetch(r));
        async { answer.await.expect("the answer does not end") }
    };
    let (_, nothing) = poll(0).await;
    assert_eq!(nothing, b": hello\n\n");
    let copy = json!({ "kind": "copy", "sources": [t.at("mnt/user/Filme/a.mkv")], "targetDir": t.at("mnt/user/Musik") });
    t.job(copy).await;
    let (_, body) = poll(0).await;
    let body = String::from_utf8(body).unwrap();
    assert!(body.contains("\"state\":\"done\""), "{body}");
    let last = body.matches("data: ").count() as u64;
    assert_eq!(poll(last).await.1, b": hello\n\n");
}

/// Two browsers answer the same question: the first counts, the second changes nothing.
#[tokio::test(flavor = "multi_thread")]
async fn two_browsers_and_one_conflict() {
    let t = server();
    std::fs::write(t.at("mnt/user/Musik/b.txt"), "alt").unwrap();
    let spec = json!({ "kind": "copy", "sources": [t.at("mnt/user/Filme/b.txt")], "targetDir": t.at("mnt/user/Musik") });
    let id = t.ok("start_job", json!({ "spec": spec })).await;
    let deadline = Instant::now() + Duration::from_secs(10);
    let conflict = loop {
        let jobs = t.ok("list_jobs", json!({})).await;
        if jobs[0]["conflict"].is_object() {
            break jobs[0]["conflict"].clone();
        }
        assert!(Instant::now() < deadline, "{jobs}");
        tokio::time::sleep(Duration::from_millis(20)).await;
    };
    for action in ["skip", "overwrite"] {
        t.ok("resolve_conflict", json!({ "id": id, "conflictId": conflict["conflictId"], "decision": { "type": action }, "applyToAll": false })).await;
    }
    let server = t.server.clone();
    tokio::task::spawn_blocking(move || assert!(server.jobs.wait_idle(Duration::from_secs(10))))
        .await
        .unwrap();
    assert_eq!(std::fs::read(t.at("mnt/user/Musik/b.txt")).unwrap(), b"alt");
}

/// Two browsers look at different folders; each hears of its own only.
#[tokio::test(flavor = "multi_thread")]
async fn every_page_watches_its_own_folders() {
    let t = server();
    let other = "page-000000000000-2";
    let as_other = |command: &str, args: Value| {
        let mut r = post(command, &args);
        r.headers_mut()
            .insert("x-fnf-client", other.parse().unwrap());
        r
    };
    let sub = json!({ "onEvent": "__CHANNEL__:1" });
    t.ok("subscribe_watch", sub.clone()).await;
    t.fetch(as_other("subscribe_watch", sub)).await;
    let dirs = |d: &str| json!({ "dirs": [t.at(d)], "pollNetwork": false });
    let status = t.ok("watch_dirs", dirs("mnt/user/Filme")).await;
    assert_eq!(status[0]["mode"], "native", "{status}");
    t.fetch(as_other("watch_dirs", dirs("mnt/user/Musik")))
        .await;
    let mut one = t.send(events(PAGE, 0)).await.into_body();
    let mut two = t.send(events(other, 0)).await.into_body();
    tokio::time::sleep(Duration::from_millis(300)).await;
    std::fs::write(t.at("mnt/user/Filme/neu-1"), "x").unwrap();
    std::fs::write(t.at("mnt/user/Musik/neu-2"), "x").unwrap();
    assert!(!until(&mut one, "neu-1").await.contains("neu-2"));
    assert!(!until(&mut two, "neu-2").await.contains("neu-1"));
    // the page is closed: its folder is let go, the other one stays
    drop(one);
    tokio::time::sleep(Duration::from_millis(100)).await;
    t.server
        .sweep(Instant::now() + crate::clients::FORGET_AFTER);
    assert_eq!(t.server.clients.all().len(), 1);
    std::fs::write(t.at("mnt/user/Musik/neu-3"), "x").unwrap();
    until(&mut two, "neu-3").await;
}

// ---- settings ----

#[tokio::test]
async fn settings_are_kept_and_broken_files_never_overwritten() {
    let t = server();
    t.ok("load_settings", json!({})).await;
    let kept = t
        .ok(
            "change_settings",
            json!({ "set": { "general.language": "de" }, "remove": [] }),
        )
        .await;
    assert_eq!(kept, json!([]));
    let loaded = t.ok("load_settings", json!({})).await;
    assert_eq!(loaded["settings"]["general.language"], "de");
    for (load, save, args) in [
        (
            "load_keymap_override",
            "save_keymap_override",
            json!({ "bindings": {} }),
        ),
        (
            "load_rename_presets",
            "save_rename_presets",
            json!({ "presets": [] }),
        ),
        (
            "load_duplicate_rules",
            "save_duplicate_rules",
            json!({ "rules": [] }),
        ),
        ("load_buttons", "save_buttons", json!({ "sets": {} })),
        (
            "load_file_types",
            "save_file_types",
            json!({ "categories": null }),
        ),
    ] {
        t.ok(load, json!({})).await;
        t.ok(save, args).await;
        t.ok(load, json!({})).await;
    }
    let themes = t.ok("load_themes", json!({})).await;
    t.ok("save_themes", json!({ "file": themes["file"] })).await;
    // a file that cannot be read stays as it is
    let file = t.config.join("themes.json");
    std::fs::remove_file(&file).unwrap();
    std::fs::create_dir(&file).unwrap();
    t.ok("load_themes", json!({})).await;
    let code = t
        .code("save_themes", json!({ "file": themes["file"] }))
        .await;
    assert_eq!(code, "io");
    assert!(file.is_dir());
}

/// Two pages, each with what it loaded: what one of them stores must not take back what the
/// other one stored meanwhile (review 089 B #3).
#[tokio::test]
async fn two_pages_do_not_overwrite_each_other() {
    let t = server();
    let change = |page: &'static str, command: &'static str, args: Value| {
        let mut r = post(command, &args);
        r.headers_mut()
            .insert("x-fnf-client", HeaderValue::from_static(page));
        t.fetch(r)
    };
    let other = "page-000000000000-2";
    for page in [PAGE, other] {
        change(page, "load_settings", json!({})).await;
        change(page, "load_keymap_override", json!({})).await;
    }
    let set = |key: &str, value: Value| json!({ "set": { key: value }, "remove": [] });
    change(PAGE, "change_settings", set("view.showHidden", json!(true))).await;
    change(
        other,
        "change_settings",
        set("general.language", json!("de")),
    )
    .await;
    let now = t.ok("load_settings", json!({})).await["settings"].clone();
    assert_eq!(now["view.showHidden"], true, "{now}");
    assert_eq!(now["general.language"], "de", "{now}");
    // stored before either page was opened
    assert_eq!(now["palette.index"], false, "{now}");
    let remove = json!({ "set": {}, "remove": ["view.showHidden"] });
    change(other, "change_settings", remove).await;
    let now = t.ok("load_settings", json!({})).await["settings"].clone();
    assert!(now.get("view.showHidden").is_none(), "{now}");
    assert_eq!(now["general.language"], "de", "{now}");

    // a file that is only stored as a whole: the page that does not know the change is told
    let keys = |key: &str| json!({ "bindings": { "REFRESH": [key] } });
    let (status, _) = change(PAGE, "save_keymap_override", keys("Alt+R")).await;
    assert_eq!(status, StatusCode::OK);
    let (status, body) = change(other, "save_keymap_override", keys("Alt+Z")).await;
    assert_ne!(status, StatusCode::OK);
    let body: Value = serde_json::from_slice(&body).unwrap();
    assert_eq!(body["code"], "changed_elsewhere");
    let now = t.ok("load_keymap_override", json!({})).await;
    assert!(now.to_string().contains("Alt+R"), "{now}");
    // the page that changed it goes on, the other one after it has loaded it
    let (status, _) = change(PAGE, "save_keymap_override", keys("Alt+X")).await;
    assert_eq!(status, StatusCode::OK);
    change(other, "load_keymap_override", json!({})).await;
    let (status, _) = change(other, "save_keymap_override", keys("Alt+Z")).await;
    assert_eq!(status, StatusCode::OK);
}

/// A page sends the defaults before it has the stored settings: the name index – it wakes
/// every disk – follows what is stored, never what a page says (review 089 B #1).
#[tokio::test]
async fn the_name_index_follows_the_stored_settings() {
    let t = server();
    let config = json!({ "index": true, "roots": [], "excludes": [], "maxMemoryMb": 256,
        "includeHidden": false, "systemSearch": false });
    let status = t.ok("palette_configure", json!({ "config": config })).await;
    assert_eq!(status["state"], "off", "{status}");
}

/// The trash of a share is in the share: the share itself cannot go there. The dialog hears it
/// at once instead of promising it (review 089 B #11).
#[tokio::test(flavor = "multi_thread")]
async fn a_share_is_not_promised_to_the_trash() {
    let t = server();
    let delete = |path: &str, permanent: bool| {
        json!({ "spec": { "kind": "delete", "paths": [t.at(path)],
            "mode": if permanent { "permanent" } else { "trash" }, "allowDangerous": true } })
    };
    let code = t.code("start_job", delete("mnt/user/Musik", false)).await;
    assert_eq!(code, "no_trash");
    t.ok("start_job", delete("mnt/user/Filme/b.txt", false))
        .await;
    t.ok("start_job", delete("mnt/user/Musik", true)).await;
}

/// The browser keeps its tabs; folders that are gone or locked meanwhile do not open.
#[tokio::test]
async fn the_session_of_a_browser() {
    let t = server();
    for nonsense in [Value::Null, json!(3), json!({ "left": 1 })] {
        let answer = t
            .ok("resolve_session", json!({ "session": nonsense }))
            .await;
        assert!(answer["session"].is_object(), "{answer}");
    }
    let empty = t.ok("resolve_session", json!({ "session": null })).await["session"].clone();
    let info = t.ok("get_app_info", json!({})).await;
    assert_eq!(info["version"], env!("CARGO_PKG_VERSION"));
    assert!(empty["window"].is_null());
}

// ---- who gets in ----

#[tokio::test]
async fn nobody_without_the_password() {
    let t = server();
    let peer = [10, 0, 0, 9];
    let anonymous = |path: &str| get(path);
    for path in [
        "/",
        "/index.html",
        "/api/events?client=x",
        "/preview/x",
        "/thumb/x",
        "/download/x",
    ] {
        let answer = t.send_from(peer, anonymous(path)).await;
        assert_eq!(answer.status(), StatusCode::UNAUTHORIZED, "{path}");
        assert!(answer.headers().contains_key("www-authenticate"));
    }
    assert_eq!(
        t.send_from(peer, post("list_jobs", &json!({})))
            .await
            .status(),
        StatusCode::UNAUTHORIZED
    );
    assert_eq!(
        t.send_from(peer, anonymous("/api/health")).await.status(),
        StatusCode::OK
    );
    // asking without a password is no attempt; guessing is
    let guess = |password: &str| {
        let mut r = get("/");
        r.headers_mut().insert("authorization", login(password));
        r
    };
    for _ in 0..5 {
        assert_eq!(
            t.send_from(peer, guess("falsch")).await.status(),
            StatusCode::UNAUTHORIZED
        );
    }
    let answer = t.send_from(peer, guess(PASSWORD)).await;
    assert_eq!(answer.status(), StatusCode::TOO_MANY_REQUESTS);
    assert!(answer.headers().contains_key("retry-after"));
    // others are not held up, and the container stays healthy
    assert_ne!(
        t.send_from([10, 0, 0, 8], guess(PASSWORD)).await.status(),
        StatusCode::TOO_MANY_REQUESTS
    );
    assert_eq!(
        t.send_from(peer, anonymous("/api/health")).await.status(),
        StatusCode::OK
    );
}

/// A page somewhere else, opened in the browser that knows the password.
#[tokio::test]
async fn foreign_pages_can_do_nothing() {
    let t = server();
    let change = |f: &dyn Fn(&mut Request<Body>)| {
        let mut r = post(
            "make_dir",
            &json!({ "parent": t.at("mnt/user/Filme"), "name": "fremd" }),
        );
        f(&mut r);
        r
    };
    let set = |r: &mut Request<Body>, k: &'static str, v: &str| {
        r.headers_mut().insert(k, v.parse().unwrap());
    };
    for (why, r) in [
        (
            "no header",
            change(&|r| {
                r.headers_mut().remove("x-fnf-request");
            }),
        ),
        ("a form", change(&|r| set(r, "content-type", "text/plain"))),
        (
            "another site",
            change(&|r| set(r, "sec-fetch-site", "cross-site")),
        ),
        (
            "another origin",
            change(&|r| set(r, "origin", "https://evil.example")),
        ),
        (
            "DNS rebinding",
            change(&|r| {
                set(r, "host", "evil.example");
                set(r, "origin", "http://evil.example");
            }),
        ),
    ] {
        let status = t.send(r).await.status();
        assert!(status.is_client_error(), "{why}: {status}");
    }
    assert!(!std::path::Path::new(&t.at("mnt/user/Filme/fremd")).exists());
    let mut r = get("/preview/x");
    set(&mut r, "sec-fetch-site", "cross-site");
    assert_eq!(t.send(r).await.status(), StatusCode::FORBIDDEN);
    assert_eq!(t.send(change(&|_| {})).await.status(), StatusCode::OK);
}
