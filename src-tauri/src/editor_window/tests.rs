use super::*;

#[derive(Default)]
struct Heard {
    events: Mutex<Vec<EditorEvent>>,
    dead: bool,
}

impl Heard {
    fn take(&self) -> Vec<EditorEvent> {
        std::mem::take(&mut *self.events.lock().unwrap())
    }
}

impl Sink for Heard {
    fn send(&self, event: &EditorEvent) -> bool {
        self.events.lock().unwrap().push(event.clone());
        !self.dead
    }
}

const ASK: EditorEvent = EditorEvent::CloseRequested { quit: false };
const ASK_QUIT: EditorEvent = EditorEvent::CloseRequested { quit: true };

fn open(w: &Windows, path: &str) -> Opened {
    w.open(Path::new(path), Path::new(path)).unwrap()
}

/// `n` windows with a page each: `/0`, `/1` …
fn windows(n: usize) -> (Windows, Vec<String>, Vec<Arc<Heard>>) {
    let w = Windows::default();
    let (mut labels, mut pages) = (Vec::new(), Vec::new());
    for i in 0..n {
        let Opened::New(label) = open(&w, &format!("/{i}")) else {
            panic!("a window of its own")
        };
        let page = Arc::<Heard>::default();
        w.subscribe(&label, page.clone()).unwrap();
        labels.push(label);
        pages.push(page);
    }
    (w, labels, pages)
}

fn code<T: std::fmt::Debug>(r: Result<T, FsError>) -> FsErrorCode {
    r.unwrap_err().code
}

#[test]
fn a_file_has_one_window() {
    let w = Windows::default();
    assert_eq!(open(&w, "/a"), Opened::New("editor-1".into()));
    assert_eq!(open(&w, "/b"), Opened::New("editor-2".into()));
    assert_eq!(open(&w, "/a"), Opened::There("editor-1".into()));
    // a link to it is the same file
    let link = w.open(Path::new("/link"), Path::new("/b")).unwrap();
    assert_eq!(link, Opened::There("editor-2".into()));
    assert_eq!(w.path("editor-1").unwrap(), Path::new("/a"));
    assert_eq!(code(w.path("editor-3")), FsErrorCode::WindowNotAllowed);
    assert_eq!(code(w.path("main")), FsErrorCode::WindowNotAllowed);
}

/// A label is never used again: a late message of an old page must not reach another file.
#[test]
fn a_closed_window_frees_its_place_but_not_its_label() {
    let (w, labels, _) = windows(MAX_WINDOWS);
    let full = w.open(Path::new("/x"), Path::new("/x"));
    assert_eq!(code(full), FsErrorCode::TooManyEditors);
    w.closed(&labels[2]);
    assert!(w.path(&labels[2]).is_err());
    assert_eq!(open(&w, "/2"), Opened::New("editor-9".into()));
}

#[test]
fn clean_text_closes_without_a_question() {
    let (w, labels, pages) = windows(1);
    assert!(!w.hold_back(&labels[0]));
    w.report(&labels[0], true, false).unwrap();
    w.report(&labels[0], false, false).unwrap();
    assert!(!w.hold_back(&labels[0]));
    assert!(pages[0].take().is_empty());
}

#[test]
fn unsaved_text_asks_as_long_as_somebody_sees_the_question() {
    let (w, labels, pages) = windows(1);
    let a = &labels[0];
    w.report(a, true, false).unwrap();
    assert!(w.hold_back(a));
    assert_eq!(pages[0].take(), [ASK]);
    w.report(a, true, true).unwrap();
    // clicking the close button again does not throw the text away
    for _ in 0..3 {
        assert!(w.hold_back(a));
    }
    // "keep editing": the next attempt asks afresh
    w.report(a, true, false).unwrap();
    pages[0].take();
    assert!(w.hold_back(a));
    assert_eq!(pages[0].take(), [ASK]);
}

/// A page that hangs or crashed cannot ask: the second attempt closes the window.
#[test]
fn a_page_that_does_not_answer_holds_nothing_back_twice() {
    let (w, labels, _) = windows(1);
    w.report(&labels[0], true, false).unwrap();
    assert!(w.hold_back(&labels[0]));
    assert!(!w.hold_back(&labels[0]));

    let w = Windows::default();
    open(&w, "/a");
    let dead = Heard {
        dead: true,
        ..Default::default()
    };
    w.subscribe("editor-1", Arc::new(dead)).unwrap();
    w.report("editor-1", true, false).unwrap();
    assert!(!w.hold_back("editor-1"));
}

