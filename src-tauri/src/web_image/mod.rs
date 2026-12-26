//! A picture dragged from a browser into a panel (design 088), the pure part: which
//! address the drag means, whether an address is one we load, the extension a content
//! gets and the file name. Reading the drag pasteboard lives in `platform::drag_board`,
//! loading in the job `fetchImage` (`jobs/fetch_image.rs`).
//!
//! Everything a browser puts on a drag is foreign data: bounded, only `http`/`https`,
//! never logged.

pub mod html;
pub mod name;

use crate::error::{FsError, FsErrorCode};
use crate::preview::detect::{self, Family};
use url::Url;

pub use crate::url_download::MAX_URL_BYTES as MAX_URL;

/// Extensions that say "picture" in an address (only a hint for a dragged link, E3).
const IMAGE_EXT: [&str; 13] = [
    "jpg", "jpeg", "png", "gif", "webp", "bmp", "ico", "avif", "heic", "heif", "tif", "tiff", "svg",
];

/// An address we load: plain `http`/`https` with a host, no user or password, at most
/// [`MAX_URL`] bytes – the same rules as for a download (design 078).
pub fn check(raw: &str) -> Result<Url, FsError> {
    let bad = |message: &str| FsError::new(FsErrorCode::DownloadInvalidUrl, message, None);
    let checked = crate::url_download::urls::check_one(raw.trim())
        .map_err(|_| bad("Not a plain http(s) address"))?;
    Url::parse(&checked).map_err(|_| bad("Not a plain http(s) address"))
}

/// `scheme://host/` – what the origin mark of the saved file names (no path, no query).
pub fn origin(url: &Url) -> String {
    format!("{}://{}/", url.scheme(), url.host_str().unwrap_or_default())
}

/// The path of the address ends like a picture.
pub fn has_image_ext(url: &Url) -> bool {
    url.path_segments()
        .and_then(|mut s| s.next_back())
        .and_then(|last| last.rsplit_once('.'))
        .is_some_and(|(_, ext)| IMAGE_EXT.iter().any(|e| e.eq_ignore_ascii_case(ext)))
}

/// The extension for a content that begins with `head`, `None` = not a picture. Only the
/// bytes decide – neither the server's content type nor the address.
pub fn ext_for(head: &[u8]) -> Option<&'static str> {
    match detect::sniff(head) {
        Some(f) if f.family == Family::Image => Some(match f.id {
            "jpeg" => "jpg",
            "png" => "png",
            "gif" => "gif",
            "webp" => "webp",
            "bmp" => "bmp",
            "ico" => "ico",
            "avif" => "avif",
            "heic" => "heic",
            "tiff" => "tiff",
            _ => return None,
        }),
        Some(_) => None,
        None => detect::is_svg(head).then_some("svg"),
    }
}

/// The address a drag means (design 088 E3), `None` = not a picture.
///
/// - `html`: the HTML snippets of the drag, `url`: its link.
/// - `image_marked`: the drag carries a picture (image data, or the browser's own
///   picture type). Then the first absolute `<img src>` wins – the link is often the page
///   the picture sits in – and the link is the fallback.
/// - Not marked: only a link whose path ends like a picture counts; the HTML of a
///   dragged link or selection is not looked at.
pub fn pick(html: &[String], url: Option<&str>, image_marked: bool) -> Option<String> {
    let link = url.and_then(|u| check(u).ok());
    if !image_marked {
        return link.filter(has_image_ext).map(String::from);
    }
    for snippet in html {
        for src in html::img_sources(snippet) {
            // `//host/…` names its host; any other relative address has no base we know –
            // the link is the `<a>` around the picture, not the page (review 088 #6)
            let absolute = match src.strip_prefix("//") {
                Some(rest) => format!("https://{rest}"),
                None => src,
            };
            if let Ok(found) = check(&absolute) {
                return Some(found.into());
            }
        }
    }
    link.map(String::from)
}

#[cfg(test)]
mod tests {
    use super::*;

    fn s(text: &str) -> String {
        text.to_string()
    }

    #[test]
    fn only_plain_http_addresses_are_loaded() {
        assert_eq!(
            check(" https://h.example/a.png ").unwrap().as_str(),
            "https://h.example/a.png"
        );
        assert!(check("http://h/a").is_ok());
        for bad in [
            "",
            "ftp://h/a.png",
            "file:///etc/passwd",
            "javascript:alert(1)",
            "data:image/png;base64,AAAA",
            "http://user:secret@h/a.png",
            "//h/a.png",
            "a.png",
            "https://h/a b.png",
        ] {
            assert_eq!(
                check(bad).unwrap_err().code,
                FsErrorCode::DownloadInvalidUrl,
                "{bad}"
            );
        }
        let long = format!("https://h/{}", "a".repeat(3000));
        assert!(check(&long).is_err());
        // an international name stays one host
        assert_eq!(
            check("https://bücher.example/ä.png").unwrap().host_str(),
            Some("xn--bcher-kva.example")
        );
    }

    #[test]
    fn the_origin_has_no_path_and_no_query() {
        let u = check("https://img.example:8443/a/b.png?token=1#x").unwrap();
        assert_eq!(origin(&u), "https://img.example/");
    }

