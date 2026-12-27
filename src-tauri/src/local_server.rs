//! Loopback-only (`127.0.0.1`) static HTTP/1.1 web server for previewing local
//! HTML files and folders in the default browser.
//!
//! Security properties:
//! - Binds strictly to `127.0.0.1:0` (ephemeral loopback port, never exposed to LAN).
//! - Serves only `GET` and `HEAD` requests.
//! - Rejects path traversal (`..`, backslashes, NUL bytes) and symlink escapes via
//!   canonical root containment checks on every request.
//! - Never lists directories; only resolves `index.html` / `index.htm` for folder URLs.
//! - Serves files unmodified with `Cache-Control: no-store` and `X-Content-Type-Options: nosniff`.
//! - Caps concurrent running servers (`MAX_SERVERS`) and file size (`MAX_STATIC_FILE_BYTES`).

use crate::error::{FsError, FsErrorCode};
use serde::Serialize;
use std::collections::HashMap;
use std::fs::{self, File};
use std::io::{Read, Seek, SeekFrom};
use std::net::{IpAddr, Ipv4Addr, SocketAddr};
use std::path::{Component, Path, PathBuf};
use std::sync::atomic::{AtomicU64, Ordering};
use std::sync::{Arc, Mutex};
use std::time::Duration;
use tokio::io::{AsyncReadExt, AsyncWriteExt};
use tokio::net::{TcpListener, TcpStream};
use tokio::sync::{mpsc, watch};
use tokio::task::JoinHandle;

/// Maximum number of simultaneously running local static web servers.
pub const MAX_SERVERS: usize = 8;

const MAX_REQUEST_HEADER_BYTES: usize = 16 * 1024;
const CONNECTION_READ_TIMEOUT: Duration = Duration::from_secs(5);
const STREAM_CHUNK_BYTES: usize = 64 * 1024;
const MAX_STATIC_FILE_BYTES: u64 = 256 * 1024 * 1024;
const STREAM_CHANNEL_CAPACITY: usize = 4;

/// Public descriptor of a running local static web server (DTO for the frontend).
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct LocalServerInfo {
    pub id: String,
    pub root_dir: String,
    pub folder_name: String,
    pub port: u16,
    pub url: String,
    pub last_url: String,
}

struct RunningServer {
    seq: u64,
    info: LocalServerInfo,
    canonical_root: PathBuf,
    shutdown_tx: watch::Sender<bool>,
    join_handle: Option<JoinHandle<()>>,
}

impl RunningServer {
    fn signal_stop(&self) {
        let _ = self.shutdown_tx.send(true);
    }

    async fn shutdown(mut self) {
        self.signal_stop();
        if let Some(handle) = self.join_handle.take() {
            let _ = handle.await;
        }
    }
}

impl Drop for RunningServer {
    fn drop(&mut self) {
        self.signal_stop();
        if let Some(handle) = self.join_handle.take() {
            handle.abort();
        }
    }
}

/// Manages all running loopback static web servers for the application.
#[derive(Default)]
pub struct LocalServerHub {
    next_id: AtomicU64,
    servers: Mutex<HashMap<String, RunningServer>>,
}

struct ResolvedTarget {
    display_root: PathBuf,
    canonical_root: PathBuf,
    folder_name: String,
    entry_file: Option<String>,
}

impl LocalServerHub {
    pub fn new() -> Self {
        Self::default()
    }