#[test]
fn quitting_asks_one_window_after_the_other() {
    let (w, labels, pages) = windows(3);
    w.report(&labels[0], true, false).unwrap();
    w.report(&labels[2], true, false).unwrap();
    assert_eq!(w.hold_back_quit(), Some(labels[0].clone()));
    assert_eq!(pages[0].take(), [ASK_QUIT]);
    assert!(pages[1].take().is_empty() && pages[2].take().is_empty());
    w.report(&labels[0], true, true).unwrap();
    // asked again meanwhile: still the same question
    assert_eq!(w.hold_back_quit(), Some(labels[0].clone()));
    assert!(pages[0].take().is_empty());
    // answered: that window closes, the quit goes on and finds the next one
    w.closed(&labels[0]);
    assert!(w.take_quit());
    assert!(!w.take_quit());
    assert_eq!(w.hold_back_quit(), Some(labels[2].clone()));
    w.closed(&labels[2]);
    assert!(w.take_quit());
    assert_eq!(w.hold_back_quit(), None);
}

#[test]
fn keeping_a_window_calls_the_quit_off() {
    let (w, labels, _) = windows(2);
    w.report(&labels[0], true, false).unwrap();
    assert!(w.hold_back_quit().is_some());
    w.report(&labels[0], true, true).unwrap();
    w.report(&labels[0], true, false).unwrap();
    assert!(!w.take_quit());
}

/// Another window closes while the question is open: that is no answer to it.
#[test]
fn only_the_asked_window_lets_the_quit_go_on() {
    let (w, labels, _) = windows(2);
    w.report(&labels[0], true, false).unwrap();
    assert!(w.hold_back_quit().is_some());
    w.report(&labels[0], true, true).unwrap();
    w.closed(&labels[1]);
    assert!(!w.take_quit());
    w.closed(&labels[0]);
    assert!(w.take_quit());
}

/// A window hangs: it was asked once and never answers. The quit waits for the next one only.
#[test]
fn a_window_that_hangs_does_not_stop_the_quit() {
    let (w, labels, _) = windows(2);
    w.report(&labels[0], true, false).unwrap();
    w.report(&labels[1], true, false).unwrap();
    assert_eq!(w.hold_back_quit(), Some(labels[0].clone()));
    assert_eq!(w.hold_back_quit(), Some(labels[1].clone()));
    w.report(&labels[1], true, true).unwrap();
    w.closed(&labels[1]);
    assert!(w.take_quit());
}

#[test]
fn a_window_closed_by_itself_quits_nothing() {
    let (w, labels, _) = windows(1);
    w.report(&labels[0], true, false).unwrap();
    assert!(w.hold_back(&labels[0]));
    w.report(&labels[0], true, true).unwrap();
    w.closed(&labels[0]);
    assert!(!w.take_quit());
}

/// A reloaded page starts from the file again: nothing unsaved, no question.
#[test]
fn a_new_page_starts_clean() {
    let (w, labels, _) = windows(1);
    w.report(&labels[0], true, true).unwrap();
    w.subscribe(&labels[0], Arc::<Heard>::default()).unwrap();
    assert!(!w.hold_back(&labels[0]));
    let nobody = w.subscribe("editor-7", Arc::<Heard>::default());
    assert_eq!(code(nobody), FsErrorCode::WindowNotAllowed);
    assert_eq!(
        code(w.report("editor-7", true, false)),
        FsErrorCode::WindowNotAllowed
    );
}

#[test]
fn knows_whether_an_editor_has_the_keyboard() {
    let (w, labels, _) = windows(2);
    assert!(!w.focused());
    w.focus(&labels[0], true);
    // from one to the other – the systems differ in the order they tell it
    w.focus(&labels[1], true);
    w.focus(&labels[0], false);
    assert!(w.focused());
    w.focus(&labels[1], false);
    assert!(!w.focused());
    w.focus(&labels[1], true);
    w.closed(&labels[1]);
    assert!(!w.focused());
}

#[test]
fn everybody_hears_of_a_new_look() {
    let (w, _, pages) = windows(2);
    w.look_changed();
    for p in pages {
        assert_eq!(p.take(), [EditorEvent::LookChanged]);
    }
}
