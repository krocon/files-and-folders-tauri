//! The file name of a picture loaded from an address (design 088 E1): the last segment of
//! the path, cleaned – the address is foreign data and must not choose a folder, a hidden
//! name or a reserved one. The extension comes from the content, never from the address.

use url::Url;

/// Characters of the name before the extension.
pub const MAX_STEM: usize = 120;
/// The name when the address has none that can be used.
pub const FALLBACK: &str = "image";

fn percent_decode(text: &str) -> String {
    let b = text.as_bytes();
    let mut out = Vec::with_capacity(b.len());
    let hex = |c: u8| (c as char).to_digit(16).map(|d| d as u8);
    let mut i = 0;
    while i < b.len() {
        if b[i] == b'%'
            && i + 2 < b.len()
            && let (Some(h), Some(l)) = (hex(b[i + 1]), hex(b[i + 2]))
        {
            out.push(h * 16 + l);
            i += 3;
            continue;
        }
        out.push(b[i]);
        i += 1;
    }
    String::from_utf8_lossy(&out).into_owned()
}

/// Without a short alphanumeric extension (`a.jpg` → `a`, `v1.2 final` stays).
fn without_extension(name: &str) -> &str {
    match name.rfind('.') {
        Some(i)
            if i > 0
                && (1..=5).contains(&(name.len() - i - 1))
                && name[i + 1..].bytes().all(|c| c.is_ascii_alphanumeric()) =>
        {
            &name[..i]
        }
        _ => name,
    }
}

/// `<name of the address>.<ext>`, safe as a file name on every system.
pub fn file_name(url: &Url, ext: &str) -> String {
    let segment = url
        .path_segments()
        .and_then(|mut s| s.rfind(|part| !part.is_empty()))
        .unwrap_or("");
    let decoded = percent_decode(segment);
    let cleaned: String = without_extension(&decoded)
        .chars()
        .map(|c| match c {
            '/' | '\\' | ':' | '*' | '?' | '"' | '<' | '>' | '|' => '_',
            c if c.is_control() => '_',
            c => c,
        })
        .collect();
    let trimmed = cleaned.trim_matches(|c: char| c.is_whitespace() || c == '.');
    let stem: String = trimmed.chars().take(MAX_STEM).collect();
    let stem = stem.trim_end_matches(|c: char| c.is_whitespace() || c == '.');
    let name = format!("{stem}.{ext}");
    // the Windows rules everywhere: the file may be copied to such a volume later
    if stem.is_empty() || crate::paths::validate_name_for(&name, true).is_err() {
        return format!("{FALLBACK}.{ext}");
    }
    name
}

#[cfg(test)]
mod tests {
    use super::*;

    fn name(url: &str, ext: &str) -> String {
        file_name(&Url::parse(url).unwrap(), ext)
    }

    #[test]
    fn the_last_segment_with_the_extension_of_the_content() {
        assert_eq!(
            name("https://img.example/2026/11/660374c2.jpg?width=760", "jpg"),
            "660374c2.jpg"
        );
        // the address says jpeg, the content is a PNG
        assert_eq!(name("https://h/a/photo.jpeg", "png"), "photo.png");
        assert_eq!(name("https://h/a/photo", "webp"), "photo.webp");
        assert_eq!(name("https://h/a/photo/", "gif"), "photo.gif");
        // not an extension: stays part of the name
        assert_eq!(name("https://h/v1.2 final", "png"), "v1.2 final.png");
    }

    #[test]
    fn percent_encoding_and_unicode() {
        assert_eq!(
            name(
                "https://h/Gr%C3%BC%C3%9Fe%20mit%20Leerzeichen%20%F0%9F%8E%89.jpeg",
                "png"
            ),
            "Grüße mit Leerzeichen 🎉.png"
        );
        // broken encoding does not fail
        assert_eq!(name("https://h/a%ZZb%.png", "png"), "a%ZZb%.png");
        assert_eq!(name("https://h/%FF.png", "png"), "\u{FFFD}.png");
    }

    #[test]
    fn nothing_usable_becomes_image() {
        assert_eq!(name("https://h/", "jpg"), "image.jpg");
        assert_eq!(name("https://h", "jpg"), "image.jpg");
        assert_eq!(name("https://h/..", "jpg"), "image.jpg");
        assert_eq!(name("https://h/?id=7", "jpg"), "image.jpg");
        assert_eq!(name("https://h/%2E%2E", "jpg"), "image.jpg");
        assert_eq!(name("https://h/...", "jpg"), "image.jpg");
        assert_eq!(name("https://h/%20", "jpg"), "image.jpg");
        // reserved on Windows
        assert_eq!(name("https://h/CON.png", "png"), "image.png");
        assert_eq!(name("https://h/nul", "png"), "image.png");
    }

    #[test]
    fn the_address_never_chooses_a_folder_or_a_hidden_name() {
        assert_eq!(name("https://h/a%2Fb.png", "png"), "a_b.png");
        assert_eq!(
            name("https://h/..%2F..%2Fetc%2Fpasswd", "png"),
            "_.._etc_passwd.png"
        );
        assert_eq!(name("https://h/a%5Cb%3Ac.png", "png"), "a_b_c.png");
        assert_eq!(name("https://h/.hidden.png", "png"), "hidden.png");
        assert_eq!(name("https://h/.htaccess", "png"), "htaccess.png");
        assert_eq!(name("https://h/a%00b%0Ac.png", "png"), "a_b_c.png");
        for n in [
            name("https://h/a%2Fb.png", "png"),
            name("https://h/..%2F..%2Fx", "png"),
        ] {
            assert!(!n.contains('/') && !n.contains('\\') && !n.starts_with('.'));
        }
    }

    #[test]
    fn a_long_name_is_cut_at_a_character() {
        let long = "ä".repeat(300);
        let n = name(&format!("https://h/{long}.png"), "png");
        assert_eq!(n.chars().count(), MAX_STEM + 4);
        assert!(n.ends_with(".png"));
    }
}