    /// Starts a static server for `target` (a folder, or a file whose parent folder
    /// becomes the server root). Reuses an existing server if one already serves the
    /// same canonical folder.
    pub async fn start(&self, target: &Path) -> Result<LocalServerInfo, FsError> {
        let target_owned = target.to_path_buf();
        let resolved = tokio::task::spawn_blocking(move || resolve_target(&target_owned))
            .await
            .map_err(|e| {
                FsError::new(
                    FsErrorCode::Io,
                    format!("Failed to inspect server root: {e}"),
                    Some(target),
                )
            })??;

        // Fast path: reuse an active server already serving this canonical root.
        {
            let mut map = self.servers.lock().unwrap_or_else(|e| e.into_inner());
            if let Some(existing) = map
                .values_mut()
                .find(|s| s.canonical_root == resolved.canonical_root)
            {
                existing.info.last_url =
                    build_url(existing.info.port, resolved.entry_file.as_deref());
                return Ok(existing.info.clone());
            }
            if map.len() >= MAX_SERVERS {
                return Err(FsError::new(
                    FsErrorCode::TooMany,
                    format!("At most {MAX_SERVERS} local web servers can run at once"),
                    Some(&resolved.display_root),
                ));
            }
        }

        let bind_addr = SocketAddr::new(IpAddr::V4(Ipv4Addr::LOCALHOST), 0);
        let listener = TcpListener::bind(bind_addr).await.map_err(|e| {
            FsError::new(
                FsErrorCode::Io,
                format!("Failed to bind local web server on {bind_addr}: {e}"),
                Some(&resolved.display_root),
            )
        })?;
        let port = listener
            .local_addr()
            .map_err(|e| {
                FsError::new(
                    FsErrorCode::Io,
                    format!("Failed to inspect local web server address: {e}"),
                    Some(&resolved.display_root),
                )
            })?
            .port();

        let (shutdown_tx, shutdown_rx) = watch::channel(false);
        let state = Arc::new(ServerState {
            canonical_root: resolved.canonical_root.clone(),
            max_file_bytes: MAX_STATIC_FILE_BYTES,
        });
        let join_handle = spawn_accept_loop(listener, state, shutdown_rx);

        let seq = self.next_id.fetch_add(1, Ordering::Relaxed) + 1;
        let id = format!("srv-{seq}");
        let base_url = build_url(port, None);
        let last_url = build_url(port, resolved.entry_file.as_deref());
        let info = LocalServerInfo {
            id: id.clone(),
            root_dir: resolved.display_root.to_string_lossy().into_owned(),
            folder_name: resolved.folder_name,
            port,
            url: base_url,
            last_url,
        };
        let running = RunningServer {
            seq,
            info: info.clone(),
            canonical_root: resolved.canonical_root,
            shutdown_tx,
            join_handle: Some(join_handle),
        };

        // Re-check under the lock in case two starts raced on the same folder or limit.
        let mut discarded: Option<RunningServer> = None;
        let result = {
            let mut map = self.servers.lock().unwrap_or_else(|e| e.into_inner());
            if let Some(existing) = map
                .values_mut()
                .find(|s| s.canonical_root == running.canonical_root)
            {
                existing.info.last_url =
                    build_url(existing.info.port, resolved.entry_file.as_deref());
                let reused = existing.info.clone();
                discarded = Some(running);
                Ok(reused)
            } else if map.len() >= MAX_SERVERS {
                discarded = Some(running);
                Err(FsError::new(
                    FsErrorCode::TooMany,
                    format!("At most {MAX_SERVERS} local web servers can run at once"),
                    Some(&resolved.display_root),
                ))
            } else {
                map.insert(id, running);
                Ok(info)
            }
        };

        if let Some(extra) = discarded {
            extra.shutdown().await;
        }
        result
    }

    /// Returns all currently running servers in start order.
    pub fn list(&self) -> Vec<LocalServerInfo> {
        let map = self.servers.lock().unwrap_or_else(|e| e.into_inner());
        let mut entries: Vec<(u64, LocalServerInfo)> =
            map.values().map(|s| (s.seq, s.info.clone())).collect();
        entries.sort_by_key(|(seq, _)| *seq);
        entries.into_iter().map(|(_, info)| info).collect()
    }

    /// Returns the last opened loopback URL for server `id`, if it is still running.
    pub fn url_for(&self, id: &str) -> Option<String> {
        let map = self.servers.lock().unwrap_or_else(|e| e.into_inner());
        map.get(id).map(|s| s.info.last_url.clone())
    }

    /// Gracefully stops the server with `id`. Returns `true` if one was running.
    pub async fn stop(&self, id: &str) -> bool {
        let removed = {
            let mut map = self.servers.lock().unwrap_or_else(|e| e.into_inner());
            map.remove(id)
        };
        if let Some(server) = removed {
            server.shutdown().await;
            true
        } else {
            false
        }
    }

    /// Gracefully stops every running server.
    pub async fn stop_all(&self) {
        let drained: Vec<RunningServer> = {
            let mut map = self.servers.lock().unwrap_or_else(|e| e.into_inner());
            map.drain().map(|(_, s)| s).collect()
        };
        for server in drained {
            server.shutdown().await;
        }
    }

    /// Synchronous shutdown for application exit: signals and drops every server immediately.
    pub fn shutdown_sync(&self) {
        let mut map = self.servers.lock().unwrap_or_else(|e| e.into_inner());
        map.clear();
    }
}

