//! Images and downloads: `/preview/<token>` and `/thumb/<id>.<index>.<step>` – what the desktop
//! app serves over the schemes `fnfpreview` and `fnfthumb` – and `/download/<token>`, which takes
//! the place of "open with the default app". No address names a path: a command made the token
//! after it had checked the file.

use crate::server::Server;
use axum::body::Body;
use axum::extract::{Path as UrlPath, State};
use axum::http::{HeaderValue, StatusCode, header};
use axum::response::{IntoResponse, Response};
use fnf_lib::access::{self, Follow};
use fnf_lib::app::{ImageReply, preview_reply, thumb_reply};
use fnf_lib::error::{FsError, FsErrorCode};
use futures_core::Stream;
use percent_encoding::{AsciiSet, NON_ALPHANUMERIC, utf8_percent_encode};
use std::collections::VecDeque;
use std::path::{Path, PathBuf};
use std::pin::Pin;
use std::sync::{Arc, Mutex};
use std::task::{Context, Poll};
use std::time::{Duration, Instant};
use tokio_util::io::ReaderStream;

/// A download starts within this time after the click.
const TOKEN_LIFE: Duration = Duration::from_secs(120);
const MAX_TOKENS: usize = 256;

fn image(reply: ImageReply) -> Response {
    let mut r = Response::builder().status(reply.status);
    for (name, value) in reply.headers {
        r = r.header(name, value);
    }
    r.body(Body::from(reply.body))
        .unwrap_or_else(|_| StatusCode::INTERNAL_SERVER_ERROR.into_response())
}

pub async fn preview(State(s): State<Arc<Server>>, UrlPath(token): UrlPath<String>) -> Response {
    let Some(slot) = s.image_slots.try_acquire() else {
        return image(ImageReply::busy());
    };
    let made = tokio::task::spawn_blocking(move || {
        let _slot = slot;
        // the page whose token it is; thumbnails of the duplicate search belong to nobody
        let clients = s.clients.all();
        let owner = clients.iter().find(|c| c.tokens.resolve(&token).is_some());
        let none = fnf_lib::preview::ImageTokens::default();
        preview_reply(owner.map_or(&none, |c| &c.tokens), &token)
    })
    .await;
    made.map_or_else(|_| StatusCode::INTERNAL_SERVER_ERROR.into_response(), image)
}

pub async fn thumb(UrlPath(name): UrlPath<String>) -> Response {
    let (tx, rx) = tokio::sync::oneshot::channel();
    fnf_lib::image_overview::request(&name, move |answer| {
        let _ = tx.send(thumb_reply(&answer));
    });
    rx.await
        .map_or_else(|_| StatusCode::INTERNAL_SERVER_ERROR.into_response(), image)
}

// ---- downloads ----

struct Issued {
    token: String,
    /// What to read: the file itself, or for an entry of an archive its unpacked copy in our
    /// own folder.
    file: PathBuf,
    /// The name the browser saves it under.
    name: String,
    at: Instant,
}

#[derive(Default)]
pub struct Downloads {
    issued: Mutex<VecDeque<Issued>>,
}

impl Downloads {
    /// A token for `path`, a file or an entry in an archive.
    pub fn issue(&self, path: &Path, slot: &str) -> Result<String, FsError> {
        access::check(path, Follow::Yes)?;
        let inside =
            std::fs::symlink_metadata(path).is_err() && fnf_lib::archive::resolve(path).is_some();
        let file = if inside {
            fnf_lib::archive::view::for_preview(path, Some(slot))?
        } else {
            path.to_path_buf()
        };
        let meta = std::fs::metadata(&file).map_err(|e| FsError::from_io(&e, path))?;
        if !meta.is_file() {
            // a folder – or a pipe or device that would block for ever
            return Err(FsError::new(
                FsErrorCode::NotAFile,
                "Only files can be downloaded",
                Some(path),
            ));
        }
        let token = fnf_lib::preview::random_token(0);
        let mut issued = self.issued.lock().unwrap_or_else(|e| e.into_inner());
        issued.retain(|i| i.at.elapsed() < TOKEN_LIFE);
        if issued.len() >= MAX_TOKENS {
            issued.pop_front();
        }
        issued.push_back(Issued {
            token: token.clone(),
            file,
            name: path
                .file_name()
                .map_or_else(|| "file".into(), |n| n.to_string_lossy().into_owned()),
            at: Instant::now(),
        });
        Ok(token)
    }

