use super::testing::*;
use super::*;
use axum::http::StatusCode;
use serde_json::json;
use tokio::io::{AsyncReadExt, AsyncWriteExt};
use tokio::net::TcpStream;

/// The real thing once: a socket, requests by hand, a stop that does not hang on an open event
/// stream or an idle connection – and that ends a running job without leaving its file behind.
#[tokio::test(flavor = "multi_thread")]
async fn serves_over_a_socket_and_stops() {
    let t = server();
    let listener = TcpListener::bind("127.0.0.1:0").await.unwrap();
    let addr = listener.local_addr().unwrap();
    let (stop_tx, stop_rx) = tokio::sync::oneshot::channel::<()>();
    let serving = tokio::spawn(serve(listener, t.server.clone(), async {
        let _ = stop_rx.await;
    }));
    let ask = async |request: String| {
        let mut socket = TcpStream::connect(addr).await.unwrap();
        socket.write_all(request.as_bytes()).await.unwrap();
        socket
    };
    let mut answer = String::new();
    ask("GET /api/health HTTP/1.1\r\nHost: 127.0.0.1\r\nConnection: close\r\n\r\n".into())
        .await
        .read_to_string(&mut answer)
        .await
        .unwrap();
    assert!(answer.starts_with("HTTP/1.1 200"), "{answer}");
    assert!(answer.contains("\"status\":\"ok\""), "{answer}");
    assert!(answer.to_lowercase().contains("content-security-policy"));

    let mut idle = ask("GET /api/health HTTP/1.1\r\nHost: 127.0.0.1\r\n\r\n".into()).await;
    let mut buf = [0u8; 16];
    idle.read_exact(&mut buf).await.unwrap();
    let password = login(PASSWORD).to_str().unwrap().to_owned();
    let mut stream = ask(format!(
        "GET /api/events?client={PAGE} HTTP/1.1\r\nHost: tower\r\nAuthorization: {password}\r\nx-fnf-request: 1\r\n\r\n"
    ))
    .await;
    stream.read_exact(&mut buf).await.unwrap();
    assert!(buf.starts_with(b"HTTP/1.1 200"));

    // a large copy is under way
    let big = std::fs::File::create(t.at("mnt/user/Filme/big.bin")).unwrap();
    big.set_len(64 << 30).unwrap();
    let spec = json!({ "kind": "copy", "sources": [t.at("mnt/user/Filme/big.bin")],
        "targetDir": t.at("mnt/user/Musik") });
    let free = t.call("start_job", json!({ "spec": spec })).await;
    assert_eq!(free.0, StatusCode::OK);
    tokio::time::sleep(Duration::from_millis(200)).await;

    let started = Instant::now();
    stop_tx.send(()).unwrap();
    serving.await.unwrap();
    assert!(started.elapsed() < STOP_JOBS + SHUTDOWN_GRACE);
    assert!(
        TcpStream::connect(addr).await.is_err(),
        "no longer listening"
    );
    let left: Vec<_> = std::fs::read_dir(t.at("mnt/user/Musik")).unwrap().collect();
    assert!(left.is_empty(), "{left:?}");
}

#[test]
fn no_start_without_shares_or_with_a_bad_lock() {
    let failed =
        |change: fn(&mut Config)| std::panic::catch_unwind(|| server_with(change)).is_err();
    assert!(failed(|c| c.data_dir = c.data_dir.join("nowhere")));
    assert!(failed(|c| c.exclude = vec!["Backup".into()]));
    assert!(failed(|c| c.show = vec!["/mnt/user/Filme".into()]));
}

#[test]
fn a_typo_in_the_locks_is_reported() {
    let t = server_with(|c| c.exclude.push("/mnt/user/Bakcup".into()));
    assert_eq!(t.server.missing_excludes, [1]);
}

/// The name index would wake every disk: off until somebody wants it. A file that is there is
/// left as it is.
#[test]
fn the_name_index_is_off_at_first() {
    let t = server();
    let file = t.config.join("settings.json");
    assert!(
        std::fs::read_to_string(&file)
            .unwrap()
            .contains("palette.index")
    );
    std::fs::write(&file, "{}").unwrap();
    first_settings(&t.config);
    assert_eq!(std::fs::read_to_string(&file).unwrap(), "{}");
}