    #[test]
    fn an_address_that_ends_like_a_picture() {
        let yes = [
            "https://h/a.JPG",
            "https://h/x/b.webp?w=1",
            "https://h/c.svg#i",
        ];
        let no = [
            "https://h/",
            "https://h/a.html",
            "https://h/a",
            "https://h/a.png/b",
        ];
        for u in yes {
            assert!(has_image_ext(&check(u).unwrap()), "{u}");
        }
        for u in no {
            assert!(!has_image_ext(&check(u).unwrap()), "{u}");
        }
    }

    #[test]
    fn the_content_decides_the_extension() {
        assert_eq!(ext_for(b"\x89PNG\r\n\x1a\n0000"), Some("png"));
        assert_eq!(ext_for(&[0xFF, 0xD8, 0xFF, 0xE0, 0, 0]), Some("jpg"));
        assert_eq!(ext_for(b"GIF89a000"), Some("gif"));
        assert_eq!(ext_for(b"RIFF\x10\0\0\0WEBPVP8 "), Some("webp"));
        assert_eq!(ext_for(b"\0\0\0\x1cftypavif\0\0\0\0"), Some("avif"));
        assert_eq!(
            ext_for(b"<?xml version=\"1.0\"?>\n<svg xmlns=\"http://www.w3.org/2000/svg\">"),
            Some("svg")
        );
        // no picture: a page, a video, a document, nothing
        assert_eq!(ext_for(b"<!DOCTYPE html><html><body>Sign in"), None);
        assert_eq!(ext_for(b"<html><svg></svg>"), None);
        assert_eq!(ext_for(b"\0\0\0\x18ftypmp42\0\0\0\0"), None);
        assert_eq!(ext_for(b"%PDF-1.7"), None);
        assert_eq!(ext_for(b"{\"error\":\"denied\"}"), None);
        assert_eq!(ext_for(b""), None);
    }

    #[test]
    fn a_picture_in_a_link_means_the_picture_not_the_page() {
        let html = [s(
            r#"<img src="https://img.example/a.jpg?w=760&amp;auto=webp">"#,
        )];
        assert_eq!(
            pick(&html, Some("https://news.example/article-1"), true).as_deref(),
            Some("https://img.example/a.jpg?w=760&auto=webp")
        );
        // without a link too
        assert_eq!(
            pick(&html, None, true).as_deref(),
            Some("https://img.example/a.jpg?w=760&auto=webp")
        );
    }

    /// Review 088 #6: the link of a drag is the `<a>` around the picture, not the page the
    /// picture is on – a relative address has no base we know, and must not be asked from
    /// the host the link points to.
    #[test]
    fn a_relative_address_is_not_resolved_against_the_link() {
        let link = Some("https://other.example/article");
        assert_eq!(
            pick(&[s("<img src=\"img/t.jpg\">")], link, true).as_deref(),
            Some("https://other.example/article")
        );
        assert_eq!(
            pick(&[s("<img src=\"/img/b.png\">")], link, true).as_deref(),
            Some("https://other.example/article")
        );
        assert_eq!(pick(&[s("<img src=\"/img/b.png\">")], None, true), None);
        // `//host/…` names its host itself
        assert_eq!(
            pick(&[s("<img src=\"//cdn.example/c.png\">")], link, true).as_deref(),
            Some("https://cdn.example/c.png")
        );
        assert_eq!(
            pick(&[s("<img src=\"//cdn.example/c.png\">")], None, true).as_deref(),
            Some("https://cdn.example/c.png")
        );
    }

    #[test]
    fn an_embedded_or_odd_picture_falls_back_to_the_link() {
        let link = Some("https://h.example/photo");
        let data = [s("<img src=\"data:image/png;base64,AAAA\">")];
        assert_eq!(
            pick(&data, link, true).as_deref(),
            Some("https://h.example/photo")
        );
        let blob = [s("<img src=\"blob:https://h.example/1-2-3\">")];
        assert_eq!(
            pick(&blob, link, true).as_deref(),
            Some("https://h.example/photo")
        );
        // the second snippet has a usable one
        let two = [
            s("<img src=\"data:x\">"),
            s("<img src=\"https://h/ok.gif\">"),
        ];
        assert_eq!(pick(&two, link, true).as_deref(), Some("https://h/ok.gif"));
        assert_eq!(pick(&data, None, true), None);
        assert_eq!(pick(&[], None, true), None);
        assert_eq!(pick(&[], Some("ftp://h/a.png"), true), None);
    }

    #[test]
    fn a_dragged_link_is_a_picture_only_by_its_ending() {
        // a link to a page, even with a thumbnail in its HTML
        let html = [s(
            "<a href=\"https://h/page\"><img src=\"https://h/thumb.png\"></a>",
        )];
        assert_eq!(pick(&html, Some("https://h/page"), false), None);
        assert_eq!(pick(&[], Some("https://h/page"), false), None);
        assert_eq!(pick(&html, None, false), None);
        // a link to a picture: the link, not the thumbnail
        assert_eq!(
            pick(&html, Some("https://h/full.jpg"), false).as_deref(),
            Some("https://h/full.jpg")
        );
    }
}
