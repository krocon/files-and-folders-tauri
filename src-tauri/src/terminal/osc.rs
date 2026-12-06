//! Reads the two things the terminal field shows from the output of a shell
//! (design 080 E10): the title (OSC 0/2) and the working folder (OSC 7). The
//! output is hostile – both are cut, cleaned and only ever shown as text; the
//! folder is checked again (`validate_input_path`) before anything uses it.
//! Everything else in the stream is left to xterm.js.

/// Longest OSC payload looked at; longer ones are dropped.
const MAX_PAYLOAD: usize = 2048;
pub const MAX_TITLE_CHARS: usize = 80;

#[derive(Debug, Default, PartialEq, Eq)]
pub struct Found {
    pub title: Option<String>,
    pub cwd: Option<String>,
}

#[derive(Debug, Default)]
enum State {
    #[default]
    Text,
    Esc,
    Osc,
    /// ESC inside an OSC: `\` ends it (ST).
    OscEsc,
}

/// A scanner that survives sequences split across chunks.
#[derive(Debug, Default)]
pub struct OscScanner {
    state: State,
    payload: String,
    overflow: bool,
}

impl OscScanner {
    pub fn feed(&mut self, chunk: &str) -> Found {
        let mut found = Found::default();
        for c in chunk.chars() {
            match self.state {
                State::Text => {
                    if c == '\u{1b}' {
                        self.state = State::Esc;
                    }
                }
                State::Esc => {
                    if c == ']' {
                        self.payload.clear();
                        self.overflow = false;
                        self.state = State::Osc;
                    } else if c != '\u{1b}' {
                        self.state = State::Text;
                    }
                }
                State::Osc => match c {
                    '\u{07}' => self.finish(&mut found),
                    '\u{1b}' => self.state = State::OscEsc,
                    _ => self.push(c),
                },
                State::OscEsc => {
                    if c == '\\' {
                        self.finish(&mut found);
                    } else {
                        // not a terminator: the sequence is broken, start over
                        self.state = if c == '\u{1b}' {
                            State::Esc
                        } else {
                            State::Text
                        };
                    }
                }
            }
        }
        found
    }

    fn push(&mut self, c: char) {
        if self.payload.len() + c.len_utf8() > MAX_PAYLOAD {
            self.overflow = true;
        } else {
            self.payload.push(c);
        }
    }

    fn finish(&mut self, found: &mut Found) {
        self.state = State::Text;
        if self.overflow {
            return;
        }
        let Some((code, value)) = self.payload.split_once(';') else {
            return;
        };
        match code {
            "0" | "2" => found.title = Some(clean_title(value)),
            "7" => {
                if let Some(path) = file_url_path(value) {
                    found.cwd = Some(path);
                }
            }
            _ => {}
        }
    }
}

/// A title as plain text: no control or bidi characters, at most 80 characters.
pub fn clean_title(raw: &str) -> String {
    raw.chars()
        .filter(|c| !c.is_control() && !is_bidi_control(*c))
        .take(MAX_TITLE_CHARS)
        .collect::<String>()
        .trim()
        .to_string()
}

fn is_bidi_control(c: char) -> bool {
    matches!(c, '\u{200E}' | '\u{200F}' | '\u{061C}' | '\u{202A}'..='\u{202E}' | '\u{2066}'..='\u{2069}')
}

/// The path of `file://host/path` (percent-decoded). Anything else is no folder.
fn file_url_path(url: &str) -> Option<String> {
    let rest = url.strip_prefix("file://")?;
    let path = &rest[rest.find('/')?..];
    let decoded = percent_decode(path)?;
    if decoded.is_empty() || decoded.chars().any(|c| c.is_control()) {
        return None;
    }
    // `file:///C:/Users` → `C:/Users`
    #[cfg(windows)]
    let decoded = {
        let b = decoded.as_bytes();
        if b.len() >= 3 && b[0] == b'/' && b[2] == b':' {
            decoded[1..].to_string()
        } else {
            decoded
        }
    };
    Some(decoded)
}

fn percent_decode(s: &str) -> Option<String> {
    let bytes = s.as_bytes();
    let mut out = Vec::with_capacity(bytes.len());
    let mut i = 0;
    while i < bytes.len() {
        if bytes[i] == b'%' {
            let hex = s.get(i + 1..i + 3)?;
            out.push(u8::from_str_radix(hex, 16).ok()?);
            i += 3;
        } else {
            out.push(bytes[i]);
            i += 1;
        }
    }
    String::from_utf8(out).ok()
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn reads_title_and_folder() {
        let mut s = OscScanner::default();
        let f =
            s.feed("hi\u{1b}]0;my title\u{07} more \u{1b}]7;file://host/tmp/a%20b/%C3%A4\u{1b}\\");
        assert_eq!(f.title.as_deref(), Some("my title"));
        #[cfg(unix)]
        assert_eq!(f.cwd.as_deref(), Some("/tmp/a b/ä"));
    }

    #[test]
    fn survives_a_sequence_split_across_chunks() {
        let mut s = OscScanner::default();
        assert_eq!(s.feed("x\u{1b}"), Found::default());
        assert_eq!(s.feed("]2;ab"), Found::default());
        assert_eq!(s.feed("c\u{1b}"), Found::default());
        assert_eq!(s.feed("\\").title.as_deref(), Some("abc"));
    }

    #[test]
    fn titles_are_cleaned_and_cut() {
        let long = "a".repeat(500);
        let mut s = OscScanner::default();
        let f = s.feed(&format!("\u{1b}]0;{long}\u{07}"));
        assert_eq!(f.title.map(|t| t.chars().count()), Some(MAX_TITLE_CHARS));
        assert_eq!(clean_title("a\u{202E}b\u{0}\nc"), "abc");
    }

    #[test]
    fn oversized_and_foreign_sequences_are_ignored() {
        let mut s = OscScanner::default();
        let big = "b".repeat(MAX_PAYLOAD + 10);
        assert_eq!(s.feed(&format!("\u{1b}]0;{big}\u{07}")), Found::default());
        // OSC 52 (clipboard) and friends are nothing to us
        assert_eq!(s.feed("\u{1b}]52;c;aGk=\u{07}"), Found::default());
        // a folder must be a file URL with a decodable path
        assert_eq!(s.feed("\u{1b}]7;https://evil/x\u{07}"), Found::default());
        assert_eq!(s.feed("\u{1b}]7;file://h/%zz\u{07}"), Found::default());
        assert_eq!(s.feed("\u{1b}]7;file://h/a%0Ab\u{07}"), Found::default());
        // the scanner still works afterwards
        assert_eq!(s.feed("\u{1b}]2;ok\u{07}").title.as_deref(), Some("ok"));
    }
}
