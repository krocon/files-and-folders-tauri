//! Placeholder keys (`Tag`, `Group:Tag`, `@taken`, `@track`) and their lookup in what
//! was read (design 083 E-b). A key is data looked up here, never an argument.

use super::clean::{MetaDate, parse_date, safe_name};
use super::parse::{FileMeta, MAX_NAME_CHARS, MetaTag};
use serde::Serialize;

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum MetaKey {
    Tag {
        group: Option<String>,
        name: String,
    },
    /// `@taken`: when the picture or video was recorded.
    Taken,
    /// `@track`: the title number, two digits.
    Track,
}

/// Tags of the file system (name, folder – it holds the full path) and ExifTool's own
/// messages are never given out: a key that names such a group has no value.
const BARRED_GROUPS: [&str; 2] = ["System", "ExifTool"];
/// `@taken`, the best first.
const TAKEN: [&str; 3] = ["DateTimeOriginal", "CreateDate", "MediaCreateDate"];
/// `@track`; names match in any case, so this covers `Tracknumber` too.
const TRACK: [&str; 2] = ["Track", "TrackNumber"];

fn is_barred(group: &str) -> bool {
    BARRED_GROUPS.iter().any(|b| b.eq_ignore_ascii_case(group))
}

/// `[A-Za-z][A-Za-z0-9_-]*`, at most [`MAX_NAME_CHARS`].
fn is_name(text: &str) -> bool {
    text.len() <= MAX_NAME_CHARS
        && text.starts_with(|c: char| c.is_ascii_alphabetic())
        && text
            .chars()
            .all(|c| c.is_ascii_alphanumeric() || c == '_' || c == '-')
}

impl MetaKey {
    pub fn parse(text: &str) -> Result<MetaKey, String> {
        if text.eq_ignore_ascii_case("@taken") {
            return Ok(MetaKey::Taken);
        }
        if text.eq_ignore_ascii_case("@track") {
            return Ok(MetaKey::Track);
        }
        let (group, name) = match text.split_once(':') {
            Some((group, name)) => (Some(group), name),
            None => (None, text),
        };
        if !is_name(name) || group.is_some_and(|g| !is_name(g)) {
            return Err("not a metadata key".into());
        }
        Ok(MetaKey::Tag {
            group: group.map(String::from),
            name: name.into(),
        })
    }

    /// Names a barred group: it never has a value, whatever the file holds.
    pub fn is_barred(&self) -> bool {
        matches!(self, MetaKey::Tag { group: Some(group), .. } if is_barred(group))
    }
}

#[derive(Debug, Clone, PartialEq, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct MetaValue {
    pub text: String,
    /// `text` as part of a file name, never empty.
    pub safe: String,
    pub raw: Option<String>,
    pub date: Option<MetaDate>,
}

/// The tags of this name in the order ExifTool gave them, without the barred groups.
/// A group matches family 0 or 1.
fn named<'a>(
    meta: &'a FileMeta,
    group: Option<&'a str>,
    name: &'a str,
) -> impl Iterator<Item = &'a MetaTag> {
    meta.tags.iter().filter(move |t| {
        t.name.eq_ignore_ascii_case(name)
            && !is_barred(&t.group0)
            && !is_barred(&t.group1)
            && group.is_none_or(|g| {
                t.group0.eq_ignore_ascii_case(g) || t.group1.eq_ignore_ascii_case(g)
            })
    })
}

/// `None` for binary data, an all-zero date and a text of which nothing is left – also one
/// without any letter or digit, such as the blank date of a camera without a set clock.
fn value_of(tag: &MetaTag) -> Option<MetaValue> {
    let source = tag.raw.as_deref().unwrap_or(&tag.text);
    if tag.binary || source.starts_with("0000:00:00") {
        return None;
    }
    let safe = safe_name(&tag.text);
    safe.contains(char::is_alphanumeric).then(|| MetaValue {
        text: tag.text.clone(),
        safe,
        raw: tag.raw.clone(),
        date: parse_date(source),
    })
}

/// "3/12" and "3 of 12" (QuickTime) are "03"; anything but digits before that is no number.
fn track_of(tag: &MetaTag) -> Option<MetaValue> {
    let number = tag.text.split('/').next()?.split(" of ").next()?.trim();
    if number.is_empty() || !number.bytes().all(|b| b.is_ascii_digit()) {
        return None;
    }
    let padded = format!("{number:0>2}");
    Some(MetaValue {
        safe: safe_name(&padded),
        text: padded,
        raw: None,
        date: None,
    })
}

