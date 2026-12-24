//! Live colour editor (design 084): the relay between the main window and the studio
//! window. [`messages`] are typed and bounded, the [`hub`] forwards them and knows the
//! life of the studio (unsaved changes, close question, focus). Pure – no Tauri here.
//! Nothing of it is ever logged.

pub mod hub;
pub mod messages;
