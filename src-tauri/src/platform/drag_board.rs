//! What the last drag from another program carried besides files (design 088 E2): the
//! HTML snippets, the link and whether a picture was among it. Tauri reports only file
//! paths for a drag; a picture dragged out of a browser arrives with none.
//!
//! macOS keeps the drag pasteboard after the drop, so it can be read when Tauri reports
//! the drag. Windows and Linux hand the data only to the drop target itself (wry) – there
//! nothing is read. Only the list of types and three short texts are read, never the
//! picture data; all of it is foreign and bounded.

/// Texts of a drag, unchecked.
#[derive(Debug, Clone, Default, PartialEq, Eq)]
pub struct DragBoard {
    /// HTML snippets, the browser's own picture snippet first.
    pub html: Vec<String>,
    pub url: Option<String>,
    /// The drag carries picture data, or the browser marked it as a dragged picture.
    pub image_marked: bool,
}

/// Runs on the main thread (AppKit).
#[cfg(target_os = "macos")]
pub fn read() -> DragBoard {
    use crate::web_image::html::MAX_HTML;
    use objc2_app_kit::{NSPasteboard, NSPasteboardNameDrag};
    use objc2_foundation::NSString;

    /// What Chrome and its relatives put on the drag of a picture: `<img src=…>`.
    const CHROMIUM_IMAGE_HTML: &str = "org.chromium.image-html";
    const HTML: &str = "public.html";
    const URL: &str = "public.url";
    /// Picture data of a dragged picture (only their presence is looked at).
    const IMAGE_TYPES: [&str; 9] = [
        "public.tiff",
        "public.png",
        "public.jpeg",
        "public.heic",
        "public.avif",
        "public.svg-image",
        "com.compuserve.gif",
        "com.microsoft.bmp",
        "org.webmproject.webp",
    ];
    /// Types of one drag that are looked at (a drag has a few dozen).
    const MAX_TYPES: usize = 256;

    // SAFETY: a constant of AppKit, valid for the life of the process
    let board = NSPasteboard::pasteboardWithName(unsafe { NSPasteboardNameDrag });
    let types: Vec<String> = board
        .types()
        .map(|all| all.iter().take(MAX_TYPES).map(|t| t.to_string()).collect())
        .unwrap_or_default();
    let has = |name: &str| types.iter().any(|t| t == name);
    // the length is checked before the text is copied out of AppKit
    let text = |name: &str, max: usize| -> Option<String> {
        if !has(name) {
            return None;
        }
        let value = board.stringForType(&NSString::from_str(name))?;
        (value.len() <= max).then(|| value.to_string())
    };

    let mut out = DragBoard {
        image_marked: has(CHROMIUM_IMAGE_HTML) || IMAGE_TYPES.iter().any(|t| has(t)),
        url: text(URL, crate::web_image::MAX_URL),
        html: Vec::new(),
    };
    for name in [CHROMIUM_IMAGE_HTML, HTML] {
        if let Some(snippet) = text(name, MAX_HTML) {
            out.html.push(snippet);
        }
    }
    out
}

#[cfg(not(target_os = "macos"))]
pub fn read() -> DragBoard {
    DragBoard::default()
}

// only macOS: there is nothing to read elsewhere
#[cfg(all(test, target_os = "macos"))]
mod tests {
    use super::*;

    /// Whatever the last drag left: reading never fails or panics and stays in its bounds.
    #[test]
    fn reading_the_drag_pasteboard_is_bounded() {
        let board = read();
        assert!(board.html.len() <= 2);
        assert!(
            board
                .html
                .iter()
                .all(|h| h.len() <= crate::web_image::html::MAX_HTML)
        );
        assert!(
            board
                .url
                .is_none_or(|u| u.len() <= crate::web_image::MAX_URL)
        );
    }
}