/// Validates that `url` is a loopback HTTP URL of our local server before opening it.
pub fn open_loopback_url(url: &str) -> Result<(), FsError> {
    if !url.starts_with("http://127.0.0.1:") || url.contains(['\r', '\n', '\0']) {
        return Err(FsError::new(
            FsErrorCode::InvalidUrl,
            "Refusing to open a non-loopback URL",
            None,
        ));
    }
    crate::opener::hand_over(url).map_err(|e| {
        FsError::new(
            FsErrorCode::ProgramNotFound,
            format!("No browser: {e}"),
            None,
        )
    })
}

fn resolve_target(target: &Path) -> Result<ResolvedTarget, FsError> {
    let meta = fs::metadata(target).map_err(|e| FsError::from_io(&e, target))?;
    let (display_root, entry_file) = if meta.is_dir() {
        (target.to_path_buf(), None)
    } else if meta.is_file() {
        let parent = target.parent().ok_or_else(|| {
            FsError::new(
                FsErrorCode::InvalidPath,
                "File has no parent folder",
                Some(target),
            )
        })?;
        let name = target
            .file_name()
            .and_then(|n| n.to_str())
            .map(str::to_owned)
            .ok_or_else(|| {
                FsError::new(FsErrorCode::InvalidPath, "Invalid file name", Some(target))
            })?;
        (parent.to_path_buf(), Some(name))
    } else {
        return Err(FsError::new(
            FsErrorCode::InvalidPath,
            "Target is neither a file nor a folder",
            Some(target),
        ));
    };

    let canonical_root =
        fs::canonicalize(&display_root).map_err(|e| FsError::from_io(&e, &display_root))?;
    let folder_name = folder_label(&display_root);
    Ok(ResolvedTarget {
        display_root,
        canonical_root,
        folder_name,
        entry_file,
    })
}

fn folder_label(dir: &Path) -> String {
    dir.file_name()
        .map(|n| n.to_string_lossy().into_owned())
        .filter(|s| !s.is_empty())
        .unwrap_or_else(|| dir.to_string_lossy().into_owned())
}

fn build_url(port: u16, entry_file: Option<&str>) -> String {
    match entry_file {
        Some(name) if !name.is_empty() => {
            let encoded = percent_encode_segment(name);
            format!("http://127.0.0.1:{port}/{encoded}")
        }
        _ => format!("http://127.0.0.1:{port}/"),
    }
}

fn percent_encode_segment(segment: &str) -> String {
    const HEX: &[u8; 16] = b"0123456789ABCDEF";
    let mut out = String::with_capacity(segment.len());
    for &b in segment.as_bytes() {
        if b.is_ascii_alphanumeric() || matches!(b, b'-' | b'.' | b'_' | b'~') {
            out.push(b as char);
        } else {
            out.push('%');
            out.push(HEX[(b >> 4) as usize] as char);
            out.push(HEX[(b & 0x0f) as usize] as char);
        }
    }
    out
}

struct ServerState {
    canonical_root: PathBuf,
    max_file_bytes: u64,
}

fn spawn_accept_loop(
    listener: TcpListener,
    state: Arc<ServerState>,
    mut shutdown_rx: watch::Receiver<bool>,
) -> JoinHandle<()> {
    tokio::spawn(async move {
        loop {
            tokio::select! {
                changed = shutdown_rx.changed() => {
                    if changed.is_err() || *shutdown_rx.borrow() {
                        break;
                    }
                }
                accepted = listener.accept() => {
                    match accepted {
                        Ok((stream, _peer)) => {
                            let conn_state = Arc::clone(&state);
                            let conn_shutdown = shutdown_rx.clone();
                            tokio::spawn(async move {
                                let _ = handle_connection(stream, conn_state, conn_shutdown).await;
                            });
                        }
                        Err(_) => break,
                    }
                }
            }
        }
    })
}