    fn find(&self, token: &str) -> Option<(PathBuf, String)> {
        let issued = self.issued.lock().unwrap_or_else(|e| e.into_inner());
        issued
            .iter()
            .find(|i| i.token == token && i.at.elapsed() < TOKEN_LIFE)
            .map(|i| (i.file.clone(), i.name.clone()))
    }
}

/// RFC 5987: what may stand in `filename*` as it is.
const ATTR_CHAR: &AsciiSet = &NON_ALPHANUMERIC
    .remove(b'!')
    .remove(b'#')
    .remove(b'$')
    .remove(b'&')
    .remove(b'+')
    .remove(b'-')
    .remove(b'.')
    .remove(b'^')
    .remove(b'_')
    .remove(b'`')
    .remove(b'|')
    .remove(b'~');

/// `attachment` with the name twice: plain for old programs, exact for browsers.
pub fn content_disposition(name: &str) -> String {
    let ascii: String = name
        .chars()
        .map(|c| match c {
            '"' | '\\' | '/' | ';' | '%' => '_',
            c if c.is_ascii() && !c.is_ascii_control() => c,
            _ => '_',
        })
        .collect();
    format!(
        "attachment; filename=\"{ascii}\"; filename*=UTF-8''{}",
        utf8_percent_encode(name, ATTR_CHAR)
    )
}

/// Holds the place among the downloads until the body was sent or the browser left.
struct Held<S> {
    stream: S,
    _permit: tokio::sync::OwnedSemaphorePermit,
}

impl<S: Stream + Unpin> Stream for Held<S> {
    type Item = S::Item;
    fn poll_next(mut self: Pin<&mut Self>, cx: &mut Context<'_>) -> Poll<Option<Self::Item>> {
        Pin::new(&mut self.stream).poll_next(cx)
    }
}

/// Always `application/octet-stream` and `attachment`: a file with HTML inside is never shown
/// in our origin.
pub async fn download(State(s): State<Arc<Server>>, UrlPath(token): UrlPath<String>) -> Response {
    let Some((path, name)) = s.downloads.find(&token) else {
        return (StatusCode::NOT_FOUND, "This download is no longer valid.\n").into_response();
    };
    let Ok(permit) = s.download_places.clone().try_acquire_owned() else {
        return StatusCode::SERVICE_UNAVAILABLE.into_response();
    };
    let opened = tokio::task::spawn_blocking(move || {
        // the address was made up to two minutes ago
        access::check_again(&path)?;
        let file = std::fs::File::open(&path)?;
        let meta = file.metadata()?;
        if !meta.is_file() {
            return Err(std::io::ErrorKind::InvalidInput.into());
        }
        Ok::<_, std::io::Error>((file, meta.len()))
    })
    .await;
    let (file, len) = match opened {
        Ok(Ok(found)) => found,
        Ok(Err(e))
            if matches!(
                e.kind(),
                std::io::ErrorKind::NotFound | std::io::ErrorKind::PermissionDenied
            ) =>
        {
            return StatusCode::NOT_FOUND.into_response();
        }
        _ => return StatusCode::INTERNAL_SERVER_ERROR.into_response(),
    };
    let stream = ReaderStream::with_capacity(tokio::fs::File::from_std(file), 256 << 10);
    let disposition = HeaderValue::from_str(&content_disposition(&name))
        .unwrap_or_else(|_| HeaderValue::from_static("attachment"));
    Response::builder()
        .header(header::CONTENT_TYPE, "application/octet-stream")
        .header(header::CONTENT_LENGTH, len)
        .header(header::CONTENT_DISPOSITION, disposition)
        .header(header::CACHE_CONTROL, "no-store")
        .body(Body::from_stream(Held {
            stream,
            _permit: permit,
        }))
        .unwrap_or_else(|_| StatusCode::INTERNAL_SERVER_ERROR.into_response())
}
