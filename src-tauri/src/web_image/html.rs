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
/// Every tag is scanned once, to behind its `>`: what stands inside an attribute value is
/// text, not markup (review 088 #3, #4).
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
        let (src, used) = scan_tag(&html[start..]);
        pos = start + used;
        if let Some(raw) = src {
            let value = decode_entities(raw.trim());
            if !value.is_empty() {
                out.push(value);
            }
        }
    }
    out
}

/// The rest of a tag: the value of its first attribute `src`, and the bytes the tag takes –
/// to behind its `>`, or all of `tag` when it is cut off.
fn scan_tag(tag: &str) -> (Option<&str>, usize) {
    let b = tag.as_bytes();
    let mut i = 0;
    let mut src = None;
    loop {
        while i < b.len() && (b[i].is_ascii_whitespace() || b[i] == b'/') {
            i += 1;
        }
        if i >= b.len() {
            return (src, b.len());
        }
        if b[i] == b'>' {
            return (src, i + 1);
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
            continue;
        }
        i += 1;
        while i < b.len() && b[i].is_ascii_whitespace() {
            i += 1;
        }
        if i >= b.len() {
            return (src, b.len());
        }
        let value = if b[i] == b'"' || b[i] == b'\'' {
            let quote = b[i];
            let start = i + 1;
            let Some(len) = b[start..].iter().position(|&c| c == quote) else {
                // cut off inside a value: that value is not usable
                return (src, b.len());
            };
            i = start + len + 1;
            &tag[start..start + len]
        } else {
            let start = i;
            while i < b.len() && !b[i].is_ascii_whitespace() && b[i] != b'>' {
                i += 1;
            }
            &tag[start..i]
        };
        if src.is_none() && name.eq_ignore_ascii_case("src") {
            src = Some(value);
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

    /// Review 088 #3: text inside an attribute is not markup – an `alt` or `title` (often
    /// written by somebody else) must not name the address.
    #[test]
    fn an_img_inside_an_attribute_value_is_text() {
        assert_eq!(
            img_sources(
                r#"<img alt="<img src=https://evil.example/x.png >" src="https://h/real.png">"#
            ),
            ["https://h/real.png"]
        );
        // a lazy picture without `src`: nothing, not the address from the title
        assert!(
            img_sources(r#"<img title='<img src="https://evil.example/x.png">' data-src="a">"#)
                .is_empty()
        );
        // the next real tag still counts
        assert_eq!(
            img_sources(r#"<img alt="a > b <img src=x>"><img src="https://h/2.png">"#),
            ["https://h/2.png"]
        );
        // the first `src` of a tag wins, as in a browser
        assert_eq!(img_sources("<img src=a src=b>"), ["a"]);
        // a tag cut off after its `src` still names it
        assert_eq!(
            img_sources("<img src=\"https://h/a.png\" alt=\"x"),
            ["https://h/a.png"]
        );
    }

    /// Review 088 #4: every tag is scanned once – tags that never close must not make the
    /// scan start over for each of them.
    #[test]
    fn many_tags_that_never_close_are_scanned_once() {
        let html = "<img a".repeat(MAX_HTML / 6);
        let started = std::time::Instant::now();
        assert!(img_sources(&html).is_empty());
        assert!(started.elapsed() < std::time::Duration::from_secs(2));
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