/// Resolves the HTTP `Content-Type` header for a static asset path.
#[must_use]
pub fn resolve_mime_type(path: &Path) -> &'static str {
    let Some(ext) = path.extension().and_then(|e| e.to_str()) else {
        return "application/octet-stream";
    };
    match ext.to_ascii_lowercase().as_str() {
        "html" | "htm" => "text/html; charset=utf-8",
        "css" => "text/css; charset=utf-8",
        "js" | "mjs" | "cjs" => "application/javascript; charset=utf-8",
        "svg" => "image/svg+xml",
        "json" | "map" | "webmanifest" => "application/json; charset=utf-8",
        "png" => "image/png",
        "jpg" | "jpeg" => "image/jpeg",
        "gif" => "image/gif",
        "webp" => "image/webp",
        "avif" => "image/avif",
        "ico" => "image/x-icon",
        "woff2" => "font/woff2",
        "woff" => "font/woff",
        "ttf" => "font/ttf",
        "otf" => "font/otf",
        "wasm" => "application/wasm",
        "xml" => "application/xml; charset=utf-8",
        "txt" | "md" => "text/plain; charset=utf-8",
        "pdf" => "application/pdf",
        "mp4" => "video/mp4",
        "webm" => "video/webm",
        "mp3" => "audio/mpeg",
        "ogg" => "audio/ogg",
        "wav" => "audio/wav",
        "flac" => "audio/flac",
        "m4a" => "audio/mp4",
        _ => "application/octet-stream",
    }
}

#[derive(Debug, PartialEq, Eq)]
enum PathResolution {
    File(PathBuf),
    Redirect(String),
}

#[derive(Debug, PartialEq, Eq)]
enum PathResolutionError {
    BadRequest,
    Forbidden,
    NotFound,
}

fn resolve_safe_path(
    canonical_root: &Path,
    request_target: &str,
) -> Result<PathResolution, PathResolutionError> {
    if request_target.contains(['\r', '\n', '\0']) {
        return Err(PathResolutionError::BadRequest);
    }
    let (raw_path, query_suffix) = match request_target.find('?') {
        Some(idx) => {
            let clean_q = request_target[idx..]
                .split('#')
                .next()
                .unwrap_or(&request_target[idx..]);
            (&request_target[..idx], clean_q)
        }
        None => (
            request_target.split('#').next().unwrap_or(request_target),
            "",
        ),
    };

    if !raw_path.starts_with('/') {
        return Err(PathResolutionError::BadRequest);
    }
    if raw_path.contains('\\') || raw_path.contains('\0') {
        return Err(PathResolutionError::Forbidden);
    }

    let decoded = percent_decode(raw_path).ok_or(PathResolutionError::BadRequest)?;
    if decoded.contains('\\') || decoded.contains('\0') {
        return Err(PathResolutionError::Forbidden);
    }

    let mut candidate = canonical_root.to_path_buf();
    for segment in decoded.split('/') {
        if segment.is_empty() || segment == "." {
            continue;
        }
        if segment == ".." {
            return Err(PathResolutionError::Forbidden);
        }
        let seg_path = Path::new(segment);
        let mut comps = seg_path.components();
        match (comps.next(), comps.next()) {
            (Some(Component::Normal(os_seg)), None) => candidate.push(os_seg),
            _ => return Err(PathResolutionError::Forbidden),
        }
    }

    if candidate.is_dir() {
        // Canonical directory redirect (`/subdir` -> `/subdir/`) so relative `./app.js` assets work.
        if raw_path != "/" && !raw_path.ends_with('/') {
            let canonical_dir =
                fs::canonicalize(&candidate).map_err(|_| PathResolutionError::Forbidden)?;
            if !canonical_dir.starts_with(canonical_root) {
                return Err(PathResolutionError::Forbidden);
            }
            return Ok(PathResolution::Redirect(format!(
                "{raw_path}/{query_suffix}"
            )));
        }
        let html = candidate.join("index.html");
        if html.exists() {
            candidate = html;
        } else {
            candidate.push("index.htm");
        }
    }

    let canonical_target = match fs::canonicalize(&candidate) {
        Ok(path) => path,
        Err(err) if err.kind() == std::io::ErrorKind::NotFound => {
            return Err(PathResolutionError::NotFound);
        }
        Err(_) => return Err(PathResolutionError::Forbidden),
    };

    if !canonical_target.starts_with(canonical_root) {
        return Err(PathResolutionError::Forbidden);
    }
    if !canonical_target.is_file() {
        return Err(PathResolutionError::NotFound);
    }

    Ok(PathResolution::File(canonical_target))
}

