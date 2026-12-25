//! The picture addresses in the HTML a browser puts on a drag (design 088 E1). The text
//! is foreign data: bounded, scanned by hand (no regex, no parser crate), nothing of it
//! is logged.

/// Bytes of a snippet that are looked at.
pub const MAX_HTML: usize = 256 * 1024;
/// Addresses returned at most.
pub const MAX_SOURCES: usize = 8;

fn cut(text: &str, max: usize) -> &str {
    if text.len() <= max {
        return text;
    }
    let mut end = max;
    while !text.is_char_boundary(end) {
        end -= 1;
    }
    &text[..end]
}

/// The `src` of every `<img>` in `html`, in order, entities decoded – empty ones left out.
pub fn img_sources(html: &str) -> Vec<String> {
    let html = cut(html, MAX_HTML);
    // ASCII lowering keeps every byte offset
    let lower = html.to_ascii_lowercase();
    let mut out = Vec::new();
    let mut pos = 0;
    while out.len() < MAX_SOURCES {
        let Some(i) = lower[pos..].find("<img") else {
            break;
        };
        let start = pos + i + 4;
        pos = start;
        let is_tag = html[start..]
            .chars()
            .next()
            .is_some_and(|c| c.is_ascii_whitespace() || c == '/');
        if !is_tag {
            continue;
        }
        if let Some(raw) = src_of(&html[start..]) {
            let value = decode_entities(raw.trim());
            if !value.is_empty() {
                out.push(value);
            }
        }
    }
    out
}

/// The value of the attribute `src` in the rest of a tag (`None`: none, or the tag is cut off).
fn src_of(tag: &str) -> Option<&str> {
    let b = tag.as_bytes();
    let mut i = 0;
    loop {
        while i < b.len() && (b[i].is_ascii_whitespace() || b[i] == b'/') {
            i += 1;
        }
        if i >= b.len() || b[i] == b'>' {
            return None;
        }
        let name_start = i;
        while i < b.len() && !b[i].is_ascii_whitespace() && !matches!(b[i], b'=' | b'>' | b'/') {
            i += 1;
        }
        let name = &tag[name_start..i];
        while i < b.len() && b[i].is_ascii_whitespace() {
            i += 1;
        }
        if i >= b.len() || b[i] != b'=' {
            // an attribute without a value
            if name.is_empty() {
                i += 1;
            }
            continue;
        }
        i += 1;
        while i < b.len() && b[i].is_ascii_whitespace() {
            i += 1;
        }
        if i >= b.len() {
            return None;
        }
        let value = if b[i] == b'"' || b[i] == b'\'' {
            let quote = b[i];
            let start = i + 1;
            let len = b[start..].iter().position(|&c| c == quote)?;
            i = start + len + 1;
            &tag[start..start + len]
        } else {
            let start = i;
            while i < b.len() && !b[i].is_ascii_whitespace() && b[i] != b'>' {
                i += 1;
            }
            &tag[start..i]
        };
        if name.eq_ignore_ascii_case("src") {
            return Some(value);
        }
    }
}

/// `&amp;`, `&lt;`, `&gt;`, `&quot;`, `&apos;` and numeric references; anything else stays.
fn decode_entities(text: &str) -> String {
    let mut out = String::with_capacity(text.len());
    let mut rest = text;
    while let Some(i) = rest.find('&') {
        out.push_str(&rest[..i]);
        rest = &rest[i..];
        let end = rest
            .char_indices()
            .take(12)
            .find(|(_, c)| *c == ';')
            .map(|(n, _)| n);
        let decoded = end.and_then(|n| {
            let name = &rest[1..n];
            let c = match name {
                "amp" => Some('&'),
                "lt" => Some('<'),
                "gt" => Some('>'),
                "quot" => Some('"'),
                "apos" => Some('\''),
                _ => {
                    let num = name.strip_prefix('#')?;
                    let code = match num.strip_prefix(['x', 'X']) {
                        Some(hex) => u32::from_str_radix(hex, 16).ok()?,
                        None => num.parse().ok()?,
                    };
                    char::from_u32(code)
                }
            }?;
            Some((c, n + 1))
        });
        match decoded {
            Some((c, used)) => {
                out.push(c);
                rest = &rest[used..];
            }
            None => {
                out.push('&');
                rest = &rest[1..];
            }
        }
    }
    out.push_str(rest);
    out
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn the_src_of_an_img_with_any_quoting() {
        assert_eq!(
            img_sources(r#"<img src="https://h/a.png">"#),
            ["https://h/a.png"]
        );
        assert_eq!(
            img_sources("<img alt='x y' src='https://h/b.png' />"),
            ["https://h/b.png"]
        );
        assert_eq!(
            img_sources("<img src=https://h/c.png>"),
            ["https://h/c.png"]
        );
        assert_eq!(
            img_sources("<IMG ALT=x SRC = \"https://h/d.png\">"),
            ["https://h/d.png"]
        );
    }

    #[test]
    fn what_chrome_puts_on_a_drag() {
        let html = concat!(
            r#"<meta http-equiv="Content-Type" content="text/html;charset=UTF-8">"#,
            r#"<img data-ct-name="article teaser image" data-src="https://h/lazy.jpg" "#,
            r#"src="https://img.example/2026/a.jpg?width=760&amp;height=507&amp;auto=webp" "#,
            r#"class="absolute  w-full " srcset="https://img.example/b.jpg 976w">"#,
        );
        assert_eq!(
            img_sources(html),
            ["https://img.example/2026/a.jpg?width=760&height=507&auto=webp"]
        );
    }

    #[test]
    fn entities_are_decoded_and_unknown_ones_kept() {
        assert_eq!(
            img_sources("<img src=\"a&#63;b&#x3D;1&amp;c&lt;&gt;&quot;&apos;&nbsp;&\">"),
            ["a?b=1&c<>\"'&nbsp;&"]
        );
    }

    #[test]
    fn no_picture_no_address() {
        assert!(img_sources("").is_empty());
        assert!(img_sources("<a href=\"https://h/a.png\">a.png</a>").is_empty());
        // `srcset` and `data-src` are not `src`
        assert!(img_sources("<img srcset=\"a 1x\" data-src=\"b\">").is_empty());
        assert!(img_sources("<img src=\"\">").is_empty());
        // not a tag
        assert!(img_sources("<imgur src=\"x\">").is_empty());
        // cut off inside the value
        assert!(img_sources("<img src=\"https://h/a").is_empty());
        assert!(img_sources("<img").is_empty());
        assert!(img_sources("<img alt=").is_empty());
    }

    #[test]
    fn several_pictures_in_order_and_bounded() {
        assert_eq!(
            img_sources("<img alt=x><img src=a><p><img src=b></p>"),
            ["a", "b"]
        );
        let many = "<img src=x>".repeat(100);
        assert_eq!(img_sources(&many).len(), MAX_SOURCES);
    }

    #[test]
    fn a_huge_snippet_is_cut_not_scanned_whole() {
        let mut html = "ä".repeat(MAX_HTML);
        html.push_str("<img src=late>");
        assert!(img_sources(&html).is_empty());
        let junk = "<".repeat(1024 * 1024);
        assert!(img_sources(&junk).is_empty());
    }
}
