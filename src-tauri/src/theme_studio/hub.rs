//! Forwards the messages between the two windows and keeps the little that Rust must
//! know (design 084 E3/E7/E21): are there unsaved changes, is a close question open,
//! was a quit held back, does the studio have the keyboard focus.

use super::messages::{HostMsg, RelayEvent, StudioMsg, check_host, check_studio};
use crate::error::FsError;
use std::sync::{Arc, Mutex, MutexGuard};

/// A window's channel. `false`: sending failed – note that a real channel does not
/// report a page that is gone.
pub trait Sink: Send + Sync {
    fn send(&self, event: &RelayEvent) -> bool;
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Side {
    Main,
    Studio,
}

#[derive(Default)]
struct State {
    main: Option<Arc<dyn Sink>>,
    studio: Option<Arc<dyn Sink>>,
    dirty: bool,
    /// The studio was asked and has not answered yet.
    asking: bool,
    /// The open question holds back a quit.
    quit: bool,
    focused: bool,
}

#[derive(Default)]
pub struct Hub {
    state: Mutex<State>,
}

impl Hub {
    fn lock(&self) -> MutexGuard<'_, State> {
        self.state.lock().unwrap_or_else(|e| e.into_inner())
    }

    /// Connects a window (again). `true`: the other side is there – it hears `PeerReady`.
    pub fn subscribe(&self, side: Side, sink: Arc<dyn Sink>) -> bool {
        let (peer, focused) = {
            let mut s = self.lock();
            let peer = match side {
                Side::Main => {
                    s.main = Some(sink.clone());
                    s.studio.clone()
                }
                Side::Studio => {
                    s.studio = Some(sink.clone());
                    // a new (or reloaded) page holds no draft yet and answers no old question
                    s.dirty = false;
                    s.asking = false;
                    s.quit = false;
                    s.main.clone()
                }
            };
            (peer, s.focused)
        };
        if side == Side::Main && focused {
            sink.send(&RelayEvent::StudioFocus { focused: true });
        }
        match peer {
            Some(p) => {
                p.send(&RelayEvent::PeerReady {});
                true
            }
            None => false,
        }
    }

    /// Checks and forwards; without a peer the message is dropped (the windows start
    /// over with `init` → `draft` when both are there). Sent outside of the lock: the
    /// facade waits for each call, so the order is the caller's.
    pub fn from_studio(&self, msg: StudioMsg) -> Result<(), FsError> {
        check_studio(&msg)?;
        let main = {
            let mut s = self.lock();
            match &msg {
                StudioMsg::Draft { dirty, .. } | StudioMsg::Patch { dirty, .. } => {
                    s.dirty = *dirty;
                    if !dirty {
                        // undone or saved: an open question is settled
                        s.asking = false;
                        s.quit = false;
                    }
                }
                // the studio closes now; a quit that waits goes on after that
                StudioMsg::End {} => s.dirty = false,
                StudioMsg::KeepOpen {} => {
                    s.asking = false;
                    s.quit = false;
                    return Ok(());
                }
                _ => {}
            }
            s.main.clone()
        };
        if let Some(main) = main {
            main.send(&RelayEvent::Studio { msg });
        }
        Ok(())
    }

    pub fn from_host(&self, msg: HostMsg) -> Result<(), FsError> {
        check_host(&msg)?;
        let studio = self.lock().studio.clone();
        if let Some(studio) = studio {
            studio.send(&RelayEvent::Host { msg });
        }
        Ok(())
    }

    /// The studio window is gone. A quit that waited for it stays noted until
    /// [`take_quit`](Self::take_quit) or the next studio.
    pub fn studio_closed(&self) {
        let main = {
            let mut s = self.lock();
            s.studio = None;
            s.dirty = false;
            s.asking = false;
            s.focused = false;
            s.main.clone()
        };
        if let Some(main) = main {
            main.send(&RelayEvent::PeerClosed {});
        }
    }

    /// Closing must wait for the user's answer in the studio. While a question is open
    /// this is `false`: the second attempt always goes through.
    pub fn must_ask(&self) -> bool {
        let s = self.lock();
        s.studio.is_some() && s.dirty && !s.asking
    }

    /// Asks the studio; `false` = it cannot be asked, do not hold anything back.
    pub fn request_close(&self, quit: bool) -> bool {
        let studio = {
            let mut s = self.lock();
            let Some(studio) = s.studio.clone() else {
                return false;
            };
            // before sending: the answer may come at once
            s.asking = true;
            s.quit = quit;
            studio
        };
        if studio.send(&RelayEvent::CloseRequested { quit }) {
            return true;
        }
        let mut s = self.lock();
        s.asking = false;
        s.quit = false;
        false
    }

    /// Was a quit held back by the question? (Once.)
    pub fn take_quit(&self) -> bool {
        std::mem::take(&mut self.lock().quit)
    }

