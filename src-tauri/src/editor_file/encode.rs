//! Text → bytes in one of the encodings the app reads (`preview::encoding`).

use crate::preview::encoding::{Encoding, cp1252_byte};

/// The first character an encoding does not have, with its place (from 1).
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct Unmappable {
    pub ch: char,
    pub line: usize,
    pub column: usize,
}

/// `bom`: with a byte order mark – only the Unicode encodings have one.
pub fn encode(text: &str, enc: Encoding, bom: bool) -> Result<Vec<u8>, Unmappable> {
    let mark = if bom { "\u{FEFF}" } else { "" };
    match enc {
        Encoding::Utf8 => Ok([mark.as_bytes(), text.as_bytes()].concat()),
        Encoding::Utf16Le | Encoding::Utf16Be => {
            let mut out = Vec::with_capacity(2 * text.len() + 2);
            for unit in mark.encode_utf16().chain(text.encode_utf16()) {
                out.extend(match enc {
                    Encoding::Utf16Le => unit.to_le_bytes(),
                    _ => unit.to_be_bytes(),
                });
            }
            Ok(out)
        }
        Encoding::Latin1 => single_bytes(text, |c| u8::try_from(u32::from(c)).ok()),
        Encoding::Windows1252 => single_bytes(text, cp1252_byte),
    }
}

fn single_bytes(text: &str, byte: impl Fn(char) -> Option<u8>) -> Result<Vec<u8>, Unmappable> {
    let mut out = Vec::with_capacity(text.len());
    for (at, ch) in text.char_indices() {
        out.push(byte(ch).ok_or_else(|| place(&text[..at], ch))?);
    }
    Ok(out)
}

/// Lines end with LF, CR LF or CR, as in the editor.
fn place(before: &str, ch: char) -> Unmappable {
    let breaks = before.replace("\r\n", "\n").replace('\r', "\n");
    let start = breaks.rfind('\n').map_or(0, |i| i + 1);
    Unmappable {
        ch,
        line: breaks.matches('\n').count() + 1,
        column: breaks[start..].chars().count() + 1,
    }
}