fn parse_byte_range(range_header: Option<&str>, total_len: u64) -> Result<Option<(u64, u64)>, ()> {
    let Some(raw) = range_header else {
        return Ok(None);
    };
    let trimmed = raw.trim();
    let Some(spec) = trimmed.strip_prefix("bytes=") else {
        return Ok(None);
    };
    let first = spec.split(',').next().unwrap_or("").trim();
    let Some((start_s, end_s)) = first.split_once('-') else {
        return Err(());
    };
    if total_len == 0 {
        return Err(());
    }
    if start_s.is_empty() {
        let suffix_len: u64 = end_s.trim().parse().map_err(|_| ())?;
        if suffix_len == 0 {
            return Err(());
        }
        let start = total_len.saturating_sub(suffix_len);
        return Ok(Some((start, total_len - 1)));
    }
    let start: u64 = start_s.trim().parse().map_err(|_| ())?;
    if start >= total_len {
        return Err(());
    }
    let end = if end_s.trim().is_empty() {
        total_len - 1
    } else {
        let parsed_end: u64 = end_s.trim().parse().map_err(|_| ())?;
        if parsed_end < start {
            return Err(());
        }
        parsed_end.min(total_len - 1)
    };
    Ok(Some((start, end)))
}

fn percent_decode(input: &str) -> Option<String> {
    let bytes = input.as_bytes();
    let mut out = Vec::with_capacity(bytes.len());
    let mut i = 0;
    while i < bytes.len() {
        if bytes[i] == b'%' {
            if i + 2 >= bytes.len() {
                return None;
            }
            let hi = hex_nibble(bytes[i + 1])?;
            let lo = hex_nibble(bytes[i + 2])?;
            out.push((hi << 4) | lo);
            i += 3;
        } else {
            out.push(bytes[i]);
            i += 1;
        }
    }
    String::from_utf8(out).ok()
}

fn hex_nibble(b: u8) -> Option<u8> {
    match b {
        b'0'..=b'9' => Some(b - b'0'),
        b'a'..=b'f' => Some(b - b'a' + 10),
        b'A'..=b'F' => Some(b - b'A' + 10),
        _ => None,
    }
}

