//! The open pages (design 089 E2). A page has an id of its own (header `x-fnf-client`) and one
//! event stream, `GET /api/events`: where the desktop app hands a `Channel` to a command, a page
//! sends `"__CHANNEL__:<n>"`, and what the command reports arrives in that stream as
//! `{"seq":…,"channel":n,"data":…}`.
//!
//! A stream that breaks (a laptop sleeps, Wi-Fi) is taken up again with `after=<seq>`: what was
//! sent meanwhile is kept. When that is no longer possible – too long, too much, the server was
//! restarted – the page gets `event: reset` and loads itself again. Jobs do not care: they run
//! whether a page is open or not.
//!
//! A page in the background has no stream: it asks every now and then for what there is
//! (`once=1`). A browser opens six connections to a server at most, for all its tabs together.
//!
//! Whoever reports never waits for a page: events are put into a bounded buffer.

use crate::store::Seen;
use fnf_lib::app::CleanScanState;
use fnf_lib::preview::ImageTokens;
use serde::Serialize;
use std::collections::{HashMap, VecDeque};
use std::path::PathBuf;
use std::sync::{Arc, Mutex, MutexGuard};
use std::time::{Duration, Instant};
use tokio::sync::Notify;

/// Pages kept at once; the one not heard of for the longest time goes first.
pub const MAX_CLIENTS: usize = 64;
/// A page without a stream is forgotten after this time.
pub const FORGET_AFTER: Duration = Duration::from_secs(600);
/// Events already sent are kept up to this size, for a stream that breaks.
const KEEP_SENT: usize = 2 << 20;
/// Events waiting for a page that reads …
const MAX_WAITING: usize = 48 << 20;
/// … and for one that does not.
const MAX_AWAY: usize = 4 << 20;
/// Bytes handed to the connection at once.
const PORTION: usize = 256 << 10;

fn lock<T>(m: &Mutex<T>) -> MutexGuard<'_, T> {
    m.lock().unwrap_or_else(|e| e.into_inner())
}

struct Buffer {
    /// Sequence number of `items[0]`; the first event is 1.
    first: u64,
    items: VecDeque<Arc<str>>,
    bytes: usize,
    /// The last event given to a stream.
    sent: u64,
    /// The current stream; a new one ends the one before.
    stream: u64,
    open: bool,
    /// Fetched now and then instead of streamed: more may wait than for a page that is gone.
    polled: bool,
    last_seen: Instant,
}

/// What a stream gets next.
pub enum Next {
    Events(String),
    /// Nothing at the moment.
    Wait,
    /// Events are missing: the page starts over.
    Lost,
    /// Another stream took over, or the page was forgotten.
    Over,
}

pub struct Client {
    pub id: String,
    buffer: Mutex<Buffer>,
    pub wake: Notify,
    /// Images of this page's viewer and quick view: slots have the same name in every page.
    pub tokens: ImageTokens,
    pub scans: CleanScanState,
    pub overviews: Mutex<Vec<String>>,
    /// Channels of the job and the watch events.
    pub jobs: Mutex<Option<u32>>,
    pub watch: Mutex<Option<u32>>,
    /// Folders shown in its panels.
    pub dirs: Mutex<Vec<PathBuf>>,
    /// The files of `/config` as this page last loaded or stored them (see [`crate::store`]).
    pub files: Seen,
}

impl Client {
    fn new(id: &str) -> Self {
        Self {
            id: id.to_owned(),
            buffer: Mutex::new(Buffer {
                first: 1,
                items: VecDeque::new(),
                bytes: 0,
                sent: 0,
                stream: 0,
                open: false,
                polled: false,
                last_seen: Instant::now(),
            }),
            wake: Notify::new(),
            tokens: ImageTokens::default(),
            scans: CleanScanState::default(),
            overviews: Mutex::default(),
            jobs: Mutex::default(),
            watch: Mutex::default(),
            dirs: Mutex::default(),
            files: Seen::default(),
        }
    }

    pub fn send<T: Serialize>(&self, channel: u32, value: &T) {
        if let Ok(json) = serde_json::to_string(value) {
            self.push(channel, &json);
        }
    }

