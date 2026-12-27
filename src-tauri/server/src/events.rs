//! `GET /api/events?client=<id>&after=<seq>`: the event stream of a page (see [`crate::clients`]).
//!
//! ```text
//! data: {"seq":1,"channel":4,"data":…}   one event
//! : ping                                 every 15 s: a proxy closes no quiet stream, and the
//!                                        page notices when nothing comes any more
//! event: reset                           events are missing – the page loads itself again
//! ```
//!
//! `known=1`: the page had a stream before. `once=1`: only what there is now (a page in the
//! background).

use crate::api::refused;
use crate::clients::{Client, Next, valid_id};
use crate::server::Server;
use axum::body::{Body, Bytes};
use axum::extract::{Query, State};
use axum::http::{StatusCode, header};
use axum::response::{IntoResponse, Response};
use futures_core::Stream;
use serde::Deserialize;
use std::convert::Infallible;
use std::pin::Pin;
use std::sync::Arc;
use std::task::{Context, Poll};
use std::time::Duration;
use tokio::sync::mpsc;

pub const PING: Duration = Duration::from_secs(15);
const RESET: &str = "event: reset\ndata: {}\n\n";

#[derive(Deserialize)]
pub struct Params {
    client: String,
    #[serde(default)]
    after: u64,
    #[serde(default)]
    known: u8,
    #[serde(default)]
    once: u8,
}

struct Portions(mpsc::Receiver<Bytes>);

impl Stream for Portions {
    type Item = Result<Bytes, Infallible>;
    fn poll_next(mut self: Pin<&mut Self>, cx: &mut Context<'_>) -> Poll<Option<Self::Item>> {
        self.0.poll_recv(cx).map(|b| b.map(Ok))
    }
}

pub async fn events(State(server): State<Arc<Server>>, Query(p): Query<Params>) -> Response {
    if !valid_id(&p.client) {
        return refused(StatusCode::BAD_REQUEST, "invalid_request", "no page id");
    }
    let client = server.enter(&p.client);
    let (tx, rx) = mpsc::channel(1);
    match client.open(p.after, p.known == 1, p.once == 1) {
        Some(stream) => {
            tokio::spawn(feed(client, stream, tx, p.once == 1));
        }
        None => {
            // the page's subscriptions are unknown here as well: it starts over
            let _ = tx.try_send(Bytes::from_static(RESET.as_bytes()));
        }
    }
    (
        [
            (header::CONTENT_TYPE, "text/event-stream"),
            (header::CACHE_CONTROL, "no-store"),
            // nginx would collect the events otherwise
            (header::HeaderName::from_static("x-accel-buffering"), "no"),
        ],
        Body::from_stream(Portions(rx)),
    )
        .into_response()
}

async fn feed(client: Arc<Client>, stream: u64, tx: mpsc::Sender<Bytes>, once: bool) {
    // the headers go out at once
    let mut portion = Some(Bytes::from_static(b": hello\n\n"));
    loop {
        if let Some(p) = portion.take()
            && tx.send(p).await.is_err()
        {
            break;
        }
        match client.next(stream) {
            Next::Events(text) => portion = Some(text.into()),
            Next::Lost => {
                let _ = tx.send(Bytes::from_static(RESET.as_bytes())).await;
                break;
            }
            Next::Over => {
                // the wake-up may have been meant for the stream that took over
                client.wake.notify_one();
                break;
            }
            Next::Wait if once => break,
            Next::Wait => {
                tokio::select! {
                    woken = tokio::time::timeout(PING, client.wake.notified()) => {
                        if woken.is_err() {
                            portion = Some(Bytes::from_static(b": ping\n\n"));
                        }
                    }
                    () = tx.closed() => break,
                }
            }
        }
    }
    client.closed(stream);
}