async fn handle_connection(
    mut stream: TcpStream,
    state: Arc<ServerState>,
    mut shutdown_rx: watch::Receiver<bool>,
) -> std::io::Result<()> {
    let mut buf = Vec::with_capacity(1024);
    let mut chunk = [0u8; 1024];

    let read_result = tokio::time::timeout(CONNECTION_READ_TIMEOUT, async {
        loop {
            let n = tokio::select! {
                _ = shutdown_rx.changed() => return Ok::<(), std::io::Error>(()),
                res = stream.read(&mut chunk) => res?,
            };
            if n == 0 {
                break;
            }
            buf.extend_from_slice(&chunk[..n]);
            if buf.windows(4).any(|w| w == b"\r\n\r\n") || buf.len() >= MAX_REQUEST_HEADER_BYTES {
                break;
            }
        }
        Ok::<(), std::io::Error>(())
    })
    .await;

    if read_result.is_err() || buf.is_empty() || *shutdown_rx.borrow() {
        return Ok(());
    }
    if buf.len() >= MAX_REQUEST_HEADER_BYTES && !buf.windows(4).any(|w| w == b"\r\n\r\n") {
        return write_simple_response(
            &mut stream,
            "431 Request Header Fields Too Large",
            "Request headers too large",
            false,
        )
        .await;
    }

    let request_text = String::from_utf8_lossy(&buf);
    let mut lines = request_text.lines();
    let Some(first_line) = lines.next() else {
        return write_simple_response(&mut stream, "400 Bad Request", "Empty request", false).await;
    };
    let mut parts = first_line.split_whitespace();
    let (Some(method), Some(target), Some(version)) = (parts.next(), parts.next(), parts.next())
    else {
        return write_simple_response(
            &mut stream,
            "400 Bad Request",
            "Malformed HTTP request line",
            false,
        )
        .await;
    };

    if !version.starts_with("HTTP/1.") {
        return write_simple_response(
            &mut stream,
            "505 HTTP Version Not Supported",
            "Only HTTP/1.x is supported",
            false,
        )
        .await;
    }

    let mut range_header: Option<String> = None;
    for header_line in lines {
        if header_line.trim().is_empty() {
            break;
        }
        if let Some((k, v)) = header_line.split_once(':')
            && k.trim().eq_ignore_ascii_case("range")
        {
            range_header = Some(v.trim().to_owned());
        }
    }

    let is_head = match method {
        "GET" => false,
        "HEAD" => true,
        _ => {
            return write_simple_response(
                &mut stream,
                "405 Method Not Allowed",
                "Method not allowed",
                false,
            )
            .await;
        }
    };

    let root = state.canonical_root.clone();
    let target_owned = target.to_owned();
    let resolved = tokio::task::spawn_blocking(move || {
        let res = resolve_safe_path(&root, &target_owned)?;
        match res {
            PathResolution::File(path) => {
                let len = fs::metadata(&path)
                    .map_err(|_| PathResolutionError::NotFound)?
                    .len();
                Ok((PathResolution::File(path), len))
            }
            PathResolution::Redirect(loc) => Ok((PathResolution::Redirect(loc), 0)),
        }
    })
    .await;

    let (file_path, file_len) = match resolved {
        Ok(Ok((PathResolution::File(path), len))) => (path, len),
        Ok(Ok((PathResolution::Redirect(location), _))) => {
            let header = format!(
                "HTTP/1.1 301 Moved Permanently\r\nLocation: {location}\r\nContent-Length: 0\r\nCache-Control: no-store\r\nConnection: close\r\n\r\n"
            );
            stream.write_all(header.as_bytes()).await?;
            return stream.flush().await;
        }
        Ok(Err(PathResolutionError::BadRequest)) => {
            return write_simple_response(&mut stream, "400 Bad Request", "Bad Request", is_head)
                .await;
        }
        Ok(Err(PathResolutionError::Forbidden)) => {
            return write_simple_response(&mut stream, "403 Forbidden", "Forbidden", is_head).await;
        }
        Ok(Err(PathResolutionError::NotFound)) => {
            return write_simple_response(&mut stream, "404 Not Found", "Not Found", is_head).await;
        }
        Err(_) => {
            return write_simple_response(
                &mut stream,
                "500 Internal Server Error",
                "Internal Server Error",
                is_head,
            )
            .await;
        }
    };

    if file_len > state.max_file_bytes {
        return write_simple_response(
            &mut stream,
            "413 Payload Too Large",
            "File exceeds local server size limit",
            is_head,
        )
        .await;
    }

    let range = match parse_byte_range(range_header.as_deref(), file_len) {
        Ok(r) => r,
        Err(()) => {
            let header = format!(
                "HTTP/1.1 416 Range Not Satisfiable\r\nContent-Range: bytes */{file_len}\r\nContent-Length: 0\r\nConnection: close\r\n\r\n"
            );
            stream.write_all(header.as_bytes()).await?;
            return stream.flush().await;
        }
    };

    let (status_line, start_offset, bytes_to_send, extra_range_header) = match range {
        Some((start, end)) => (
            "206 Partial Content",
            start,
            end - start + 1,
            format!("Content-Range: bytes {start}-{end}/{file_len}\r\n"),
        ),
        None => ("200 OK", 0, file_len, String::new()),
    };

    let mime = resolve_mime_type(&file_path);
    let header = format!(
        "HTTP/1.1 {status_line}\r\nContent-Type: {mime}\r\nContent-Length: {bytes_to_send}\r\nAccept-Ranges: bytes\r\n{extra_range_header}Cache-Control: no-store\r\nX-Content-Type-Options: nosniff\r\nConnection: close\r\n\r\n"
    );
    stream.write_all(header.as_bytes()).await?;

    if !is_head && bytes_to_send > 0 {
        stream_file(
            &mut stream,
            file_path,
            start_offset,
            bytes_to_send,
            &mut shutdown_rx,
        )
        .await?;
    }
    stream.flush().await
}

async fn stream_file(
    stream: &mut TcpStream,
    file_path: PathBuf,
    start_offset: u64,
    bytes_to_send: u64,
    shutdown_rx: &mut watch::Receiver<bool>,
) -> std::io::Result<()> {
    let (tx, mut rx) = mpsc::channel::<std::io::Result<Vec<u8>>>(STREAM_CHANNEL_CAPACITY);
    let reader = tokio::task::spawn_blocking(move || {
        let mut file = match File::open(&file_path) {
            Ok(f) => f,
            Err(e) => {
                let _ = tx.blocking_send(Err(e));
                return;
            }
        };
        if start_offset > 0
            && let Err(e) = file.seek(SeekFrom::Start(start_offset))
        {
            let _ = tx.blocking_send(Err(e));
            return;
        }
        let mut remaining = bytes_to_send;
        while remaining > 0 {
            let to_read = (remaining as usize).min(STREAM_CHUNK_BYTES);
            let mut buf = vec![0u8; to_read];
            match file.read(&mut buf) {
                Ok(0) => break,
                Ok(n) => {
                    buf.truncate(n);
                    remaining = remaining.saturating_sub(n as u64);
                    if tx.blocking_send(Ok(buf)).is_err() {
                        break;
                    }
                }
                Err(e) => {
                    let _ = tx.blocking_send(Err(e));
                    break;
                }
            }
        }
    });

    while let Some(item) = tokio::select! {
        _ = shutdown_rx.changed() => None,
        chunk = rx.recv() => chunk,
    } {
        let bytes = item?;
        stream.write_all(&bytes).await?;
    }
    drop(rx);
    let _ = reader.await;
    Ok(())
}