/// A plain key takes the first entry of its name. The collective keys go on to the next
/// entry until one of them is usable.
pub fn lookup(meta: &FileMeta, key: &MetaKey) -> Option<MetaValue> {
    match key {
        MetaKey::Tag { group, name } => named(meta, group.as_deref(), name)
            .next()
            .and_then(value_of),
        MetaKey::Taken => TAKEN
            .into_iter()
            .flat_map(|name| named(meta, None, name))
            .filter_map(value_of)
            .find(|v| v.date.is_some()),
        MetaKey::Track => TRACK
            .into_iter()
            .flat_map(|name| named(meta, None, name))
            .find_map(track_of),
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::metadata::parse::{MetaState, MetaTag};

    #[test]
    fn catalogue() {
        let cases: Vec<serde_json::Value> =
            serde_json::from_str(include_str!("testdata/keys.cases.json")).unwrap();
        assert!(!cases.is_empty());
        for case in cases {
            let input = case["input"].as_str().unwrap();
            let expected = match (case["special"].as_str(), case["name"].as_str()) {
                (Some("taken"), _) => Some(MetaKey::Taken),
                (Some("track"), _) => Some(MetaKey::Track),
                (_, Some(name)) => Some(MetaKey::Tag {
                    group: case["group"].as_str().map(String::from),
                    name: name.into(),
                }),
                _ => None,
            };
            assert_eq!(MetaKey::parse(input).ok(), expected, "{input:?}");
        }
    }

    fn tag(groups: &str, name: &str, text: &str) -> MetaTag {
        let (group0, group1) = groups.split_once(':').unwrap_or((groups, groups));
        MetaTag {
            group0: group0.into(),
            group1: group1.into(),
            name: name.into(),
            text: text.into(),
            raw: None,
            binary: false,
            truncated: false,
        }
    }

    fn meta(tags: Vec<MetaTag>) -> FileMeta {
        FileMeta {
            state: MetaState::Ok,
            tags,
        }
    }

    fn value(meta: &FileMeta, key: &str) -> Option<MetaValue> {
        lookup(meta, &MetaKey::parse(key).unwrap())
    }

    fn safe(meta: &FileMeta, key: &str) -> Option<String> {
        value(meta, key).map(|v| v.safe)
    }

    #[test]
    fn the_first_entry_wins() {
        let meta = meta(vec![
            tag("EXIF:ExifIFD", "CreateDate", "2026:08:14 17:03:25"),
            tag("XMP:XMP-xmp", "CreateDate", "2020:01:01 00:00:00"),
            tag("EXIF:IFD0", "Artist", "  .. "),
            tag("XMP:XMP-dc", "Artist", "second"),
        ]);
        assert_eq!(safe(&meta, "CreateDate").unwrap(), "2026-08-14 17-03-25");
        // the first entry, even if nothing is left of it
        assert_eq!(value(&meta, "Artist"), None);
        assert_eq!(value(&meta, "Missing"), None);
    }

    #[test]
    fn a_group_is_family_0_or_1_in_any_case() {
        let meta = meta(vec![
            tag("EXIF:ExifIFD", "CreateDate", "a"),
            tag("XMP:XMP-xmp", "CreateDate", "b"),
        ]);
        for (key, expected) in [
            ("exif:createdate", "a"),
            ("ExifIFD:CreateDate", "a"),
            ("XMP:CreateDate", "b"),
            ("xmp-XMP:CreateDate", "b"),
        ] {
            assert_eq!(safe(&meta, key).unwrap(), expected, "{key}");
        }
        assert_eq!(value(&meta, "ID3:CreateDate"), None);
    }

    #[test]
    fn a_value_carries_text_safe_raw_and_date() {
        let mut latitude = tag("EXIF:GPS", "GPSLatitude", "48 deg 8' 13.20\"");
        latitude.raw = Some("48.137".into());
        let meta = meta(vec![
            latitude,
            tag("PDF", "CreateDate", "2026:08:14 17:03:22+02:00"),
        ]);
        let v = value(&meta, "GPSLatitude").unwrap();
        assert_eq!(v.text, "48 deg 8' 13.20\"");
        assert_eq!(v.safe, "48 deg 8' 13.20-");
        assert_eq!(v.raw.as_deref(), Some("48.137"));
        assert_eq!(v.date, None);
        let date = value(&meta, "CreateDate").unwrap().date.unwrap();
        assert_eq!((date.y, date.h, date.has_time), (2026, 17, true));
    }

    #[test]
    fn the_date_comes_from_the_raw_value() {
        let mut shown = tag("X", "When", "last summer");
        shown.raw = Some("2025:07:01".into());
        let date = value(&meta(vec![shown]), "When").unwrap().date.unwrap();
        assert_eq!((date.y, date.mo, date.has_time), (2025, 7, false));
    }

    #[test]
    fn a_zero_date_and_binary_data_are_no_value() {
        let mut thumb = tag("EXIF:IFD1", "Thumbnail", "(Binary data 9 bytes)");
        thumb.binary = true;
        let meta = meta(vec![tag("X", "CreateDate", "0000:00:00 00:00:00"), thumb]);
        assert_eq!(value(&meta, "CreateDate"), None);
        assert_eq!(value(&meta, "Thumbnail"), None);
    }

    /// Cameras without a set clock write a date of blanks.
    #[test]
    fn a_text_without_a_letter_or_digit_is_no_value() {
        for text in ["    :  :     :  :  ", "---", ". .", "?!"] {
            let meta = meta(vec![tag("X", "DateTimeOriginal", text)]);
            assert_eq!(value(&meta, "DateTimeOriginal"), None, "{text:?}");
            assert_eq!(value(&meta, "@taken"), None, "{text:?}");
        }
        // the raw value alone does not make it one
        let mut shown = tag("X", "Artist", "---");
        shown.raw = Some("7".into());
        assert_eq!(value(&meta(vec![shown]), "Artist"), None);
        for text in ["-7-", "é", "東京", "٣"] {
            let meta = meta(vec![tag("X", "Artist", text)]);
            assert_eq!(safe(&meta, "Artist").as_deref(), Some(text));
        }
    }

    #[test]
    fn system_and_exiftool_tags_are_never_given_out() {
        let meta = meta(vec![
            tag("File:System", "FileName", "secret.jpg"),
            tag("File:System", "Directory", "/home/me"),
            tag("ExifTool", "Warning", "oh"),
            tag("x:SYSTEM", "Title", "no"),
            tag("XMP:XMP-dc", "Title", "yes"),
        ]);
        for key in [
            "FileName",
            "File:FileName",
            "Directory",
            "Warning",
            "System:FileName",
            "system:Directory",
            "ExifTool:Warning",
        ] {
            assert_eq!(value(&meta, key), None, "{key}");
        }
        assert_eq!(safe(&meta, "Title").unwrap(), "yes");
    }

    #[test]
    fn taken_tries_three_tags_in_turn() {
        let original = tag("EXIF:ExifIFD", "DateTimeOriginal", "2026:01:01 00:00:01");
        let created = tag("EXIF:ExifIFD", "CreateDate", "2026:01:02 00:00:02");
        let media = tag("QuickTime:Track1", "MediaCreateDate", "2026:01:03 00:00:03");
        let day = |tags: Vec<MetaTag>| value(&meta(tags), "@taken").map(|v| v.date.unwrap().d);
        assert_eq!(day(vec![media.clone(), created.clone(), original]), Some(1));
        assert_eq!(day(vec![media.clone(), created]), Some(2));
        assert_eq!(day(vec![media.clone()]), Some(3));
        assert_eq!(day(vec![]), None);
        // what is no date does not stop the chain
        let zero = tag("X", "DateTimeOriginal", "0000:00:00 00:00:00");
        let year = tag("Composite", "DateTimeOriginal", "1980");
        assert_eq!(day(vec![zero.clone(), year.clone(), media]), Some(3));
        assert_eq!(day(vec![zero, year]), None);
    }

    #[test]
    fn track_is_the_number_before_the_slash() {
        let track = |name: &str, text: &str| safe(&meta(vec![tag("ID3", name, text)]), "@track");
        assert_eq!(track("Track", "3/12").unwrap(), "03");
        assert_eq!(track("TrackNumber", " 7 ").unwrap(), "07");
        assert_eq!(track("Tracknumber", "11").unwrap(), "11");
        assert_eq!(track("Track", "101").unwrap(), "101");
        // how ExifTool prints the QuickTime track atom (M4A, AAC)
        assert_eq!(track("TrackNumber", "3 of 12").unwrap(), "03");
        for text in ["A1", "/12", "", "-3", "3a/12"] {
            assert_eq!(track("Track", text), None, "{text}");
        }
        let both = meta(vec![tag("X", "TrackNumber", "9"), tag("ID3", "Track", "A")]);
        assert_eq!(safe(&both, "@track").unwrap(), "09");
    }
}