    pub fn push(&self, channel: u32, json: &str) {
        {
            let mut b = lock(&self.buffer);
            let seq = b.first + b.items.len() as u64;
            // serde writes no line breaks: one event is one `data:` line
            let event: Arc<str> =
                format!("data: {{\"seq\":{seq},\"channel\":{channel},\"data\":{json}}}\n\n").into();
            b.bytes += event.len();
            b.items.push_back(event);
            b.trim();
        }
        self.wake.notify_one();
    }

    /// Starts a stream behind event `after`; `None` = events are missing. `known`: the page had
    /// a stream before – if this server never gave it one, it was another process, and what the
    /// page subscribed to went with it. `once`: a page in the background.
    pub fn open(&self, after: u64, known: bool, once: bool) -> Option<u64> {
        let mut b = lock(&self.buffer);
        let next = b.first + b.items.len() as u64;
        if after + 1 < b.first || after >= next || (known && b.stream == 0) {
            return None;
        }
        b.polled = once;
        b.sent = after;
        b.stream += 1;
        b.open = true;
        let stream = b.stream;
        drop(b);
        // the stream before notices that it is over
        self.wake.notify_waiters();
        Some(stream)
    }

    pub fn next(&self, stream: u64) -> Next {
        let mut b = lock(&self.buffer);
        if b.stream != stream || !b.open {
            return Next::Over;
        }
        b.last_seen = Instant::now();
        if b.sent + 1 < b.first {
            return Next::Lost;
        }
        let skip = (b.sent + 1 - b.first) as usize;
        let mut out = String::new();
        let mut taken = 0;
        for event in b.items.iter().skip(skip) {
            if taken > 0 && out.len() + event.len() > PORTION {
                break;
            }
            out.push_str(event);
            taken += 1;
        }
        if taken == 0 {
            return Next::Wait;
        }
        b.sent += taken;
        b.trim();
        Next::Events(out)
    }

    /// The connection of `stream` is gone.
    pub fn closed(&self, stream: u64) {
        let mut b = lock(&self.buffer);
        if b.stream == stream {
            b.open = false;
            b.last_seen = Instant::now();
        }
    }

    fn end(&self) {
        lock(&self.buffer).open = false;
        self.wake.notify_waiters();
        self.wake.notify_one();
    }

    fn away_since(&self) -> Option<Instant> {
        let b = lock(&self.buffer);
        (!b.open).then_some(b.last_seen)
    }
}

impl Buffer {
    fn trim(&mut self) {
        let max = if self.open || self.polled {
            MAX_WAITING
        } else {
            MAX_AWAY
        };
        while let Some(oldest) = self.items.front() {
            let sent = self.first <= self.sent;
            // an event nobody has read goes only when there is too much: the page is told
            if self.bytes <= if sent { KEEP_SENT } else { max } {
                return;
            }
            self.bytes -= oldest.len();
            self.items.pop_front();
            self.first += 1;
        }
    }
}

/// `x-fnf-client`: made by the page at random.
pub fn valid_id(id: &str) -> bool {
    (16..=64).contains(&id.len()) && id.bytes().all(|b| b.is_ascii_alphanumeric() || b == b'-')
}

#[derive(Default)]
pub struct Clients {
    map: Mutex<HashMap<String, Arc<Client>>>,
}

impl Clients {
    pub fn all(&self) -> Vec<Arc<Client>> {
        lock(&self.map).values().cloned().collect()
    }

    /// The page `id`, new if it is not known; also the ones that had to go for it.
    pub fn enter(&self, id: &str) -> (Arc<Client>, Vec<Arc<Client>>) {
        let mut map = lock(&self.map);
        if let Some(c) = map.get(id) {
            let c = c.clone();
            lock(&c.buffer).last_seen = Instant::now();
            return (c, Vec::new());
        }
        let mut gone = Vec::new();
        while map.len() >= MAX_CLIENTS {
            // one without a stream first, then the one that was quiet the longest
            let oldest = map
                .values()
                .min_by_key(|c| {
                    let b = lock(&c.buffer);
                    (b.open, b.last_seen)
                })
                .map(|c| c.id.clone());
            let Some(c) = oldest.and_then(|id| map.remove(&id)) else {
                break;
            };
            c.end();
            gone.push(c);
        }
        let c = Arc::new(Client::new(id));
        map.insert(id.to_owned(), c.clone());
        (c, gone)
    }