async fn write_simple_response(
    stream: &mut TcpStream,
    status: &str,
    message: &str,
    is_head: bool,
) -> std::io::Result<()> {
    let body = message.as_bytes();
    let header = format!(
        "HTTP/1.1 {status}\r\nContent-Type: text/plain; charset=utf-8\r\nContent-Length: {}\r\nAccept-Ranges: bytes\r\nCache-Control: no-store\r\nX-Content-Type-Options: nosniff\r\nConnection: close\r\n\r\n",
        body.len()
    );
    stream.write_all(header.as_bytes()).await?;
    if !is_head {
        stream.write_all(body).await?;
    }
    stream.flush().await
}

#[cfg(test)]
mod tests {
    use super::*;
    use tempfile::TempDir;

    async fn raw_http_request(port: u16, request: &str) -> String {
        let mut stream = TcpStream::connect(SocketAddr::from(([127, 0, 0, 1], port)))
            .await
            .expect("connect to local server");
        stream
            .write_all(request.as_bytes())
            .await
            .expect("write HTTP request");
        stream.flush().await.expect("flush request");

        let mut buf = Vec::new();
        stream
            .read_to_end(&mut buf)
            .await
            .expect("read HTTP response");
        String::from_utf8_lossy(&buf).into_owned()
    }

    #[tokio::test]
    async fn serves_html_file_and_relative_assets_unmodified() {
        let dir = TempDir::new().unwrap();
        let html = "<!doctype html><html><body><h1>Hello</h1></body></html>";
        fs::write(dir.path().join("index.html"), html).unwrap();
        fs::create_dir(dir.path().join("styles")).unwrap();
        fs::write(dir.path().join("styles/main.css"), "body { color: red; }").unwrap();

        let hub = LocalServerHub::new();
        let info = hub.start(&dir.path().join("index.html")).await.unwrap();
        assert!(info.url.starts_with("http://127.0.0.1:"));
        assert_eq!(
            info.last_url,
            format!("http://127.0.0.1:{}/index.html", info.port)
        );
        assert_eq!(info.root_dir, dir.path().to_string_lossy());

        let resp = raw_http_request(info.port, "GET / HTTP/1.1\r\nHost: 127.0.0.1\r\n\r\n").await;
        assert!(resp.starts_with("HTTP/1.1 200 OK\r\n"));
        assert!(resp.contains("Content-Type: text/html; charset=utf-8\r\n"));
        assert!(resp.contains("Cache-Control: no-store\r\n"));
        assert!(resp.ends_with(html));

        let css = raw_http_request(
            info.port,
            "GET /styles/main.css HTTP/1.1\r\nHost: 127.0.0.1\r\n\r\n",
        )
        .await;
        assert!(css.starts_with("HTTP/1.1 200 OK\r\n"));
        assert!(css.contains("Content-Type: text/css; charset=utf-8\r\n"));
        assert!(css.ends_with("body { color: red; }"));

        // Reusing the same folder returns the same port and updates last_url.
        fs::write(dir.path().join("about page.html"), "<p>About</p>").unwrap();
        let reused = hub
            .start(&dir.path().join("about page.html"))
            .await
            .unwrap();
        assert_eq!(reused.id, info.id);
        assert_eq!(reused.port, info.port);
        assert_eq!(
            reused.last_url,
            format!("http://127.0.0.1:{}/about%20page.html", info.port)
        );
        assert_eq!(hub.list().len(), 1);

        let spaced = raw_http_request(
            info.port,
            "GET /about%20page.html HTTP/1.1\r\nHost: 127.0.0.1\r\n\r\n",
        )
        .await;
        assert!(spaced.starts_with("HTTP/1.1 200 OK\r\n"));
        assert!(spaced.ends_with("<p>About</p>"));

        assert!(hub.stop(&info.id).await);
        assert!(hub.list().is_empty());
    }