    pub fn studio_focus(&self, focused: bool) {
        let main = {
            let mut s = self.lock();
            if s.focused == focused {
                return;
            }
            s.focused = focused;
            s.main.clone()
        };
        if let Some(main) = main {
            main.send(&RelayEvent::StudioFocus { focused });
        }
    }

    pub fn studio_focused(&self) -> bool {
        self.lock().focused
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::error::FsErrorCode;
    use crate::theme_studio::messages::PickMode;
    use std::collections::BTreeMap;

    #[derive(Default)]
    struct Heard {
        events: Mutex<Vec<RelayEvent>>,
        dead: bool,
    }

    impl Heard {
        fn take(&self) -> Vec<RelayEvent> {
            std::mem::take(&mut *self.events.lock().unwrap())
        }
    }

    impl Sink for Heard {
        fn send(&self, event: &RelayEvent) -> bool {
            self.events.lock().unwrap().push(event.clone());
            !self.dead
        }
    }

    fn connected() -> (Hub, Arc<Heard>, Arc<Heard>) {
        let (hub, main, studio) = (
            Hub::default(),
            Arc::<Heard>::default(),
            Arc::<Heard>::default(),
        );
        hub.subscribe(Side::Main, main.clone());
        hub.subscribe(Side::Studio, studio.clone());
        main.take();
        studio.take();
        (hub, main, studio)
    }

    fn patch(dirty: bool) -> StudioMsg {
        StudioMsg::Patch {
            tokens: BTreeMap::from([("--color-bg".to_string(), "#fff".to_string())]),
            dirty,
        }
    }

    fn pick(delay_ms: u32) -> StudioMsg {
        StudioMsg::Pick {
            mode: PickMode::Token,
            delay_ms,
        }
    }

    fn language(l: &str) -> HostMsg {
        HostMsg::Language { language: l.into() }
    }

    #[test]
    fn peer_ready_goes_to_the_other_side() {
        for (first, second) in [(Side::Main, Side::Studio), (Side::Studio, Side::Main)] {
            let (hub, a, b) = (
                Hub::default(),
                Arc::<Heard>::default(),
                Arc::<Heard>::default(),
            );
            assert!(!hub.subscribe(first, a.clone()));
            assert!(a.take().is_empty());
            assert!(hub.subscribe(second, b.clone()));
            assert_eq!(a.take(), [RelayEvent::PeerReady {}]);
            assert!(b.take().is_empty());
        }
    }

    #[test]
    fn forwards_in_order() {
        let (hub, main, studio) = connected();
        hub.from_studio(patch(true)).unwrap();
        hub.from_studio(pick(5)).unwrap();
        hub.from_host(language("de")).unwrap();
        assert_eq!(
            main.take(),
            [
                RelayEvent::Studio { msg: patch(true) },
                RelayEvent::Studio { msg: pick(5) }
            ]
        );
        assert_eq!(
            studio.take(),
            [RelayEvent::Host {
                msg: language("de")
            }]
        );
    }

    #[test]
    fn drops_messages_without_a_peer() {
        let hub = Hub::default();
        hub.from_studio(patch(true)).unwrap();
        hub.from_host(language("de")).unwrap();
        // nothing is queued for whoever comes later
        let main = Arc::<Heard>::default();
        hub.subscribe(Side::Main, main.clone());
        assert!(main.take().is_empty());
    }

    #[test]
    fn rejects_invalid_messages() {
        let (hub, main, studio) = connected();
        let e = hub.from_studio(pick(10_001)).unwrap_err();
        assert_eq!(e.code, FsErrorCode::InvalidMessage);
        let e = hub.from_host(language("xx")).unwrap_err();
        assert_eq!(e.code, FsErrorCode::InvalidMessage);
        assert!(main.take().is_empty() && studio.take().is_empty());
    }

    #[test]
    fn tracks_dirty_from_draft_and_patch() {
        let (hub, ..) = connected();
        assert!(!hub.must_ask());
        hub.from_studio(patch(true)).unwrap();
        assert!(hub.must_ask());
        hub.from_studio(StudioMsg::Draft {
            name: "n".into(),
            dark: false,
            tokens: BTreeMap::new(),
            dirty: false,
        })
        .unwrap();
        assert!(!hub.must_ask());
        hub.from_studio(patch(true)).unwrap();
        hub.from_studio(StudioMsg::End {}).unwrap();
        assert!(!hub.must_ask(), "a finished session has nothing to lose");
    }

    #[test]
    fn asks_once_then_lets_through() {
        let (hub, _, studio) = connected();
        hub.from_studio(patch(true)).unwrap();
        assert!(hub.must_ask());
        assert!(hub.request_close(false));
        assert_eq!(studio.take(), [RelayEvent::CloseRequested { quit: false }]);
        assert!(!hub.must_ask(), "the second attempt goes through");
        // more edits do not re-arm the question while it is open
        hub.from_studio(patch(true)).unwrap();
        assert!(!hub.must_ask());
    }

    #[test]
    fn keep_open_reopens_the_question() {
        let (hub, main, _) = connected();
        hub.from_studio(patch(true)).unwrap();
        main.take();
        assert!(hub.request_close(true));
        hub.from_studio(StudioMsg::KeepOpen {}).unwrap();
        assert!(main.take().is_empty(), "for the hub only");
        assert!(hub.must_ask());
        assert!(!hub.take_quit(), "the quit is off");
    }

    #[test]
    fn a_draft_without_changes_ends_the_question() {
        // undone or saved while the question was open: it is settled, for the quit, too
        let (hub, ..) = connected();
        hub.from_studio(patch(true)).unwrap();
        assert!(hub.request_close(true));
        hub.from_studio(patch(false)).unwrap();
        hub.from_studio(patch(true)).unwrap();
        assert!(hub.must_ask(), "the next edits are asked about again");
        assert!(!hub.take_quit());
        // … but "end" (discard, or saved and closing) goes on with the quit
        assert!(hub.request_close(true));
        hub.from_studio(StudioMsg::End {}).unwrap();
        assert!(hub.take_quit());
    }

    #[test]
    fn quit_is_remembered_once() {
        let (hub, ..) = connected();
        hub.from_studio(patch(true)).unwrap();
        assert!(!hub.take_quit());
        assert!(hub.request_close(true));
        assert!(hub.take_quit());
        assert!(!hub.take_quit());
    }

    #[test]
    fn failed_send_does_not_hold_back() {
        let hub = Hub::default();
        assert!(!hub.request_close(true), "nobody there to ask");
        hub.subscribe(
            Side::Studio,
            Arc::new(Heard {
                dead: true,
                ..Heard::default()
            }),
        );
        hub.from_studio(patch(true)).unwrap();
        assert!(!hub.request_close(true));
        assert!(!hub.take_quit());
    }

    #[test]
    fn studio_closed_tells_main() {
        let (hub, main, _) = connected();
        hub.from_studio(patch(true)).unwrap();
        hub.studio_focus(true);
        main.take();
        hub.studio_closed();
        assert_eq!(main.take(), [RelayEvent::PeerClosed {}]);
        assert!(!hub.must_ask() && !hub.studio_focused());
        let again = Arc::<Heard>::default();
        assert!(!hub.subscribe(Side::Main, again.clone()));
        assert!(again.take().is_empty());
    }

    #[test]
    fn a_quit_survives_the_closing_studio() {
        // the studio closes itself after "discard": its window is gone before the
        // command asks whether a quit was waiting
        let (hub, ..) = connected();
        hub.from_studio(patch(true)).unwrap();
        assert!(hub.request_close(true));
        hub.studio_closed();
        assert!(hub.take_quit());
    }

    #[test]
    fn resubscribing_main_gets_peer_ready_at_the_studio() {
        let (hub, _, studio) = connected();
        hub.from_studio(patch(true)).unwrap();
        let reloaded = Arc::<Heard>::default();
        assert!(hub.subscribe(Side::Main, reloaded));
        assert_eq!(studio.take(), [RelayEvent::PeerReady {}]);
        assert!(hub.must_ask(), "the draft in the studio is still unsaved");
    }

    #[test]
    fn a_reloaded_studio_starts_clean() {
        let (hub, ..) = connected();
        hub.from_studio(patch(true)).unwrap();
        hub.request_close(true);
        hub.subscribe(Side::Studio, Arc::<Heard>::default());
        assert!(!hub.must_ask());
        assert!(!hub.take_quit());
        hub.from_studio(patch(true)).unwrap();
        assert!(hub.must_ask());
    }

    #[test]
    fn focus_is_remembered_and_forwarded() {
        let (hub, main, studio) = connected();
        hub.studio_focus(true);
        assert!(hub.studio_focused());
        assert_eq!(main.take(), [RelayEvent::StudioFocus { focused: true }]);
        hub.studio_focus(true);
        assert!(main.take().is_empty(), "only changes");
        hub.studio_focus(false);
        assert!(!hub.studio_focused());
        assert_eq!(main.take(), [RelayEvent::StudioFocus { focused: false }]);
        assert!(studio.take().is_empty());
        let lonely = Hub::default();
        lonely.studio_focus(true);
        assert!(lonely.studio_focused());
        // whoever subscribes later must know: the studio got the focus before the host was ready
        let late = Arc::<Heard>::default();
        lonely.subscribe(Side::Main, late.clone());
        assert_eq!(late.take(), [RelayEvent::StudioFocus { focused: true }]);
    }
}
