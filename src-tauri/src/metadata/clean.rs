//! Makes a metadata value usable as part of a file name and reads its dates
//! (design 083 E-f, E-i).

use icu_normalizer::ComposingNormalizerBorrowed;
use regex::Regex;
use serde::Serialize;
use std::sync::LazyLock;

/// Code points of a cleaned name part.
pub const MAX_SAFE_CHARS: usize = 120;

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct MetaDate {
    pub y: u16,
    pub mo: u8,
    pub d: u8,
    pub h: u8,
    pub mi: u8,
    pub s: u8,
    pub has_time: bool,
}

/// Line separators and the characters that turn the reading direction (spoofing).
fn is_invisible_control(c: char) -> bool {
    c.is_control()
        || matches!(c, '\u{2028}' | '\u{2029}' | '\u{200e}' | '\u{200f}' | '\u{202a}'..='\u{202e}' | '\u{2066}'..='\u{2069}')
}

/// The value as part of a file name, in the order of design 083 E-i. Empty means that
/// nothing usable is left. `plan_rename` still checks the finished name.
pub fn safe_name(text: &str) -> String {
    let composed = ComposingNormalizerBorrowed::new_nfc().normalize(text);
    let replaced: String = composed
        .chars()
        .filter(|&c| !is_invisible_control(c))
        .map(|c| match c {
            '/' | '\\' | ':' | '*' | '?' | '"' | '<' | '>' | '|' => '-',
            c => c,
        })
        .collect();
    let collapsed = replaced.split_whitespace().collect::<Vec<_>>().join(" ");
    let cut: String = collapsed
        .trim_start_matches(['.', ' '])
        .chars()
        .take(MAX_SAFE_CHARS)
        .collect();
    cut.trim_end_matches(['.', ' ']).to_string()
}

/// `YYYY:MM:DD[ HH:MM[:SS[.fff]][Z|±HH:MM]]`; without seconds they are 0, the offset is
/// not applied.
static DATE: LazyLock<Regex> = LazyLock::new(|| {
    Regex::new(concat!(
        "^([0-9]{4}):([0-9]{2}):([0-9]{2})",
        "(?: ([0-9]{2}):([0-9]{2})(?::([0-9]{2})",
        r"(?:\.[0-9]+)?)?(?:Z|[+-][0-9]{2}:[0-9]{2})?)?$",
    ))
    .expect("the date pattern is constant")
});

pub fn parse_date(text: &str) -> Option<MetaDate> {
    let found = DATE.captures(text.trim())?;
    let number = |i: usize| {
        found
            .get(i)
            .map_or(Some(0), |m| m.as_str().parse::<u16>().ok())
    };
    let part = |i: usize, range: std::ops::RangeInclusive<u8>| {
        let n = u8::try_from(number(i)?).ok()?;
        range.contains(&n).then_some(n)
    };
    Some(MetaDate {
        y: number(1).filter(|&y| y > 0)?,
        mo: part(2, 1..=12)?,
        d: part(3, 1..=31)?,
        h: part(4, 0..=23)?,
        mi: part(5, 0..=59)?,
        s: part(6, 0..=60)?,
        has_time: found.get(4).is_some(),
    })
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn catalogue() {
        let cases: Vec<serde_json::Value> =
            serde_json::from_str(include_str!("testdata/clean.cases.json")).unwrap();
        assert!(!cases.is_empty());
        for case in cases {
            let input = case["input"].as_str().unwrap();
            let expected = case["expected"].as_str().unwrap();
            assert_eq!(safe_name(input), expected, "{}", case["name"]);
        }
    }

    #[test]
    fn long_values_are_cut_to_120_code_points() {
        assert_eq!(safe_name(&"x".repeat(400)), "x".repeat(120));
        assert_eq!(safe_name(&"😀".repeat(400)), "😀".repeat(120));
        // the cut must not leave a trailing space or dot behind
        let text = format!("{} . tail", "x".repeat(118));
        assert_eq!(safe_name(&text), "x".repeat(118));
    }

    fn date(h: u8, mi: u8, s: u8, has_time: bool) -> Option<MetaDate> {
        Some(MetaDate {
            y: 2026,
            mo: 8,
            d: 14,
            h,
            mi,
            s,
            has_time,
        })
    }

    #[test]
    fn dates_keep_the_digits_as_written() {
        let full = date(17, 3, 22, true);
        for text in [
            "2026:08:14 17:03:22",
            "2026:08:14 17:03:22.45",
            "2026:08:14 17:03:22+02:00",
            "2026:08:14 17:03:22.45-05:30",
            "2026:08:14 17:03:22Z",
        ] {
            assert_eq!(parse_date(text), full, "{text}");
        }
        assert_eq!(parse_date("2026:08:14"), date(0, 0, 0, false));
        // ID3v2.4 and XMP may leave the seconds out
        for text in [
            "2026:08:14 17:03",
            "2026:08:14 17:03Z",
            "2026:08:14 17:03+02:00",
        ] {
            assert_eq!(parse_date(text), date(17, 3, 0, true), "{text}");
        }
    }

    #[test]
    fn what_is_no_date() {
        for text in [
            "",
            "1980",
            "0000:00:00 00:00:00",
            "0000:00:00",
            "2026:13:01",
            "2026:00:10",
            "2026:08:32",
            "2026:08:14 24:00:00",
            "2026:08:14 17:60:00",
            "2026:08:14 17",
            "2026:08:14 17:03:",
            "2026:08:14 17:03.5",
            "2026:08:14 17:60",
            "2026:08:14 17:03:22 later",
            "2026:08:14 17:03:22.",
            "2026:08:14 17:03:22+2",
            "2026-08-14",
            "２０２６:08:14",
            "ümlaut 2026",
        ] {
            assert_eq!(parse_date(text), None, "{text}");
        }
    }
}