    #[tokio::test]
    async fn redirects_subdirectories_and_supports_head_and_range() {
        let dir = TempDir::new().unwrap();
        fs::create_dir(dir.path().join("docs")).unwrap();
        fs::write(dir.path().join("docs/index.htm"), "0123456789").unwrap();

        let hub = LocalServerHub::new();
        let info = hub.start(dir.path()).await.unwrap();

        let redir = raw_http_request(
            info.port,
            "GET /docs?tab=1 HTTP/1.1\r\nHost: 127.0.0.1\r\n\r\n",
        )
        .await;
        assert!(redir.starts_with("HTTP/1.1 301 Moved Permanently\r\n"));
        assert!(redir.contains("Location: /docs/?tab=1\r\n"));

        let head =
            raw_http_request(info.port, "HEAD /docs/ HTTP/1.1\r\nHost: 127.0.0.1\r\n\r\n").await;
        assert!(head.starts_with("HTTP/1.1 200 OK\r\n"));
        assert!(head.contains("Content-Length: 10\r\n"));
        assert!(head.ends_with("\r\n\r\n"));

        let partial = raw_http_request(
            info.port,
            "GET /docs/index.htm HTTP/1.1\r\nHost: 127.0.0.1\r\nRange: bytes=2-5\r\n\r\n",
        )
        .await;
        assert!(partial.starts_with("HTTP/1.1 206 Partial Content\r\n"));
        assert!(partial.contains("Content-Range: bytes 2-5/10\r\n"));
        assert!(partial.ends_with("2345"));

        let invalid_range = raw_http_request(
            info.port,
            "GET /docs/index.htm HTTP/1.1\r\nHost: 127.0.0.1\r\nRange: bytes=50-60\r\n\r\n",
        )
        .await;
        assert!(invalid_range.starts_with("HTTP/1.1 416 Range Not Satisfiable\r\n"));

        hub.stop_all().await;
    }

    #[tokio::test]
    async fn blocks_traversal_non_get_methods_and_symlink_escapes() {
        let outer = TempDir::new().unwrap();
        let root = outer.path().join("site");
        fs::create_dir(&root).unwrap();
        fs::write(outer.path().join("secret.txt"), "top-secret").unwrap();
        fs::write(root.join("index.html"), "ok").unwrap();

        #[cfg(unix)]
        std::os::unix::fs::symlink(outer.path().join("secret.txt"), root.join("leak.txt")).unwrap();

        let hub = LocalServerHub::new();
        let info = hub.start(&root).await.unwrap();

        let trav = raw_http_request(
            info.port,
            "GET /../secret.txt HTTP/1.1\r\nHost: 127.0.0.1\r\n\r\n",
        )
        .await;
        assert!(trav.starts_with("HTTP/1.1 403 Forbidden\r\n"));

        let encoded_trav = raw_http_request(
            info.port,
            "GET /%2e%2e/secret.txt HTTP/1.1\r\nHost: 127.0.0.1\r\n\r\n",
        )
        .await;
        assert!(encoded_trav.starts_with("HTTP/1.1 403 Forbidden\r\n"));

        #[cfg(unix)]
        {
            let leak = raw_http_request(
                info.port,
                "GET /leak.txt HTTP/1.1\r\nHost: 127.0.0.1\r\n\r\n",
            )
            .await;
            assert!(leak.starts_with("HTTP/1.1 403 Forbidden\r\n"));
        }

        let post = raw_http_request(
            info.port,
            "POST /index.html HTTP/1.1\r\nHost: 127.0.0.1\r\n\r\n",
        )
        .await;
        assert!(post.starts_with("HTTP/1.1 405 Method Not Allowed\r\n"));

        hub.stop_all().await;
    }

    #[tokio::test]
    async fn enforces_max_servers_limit() {
        let hub = LocalServerHub::new();
        let mut dirs = Vec::new();
        for _ in 0..=MAX_SERVERS {
            dirs.push(TempDir::new().unwrap());
        }
        for dir in &dirs[..MAX_SERVERS] {
            hub.start(dir.path()).await.unwrap();
        }
        let err = hub.start(dirs[MAX_SERVERS].path()).await.unwrap_err();
        assert_eq!(err.code, FsErrorCode::TooMany);
        hub.stop_all().await;
        assert!(hub.list().is_empty());
    }

    #[test]
    fn rejects_non_loopback_urls() {
        let err = open_loopback_url("https://example.com").unwrap_err();
        assert_eq!(err.code, FsErrorCode::InvalidUrl);
        let err = open_loopback_url("http://127.0.0.1:8080/\r\n").unwrap_err();
        assert_eq!(err.code, FsErrorCode::InvalidUrl);
    }
}