    /// Removes the pages that were closed; returns them.
    pub fn sweep(&self, now: Instant) -> Vec<Arc<Client>> {
        let mut map = lock(&self.map);
        let old: Vec<String> = map
            .values()
            .filter(|c| {
                c.away_since()
                    .is_some_and(|t| now.saturating_duration_since(t) >= FORGET_AFTER)
            })
            .map(|c| c.id.clone())
            .collect();
        old.iter().filter_map(|id| map.remove(id)).collect()
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn id(n: usize) -> String {
        format!("page-0000000000-{n}")
    }

    fn read(c: &Client, stream: u64) -> String {
        match c.next(stream) {
            Next::Events(s) => s,
            Next::Wait => "wait".into(),
            Next::Lost => "lost".into(),
            Next::Over => "over".into(),
        }
    }

    #[test]
    fn a_broken_stream_goes_on_where_it_stopped() {
        let clients = Clients::default();
        let (c, _) = clients.enter(&id(1));
        // events from before the stream wait for it
        c.send(3, &"ä\n\"x\"");
        let one = c.open(0, false, false).unwrap();
        assert_eq!(
            read(&c, one),
            "data: {\"seq\":1,\"channel\":3,\"data\":\"ä\\n\\\"x\\\"\"}\n\n"
        );
        assert_eq!(read(&c, one), "wait");
        c.push(3, "2");
        c.push(4, "3");
        assert_eq!(read(&c, one).matches("data:").count(), 2);
        // the page got only the first: nothing is missing
        let two = c.open(1, false, false).unwrap();
        assert_eq!(read(&c, one), "over");
        assert!(read(&c, two).starts_with("data: {\"seq\":2,"));
        c.closed(one);
        assert_eq!(
            read(&c, two),
            "wait",
            "the end of the old one changes nothing"
        );
        // a number from the future: another server gave it
        assert!(c.open(4, false, false).is_none());
        assert!(clients.enter(&id(2)).0.open(1, false, false).is_none());
    }

    #[test]
    fn the_buffer_is_bounded() {
        let (c, _) = Clients::default().enter(&id(1));
        let big = format!("\"{}\"", "x".repeat(1 << 20));
        let stream = c.open(0, false, false).unwrap();
        (0..8).for_each(|_| c.push(1, &big));
        // read in portions, one event at least
        (0..8).for_each(|_| assert_eq!(read(&c, stream).matches("data:").count(), 1));
        assert_eq!(read(&c, stream), "wait");
        assert!(lock(&c.buffer).bytes <= KEEP_SENT);
        assert!(c.open(2, false, false).is_none(), "too far back");
        let stream = c.open(8, false, false).unwrap();
        c.closed(stream);
        (0..8).for_each(|_| c.push(1, &big));
        assert!(lock(&c.buffer).bytes <= MAX_AWAY);
        assert!(
            c.open(8, false, false).is_none(),
            "too much while nobody read"
        );
        // a page that reads too slowly is told
        let (c, _) = Clients::default().enter(&id(2));
        let stream = c.open(0, false, false).unwrap();
        (0..60).for_each(|_| c.push(1, &big));
        assert_eq!(read(&c, stream), "lost");
    }

    #[test]
    fn closed_pages_are_forgotten() {
        let clients = Clients::default();
        let (open, _) = clients.enter(&id(0));
        let stream = open.open(0, false, false).unwrap();
        clients.enter(&id(1));
        assert!(clients.sweep(Instant::now()).is_empty());
        let later = Instant::now() + FORGET_AFTER;
        assert_eq!(clients.sweep(later)[0].id, id(1));
        // full: those without a stream go first
        let gone: Vec<String> = (1..=MAX_CLIENTS)
            .flat_map(|n| clients.enter(&id(n)).1)
            .map(|c| c.id.clone())
            .collect();
        assert_eq!(gone, [id(1)]);
        assert_eq!(clients.all().len(), MAX_CLIENTS);
        assert_eq!(read(&open, stream), "wait");
        assert!(valid_id(&id(1)));
        for bad in ["", "short", "page-0000000000/1", &"x".repeat(65)] {
            assert!(!valid_id(bad), "{bad}");
        }
    }
}
