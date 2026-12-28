//! The built-in editor's windows on the desktop (design 090 E2/E5/E7): which window shows which
//! file, which ones have unsaved text, and whose turn it is to ask when the app wants to quit.
//! Pure – building windows is `commands::editor`.
//!
//! A window never names a path: it is known here by its label, and Rust looks up the file.

use crate::error::{FsError, FsErrorCode};
use serde::Serialize;
use std::path::{Path, PathBuf};
use std::sync::{Arc, Mutex, MutexGuard};

/// Every window holds a page and an engine of its own.
pub const MAX_WINDOWS: usize = 8;

#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
#[serde(tag = "type", rename_all = "camelCase")]
pub enum EditorEvent {
    /// The window (or the whole app: `quit`) wants to close, but there is unsaved text.
    CloseRequested { quit: bool },
    /// Colours, language or font size may have changed.
    LookChanged,
}

/// A window's channel. `false`: sending failed.
pub trait Sink: Send + Sync {
    fn send(&self, event: &EditorEvent) -> bool;
}

/// How far the question about unsaved text got.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
enum Question {
    None,
    /// Sent to the page, which has not shown it yet – perhaps it never will.
    Sent,
    /// The user sees it.
    Shown,
}

struct Window {
    label: String,
    /// The file as the panel names it.
    path: PathBuf,
    /// Its physical place: two names of one file share a window.
    place: PathBuf,
    sink: Option<Arc<dyn Sink>>,
    dirty: bool,
    question: Question,
}

#[derive(Default)]
struct State {
    /// In the order they were opened.
    windows: Vec<Window>,
    last_number: u32,
    focused: Option<String>,
    /// The app wants to quit and waits for this window. Only the one that was asked: another
    /// may have been asked before and hang.
    quit: Option<String>,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum Opened {
    New(String),
    /// The file is open already – in this window.
    There(String),
}

#[derive(Default)]
pub struct Windows {
    state: Mutex<State>,
}

impl State {
    fn find(&mut self, label: &str) -> Result<&mut Window, FsError> {
        self.windows
            .iter_mut()
            .find(|w| w.label == label)
            .ok_or_else(unknown)
    }
}

fn unknown() -> FsError {
    FsError::new(
        FsErrorCode::WindowNotAllowed,
        "This window shows no file",
        None,
    )
}

impl Windows {
    fn lock(&self) -> MutexGuard<'_, State> {
        self.state.lock().unwrap_or_else(|e| e.into_inner())
    }

    /// Notes a window for `path`, which is at `place` (all links resolved). The caller builds
    /// it, or calls [`closed`](Self::closed) if that fails.
    pub fn open(&self, path: &Path, place: &Path) -> Result<Opened, FsError> {
        let mut s = self.lock();
        if let Some(w) = s.windows.iter().find(|w| w.place == place) {
            return Ok(Opened::There(w.label.clone()));
        }
        if s.windows.len() >= MAX_WINDOWS {
            return Err(FsError::new(
                FsErrorCode::TooManyEditors,
                "Too many editor windows",
                Some(path),
            ));
        }
        s.last_number += 1;
        let label = format!("{}{}", crate::window_gate::EDITOR_PREFIX, s.last_number);
        s.windows.push(Window {
            label: label.clone(),
            path: path.to_path_buf(),
            place: place.to_path_buf(),
            sink: None,
            dirty: false,
            question: Question::None,
        });
        Ok(Opened::New(label))
    }

    /// The file a window shows.
    pub fn path(&self, label: &str) -> Result<PathBuf, FsError> {
        self.lock().find(label).map(|w| w.path.clone())
    }

    /// Connects a window's page (again): a new page starts from the file.
    pub fn subscribe(&self, label: &str, sink: Arc<dyn Sink>) -> Result<(), FsError> {
        self.report(label, false, false)?;
        self.lock().find(label)?.sink = Some(sink);
        Ok(())
    }

    /// The page tells its state: is there unsaved text, does the user see the question about it?
    pub fn report(&self, label: &str, dirty: bool, asking: bool) -> Result<(), FsError> {
        let mut s = self.lock();
        let w = s.find(label)?;
        let was = w.question;
        w.dirty = dirty;
        w.question = match (asking, was) {
            (true, _) => Question::Shown,
            // the question is on its way: this message is older
            (false, Question::Sent) if dirty => Question::Sent,
            (false, _) => Question::None,
        };
        // the user keeps the window: the app stays
        if was != Question::None && w.question == Question::None {
            s.quit.take_if(|l| l == label);
        }
        Ok(())
    }

    /// Must this window stay open for now? Asks its page – once: what does not answer holds
    /// nothing back a second time. A question the user sees stays until it is answered.
    pub fn hold_back(&self, label: &str) -> bool {
        self.ask(label, false)
    }

    /// The app wants to quit: the first window that holds it back, asked by now.
    pub fn hold_back_quit(&self) -> Option<String> {
        let labels = self.labels();
        let first = labels.into_iter().find(|label| self.ask(label, true))?;
        self.lock().quit = Some(first.clone());
        Some(first)
    }

    fn ask(&self, label: &str, quit: bool) -> bool {
        let sink = {
            let mut s = self.lock();
            let Ok(w) = s.find(label) else { return false };
            match (w.dirty, w.question, &w.sink) {
                (false, ..) | (_, Question::Sent, _) | (.., None) => return false,
                (_, Question::Shown, _) => return true,
                (true, Question::None, Some(sink)) => {
                    let sink = sink.clone();
                    w.question = Question::Sent;
                    sink
                }
            }
        };
        sink.send(&EditorEvent::CloseRequested { quit })
    }

    /// Does a quit go on now that a window has closed? (Once.)
    pub fn take_quit(&self) -> bool {
        let mut s = self.lock();
        let gone = s
            .quit
            .as_ref()
            .is_some_and(|l| s.windows.iter().all(|w| w.label != *l));
        gone && s.quit.take().is_some()
    }

    /// The window is gone.
    pub fn closed(&self, label: &str) {
        let mut s = self.lock();
        s.windows.retain(|w| w.label != label);
        if s.focused.as_deref() == Some(label) {
            s.focused = None;
        }
    }

    pub fn focus(&self, label: &str, focused: bool) {
        let mut s = self.lock();
        if focused {
            s.focused = Some(label.to_string());
        } else if s.focused.as_deref() == Some(label) {
            s.focused = None;
        }
    }

    /// Does an editor window have the keyboard?
    pub fn focused(&self) -> bool {
        self.lock().focused.is_some()
    }

    pub fn look_changed(&self) {
        let sinks: Vec<_> = {
            let s = self.lock();
            s.windows.iter().filter_map(|w| w.sink.clone()).collect()
        };
        for sink in sinks {
            sink.send(&EditorEvent::LookChanged);
        }
    }

    /// All windows, in the order they were opened.
    pub fn labels(&self) -> Vec<String> {
        self.lock()
            .windows
            .iter()
            .map(|w| w.label.clone())
            .collect()
    }
}

#[cfg(test)]
mod tests;
