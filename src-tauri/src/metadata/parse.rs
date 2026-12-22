//! ExifTool's `-json -l -G0:1` output (design 083 §3). It is foreign data: sizes and
//! counts are bounded, nesting is dropped and only the files asked for are kept.

use serde::de::{Deserializer, IgnoredAny, MapAccess, SeqAccess, Visitor};
use serde::{Deserialize, Serialize};
use serde_json::value::RawValue;
use std::borrow::Cow;
use std::collections::HashMap;
use std::fmt;

/// Output of one portion; anything longer is not looked at.
pub const MAX_OUTPUT_BYTES: usize = 32 * 1024 * 1024;
pub const MAX_TAGS: usize = 2000;
/// Characters of a value.
pub const MAX_VALUE_CHARS: usize = 4096;
/// Characters of a tag or group name; a longer one drops the tag.
pub const MAX_NAME_CHARS: usize = 64;

#[derive(Debug, Clone, PartialEq, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct MetaTag {
    pub group0: String,
    pub group1: String,
    pub name: String,
    /// The print value.
    pub text: String,
    /// The raw value, only where ExifTool says it differs.
    pub raw: Option<String>,
    pub binary: bool,
    pub truncated: bool,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize)]
#[serde(rename_all = "lowercase")]
pub enum MetaState {
    Ok,
    Unreadable,
    Skipped,
}

#[derive(Debug, Clone, PartialEq)]
pub struct FileMeta {
    pub state: MetaState,
    pub tags: Vec<MetaTag>,
}

/// One entry per requested path, in that order. A path without an object of its own is
/// unreadable, and so is every path when the output is not one whole JSON array.
/// Only the tests take this shortcut; reading needs to know whether the array was whole.
#[cfg(test)]
pub fn parse_output(bytes: &[u8], requested: &[String]) -> Vec<FileMeta> {
    parse_complete(bytes, requested).unwrap_or_else(|| {
        let unreadable = FileMeta {
            state: MetaState::Unreadable,
            tags: Vec::new(),
        };
        vec![unreadable; requested.len()]
    })
}

/// One entry per requested path, in that order; a path without an object of its own is
/// unreadable. `None` when `bytes` are not one complete array of at most
/// [`MAX_OUTPUT_BYTES`] – then nothing in it says anything about a single file.
pub fn parse_complete(bytes: &[u8], requested: &[String]) -> Option<Vec<FileMeta>> {
    let unreadable = FileMeta {
        state: MetaState::Unreadable,
        tags: Vec::new(),
    };
    let mut wanted: HashMap<Cow<str>, Vec<usize>> = HashMap::new();
    for (i, path) in requested.iter().enumerate() {
        wanted.entry(as_reported(path)).or_default().push(i);
    }
    let mut found = vec![None; requested.len()];
    if bytes.len() > MAX_OUTPUT_BYTES {
        return None;
    }
    {
        let text = String::from_utf8_lossy(bytes);
        let mut json = serde_json::Deserializer::from_str(&text);
        let files = Files {
            wanted: &wanted,
            found: &mut found,
        };
        json.deserialize_seq(files).ok()?;
        json.end().ok()?;
    }
    Some(
        found
            .into_iter()
            .map(|meta| meta.unwrap_or_else(|| unreadable.clone()))
            .collect(),
    )
}

/// ExifTool writes forward slashes into `SourceFile` on Windows.
fn as_reported(path: &str) -> Cow<'_, str> {
    if cfg!(windows) {
        Cow::Owned(path.replace('\\', "/"))
    } else {
        Cow::Borrowed(path)
    }
}

/// The outer array, one object per file; each is kept only if it was asked for.
struct Files<'a> {
    wanted: &'a HashMap<Cow<'a, str>, Vec<usize>>,
    found: &'a mut [Option<FileMeta>],
}

impl<'de> Visitor<'de> for Files<'_> {
    type Value = ();

    fn expecting(&self, f: &mut fmt::Formatter) -> fmt::Result {
        f.write_str("an array of files")
    }

    fn visit_seq<A: SeqAccess<'de>>(self, mut seq: A) -> Result<(), A::Error> {
        while let Some(element) = seq.next_element::<&RawValue>()? {
            // anything that is not an object fails here and is left out
            let Ok((Some(source), meta)) =
                serde_json::Deserializer::from_str(element.get()).deserialize_map(File)
            else {
                continue;
            };
            for &i in self
                .wanted
                .get(as_reported(&source).as_ref())
                .into_iter()
                .flatten()
            {
                // the first object of a path wins
                self.found[i].get_or_insert_with(|| meta.clone());
            }
        }
        Ok(())
    }
}

/// One object: `SourceFile` and the tags in the order written (a map would sort them).
/// ExifTool also writes one for a file it could not open or make sense of, with a tag
/// `Error` of its own: that file is unreadable, it is not a file without values.
struct File;

impl<'de> Visitor<'de> for File {
    type Value = (Option<String>, FileMeta);

    fn expecting(&self, f: &mut fmt::Formatter) -> fmt::Result {
        f.write_str("the object of a file")
    }

    fn visit_map<A: MapAccess<'de>>(self, mut map: A) -> Result<Self::Value, A::Error> {
        let mut source = None;
        let mut tags = Vec::new();
        let mut failed = false;
        while let Some(key) = map.next_key::<String>()? {
            if key == "SourceFile" {
                source = serde_json::from_str(map.next_value::<&RawValue>()?.get()).ok();
                continue;
            }
            let names = groups_and_name(&key);
            failed |= names.is_some_and(is_error);
            match names {
                Some(names) if tags.len() < MAX_TAGS => {
                    tags.extend(tag(names, map.next_value()?));
                }
                _ => {
                    map.next_value::<IgnoredAny>()?;
                }
            }
        }
        let meta = if failed {
            FileMeta {
                state: MetaState::Unreadable,
                tags: Vec::new(),
            }
        } else {
            FileMeta {
                state: MetaState::Ok,
                tags,
            }
        };
        Ok((source, meta))
    }
}

/// `Family0:Family1:Tag`, or `Group:Tag` where both families have the same name.
fn groups_and_name(key: &str) -> Option<[&str; 3]> {
    let parts: Vec<&str> = key.splitn(4, ':').collect();
    let names = match parts[..] {
        [group, name] => [group, group, name],
        [group0, group1, name] => [group0, group1, name],
        _ => return None,
    };
    names
        .iter()
        .all(|n| !n.is_empty() && n.chars().count() <= MAX_NAME_CHARS)
        .then_some(names)
}

/// ExifTool's own message that it did not read the file (a `Warning` is none).
fn is_error([group0, group1, name]: [&str; 3]) -> bool {
    name.eq_ignore_ascii_case("Error")
        && [group0, group1]
            .iter()
            .any(|g| g.eq_ignore_ascii_case("ExifTool"))
}

#[derive(Deserialize)]
struct Fields<'a> {
    #[serde(borrow)]
    val: Option<&'a RawValue>,
    #[serde(borrow)]
    num: Option<&'a RawValue>,
}

/// `{ "desc", "val", "num"? }`; without a usable `val` there is no tag.
fn tag([group0, group1, name]: [&str; 3], value: &RawValue) -> Option<MetaTag> {
    let fields: Fields = serde_json::from_str(value.get()).ok()?;
    let (text, mut truncated) = plain(fields.val?)?;
    let raw = fields.num.and_then(plain).map(|(raw, cut)| {
        truncated |= cut;
        raw
    });
    Some(MetaTag {
        group0: group0.into(),
        group1: group1.into(),
        name: name.into(),
        binary: text.starts_with("(Binary data "),
        text,
        raw,
        truncated,
    })
}

/// A value as text and whether it was cut: a string, a number as written, a boolean or a
/// list of these. Objects and `null` are nothing.
fn plain(value: &RawValue) -> Option<(String, bool)> {
    let json = value.get();
    let text = match json.as_bytes().first()? {
        b'"' => serde_json::from_str::<String>(json).ok()?,
        b'[' => {
            return serde_json::Deserializer::from_str(json)
                .deserialize_seq(List)
                .ok();
        }
        b'{' | b'n' => return None,
        _ => json.to_string(),
    };
    Some(cut(text))
}

fn cut(mut text: String) -> (String, bool) {
    let end = text.char_indices().nth(MAX_VALUE_CHARS).map(|(at, _)| at);
    if let Some(end) = end {
        text.truncate(end);
    }
    (text, end.is_some())
}

/// Joins a list with ", " until the value is full; nested lists are dropped.
struct List;

impl<'de> Visitor<'de> for List {
    type Value = (String, bool);

    fn expecting(&self, f: &mut fmt::Formatter) -> fmt::Result {
        f.write_str("a list of values")
    }

    fn visit_seq<A: SeqAccess<'de>>(self, mut seq: A) -> Result<Self::Value, A::Error> {
        let mut joined = String::new();
        let mut truncated = false;
        let mut first = true;
        while let Some(item) = seq.next_element::<&RawValue>()? {
            if truncated || item.get().starts_with('[') {
                continue;
            }
            let Some((text, item_cut)) = plain(item) else {
                continue;
            };
            if !first {
                joined.push_str(", ");
            }
            first = false;
            joined.push_str(&text);
            let (kept, cut_here) = cut(joined);
            joined = kept;
            truncated = item_cut || cut_here;
        }
        Ok((joined, truncated))
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    const RECORDINGS: [(&str, &str); 9] = [
        ("photo.jpg", include_str!("testdata/photo.jpg.json")),
        ("song.mp3", include_str!("testdata/song.mp3.json")),
        ("report.pdf", include_str!("testdata/report.pdf.json")),
        ("doc.docx", include_str!("testdata/doc.docx.json")),
        ("voice.m4a", include_str!("testdata/voice.m4a.json")),
        ("voice.flac", include_str!("testdata/voice.flac.json")),
        ("photo.heic", include_str!("testdata/photo.heic.json")),
        ("broken.jpg", include_str!("testdata/broken.jpg.json")),
        ("plain.txt", include_str!("testdata/plain.txt.json")),
    ];

    fn recording(name: &str) -> FileMeta {
        let json = RECORDINGS.iter().find(|r| r.0 == name).unwrap().1;
        parse_output(json.as_bytes(), &[format!("/samples/{name}")]).remove(0)
    }

    fn tag<'a>(meta: &'a FileMeta, group1: &str, name: &str) -> &'a MetaTag {
        meta.tags
            .iter()
            .find(|t| t.group1 == group1 && t.name == name)
            .unwrap_or_else(|| panic!("no {group1}:{name}"))
    }

    /// `[{"SourceFile":"/a", <body>}]`, read for `/a`.
    fn one(body: &str) -> FileMeta {
        let json = format!(r#"[{{"SourceFile":"/a",{body}}}]"#);
        parse_output(json.as_bytes(), &["/a".to_string()]).remove(0)
    }

    fn unreadable() -> FileMeta {
        FileMeta {
            state: MetaState::Unreadable,
            tags: Vec::new(),
        }
    }

    #[test]
    fn every_recording_is_read() {
        for (name, json) in RECORDINGS {
            let meta = recording(name);
            assert_eq!(meta.state, MetaState::Ok, "{name}");
            // every key but SourceFile is a tag
            let keys = json.matches("\"desc\":").count();
            assert_eq!(meta.tags.len(), keys, "{name}");
        }
    }

    /// Recorded from a file without read permission: ExifTool still names it.
    #[test]
    fn a_file_exiftool_could_not_open_is_unreadable() {
        let json = include_str!("testdata/locked.jpg.json");
        assert!(json.contains("Error opening file"));
        let got = parse_output(json.as_bytes(), &["/samples/locked.jpg".to_string()]);
        assert_eq!(got, [unreadable()]);
    }

    #[test]
    fn exiftools_own_error_makes_a_file_unreadable_whatever_it_says() {
        for error in [
            r#""ExifTool:Error":{"desc":"Error","val":"File is empty"}"#,
            r#""exiftool:ERROR":{"val":"File format error"}"#,
            r#""ExifTool:ExifTool:Error":{"val":null}"#,
            r#""ExifTool:Error":7"#,
        ] {
            let body = format!(r#""X:A":{{"val":1}},{error},"X:B":{{"val":2}}"#);
            assert_eq!(one(&body), unreadable(), "{error}");
        }
        // also behind more tags than are kept
        let mut body: Vec<String> = (0..=MAX_TAGS)
            .map(|i| format!(r#""X:T{i}":{{"val":{i}}}"#))
            .collect();
        body.push(r#""ExifTool:Error":{"val":"File format error"}"#.into());
        assert_eq!(one(&body.join(",")), unreadable());
        // a warning is none, nor is a tag of the file with this name
        for fine in ["ExifTool:Warning", "XMP:XMP-x:Error", "Error:ExifTool"] {
            let meta = one(&format!(r#""{fine}":{{"val":"x"}}"#));
            assert_eq!((meta.state, meta.tags.len()), (MetaState::Ok, 1), "{fine}");
        }
    }

    #[test]
    fn keys_with_one_and_two_groups() {
        let meta = recording("photo.jpg");
        let model = tag(&meta, "IFD0", "Model");
        assert_eq!(
            (model.group0.as_str(), model.text.as_str()),
            ("EXIF", "X-T5")
        );
        assert_eq!(model.raw, None);
        assert_eq!(tag(&meta, "File", "FileType").group0, "File");
        assert_eq!(tag(&meta, "System", "FileName").group0, "File");
    }

    #[test]
    fn numbers_arrays_raw_values_and_line_breaks() {
        let photo = recording("photo.jpg");
        assert_eq!(tag(&photo, "File", "ImageWidth").text, "32");
        assert_eq!(tag(&photo, "JFIF", "JFIFVersion").text, "1.01");
        assert_eq!(
            tag(&photo, "GPS", "GPSLatitude").raw.as_deref(),
            Some("48.137")
        );
        assert_eq!(tag(&photo, "IFD0", "Artist").text, "Evil/Name\nLine2");
        let voice = recording("voice.m4a");
        assert_eq!(
            tag(&voice, "QuickTime", "CompatibleBrands").text,
            "M4A , mp42, isom"
        );
        // `StructFormat=JSONQ`: as the file has it, not JSON's `false`
        let song = recording("song.mp3");
        assert_eq!(tag(&song, "MPEG", "CopyrightFlag").text, "False");
        let meta = one(r#""X:A":{"val":1.10,"num":[1,2]},"X:B":{"val":false}"#);
        assert_eq!(meta.tags[0].text, "1.10", "a number stays as written");
        assert_eq!(meta.tags[0].raw.as_deref(), Some("1, 2"));
        assert_eq!(meta.tags[1].text, "false");
    }

    #[test]
    fn binary_placeholders_are_marked() {
        let meta = one(
            r#""X:A":{"val":"(Binary data 12 bytes, use -b option to extract)"},"X:B":{"val":"Binary"}"#,
        );
        assert!(meta.tags[0].binary);
        assert!(!meta.tags[1].binary);
    }

    #[test]
    fn tags_keep_the_order_of_the_output() {
        let meta = one(r#""Z:Zeta":{"val":1},"A:Alpha":{"val":2},"M:Mid":{"val":3}"#);
        let names: Vec<&str> = meta.tags.iter().map(|t| t.name.as_str()).collect();
        assert_eq!(names, ["Zeta", "Alpha", "Mid"]);
    }

    #[test]
    fn answers_in_the_order_of_the_request() {
        let json = br#"[{"SourceFile":"/b","X:N":{"val":"b"}},
                        {"SourceFile":"/foreign","X:N":{"val":"f"}},
                        {"SourceFile":"/a","X:N":{"val":"a"}},
                        {"SourceFile":"/a","X:N":{"val":"second"}},
                        {"X:N":{"val":"nameless"}}, 7, "x", [1]]"#;
        let requested: Vec<String> = ["/a", "/missing", "/b", "/a"].map(String::from).into();
        let metas = parse_output(json, &requested);
        assert_eq!(metas.len(), 4);
        assert_eq!(metas[0].tags[0].text, "a");
        assert_eq!(metas[1], unreadable());
        assert_eq!(metas[2].tags[0].text, "b");
        assert_eq!(metas[3], metas[0]);
    }

    #[test]
    fn what_is_not_json_makes_every_file_unreadable() {
        let whole = RECORDINGS[0].1.as_bytes();
        let requested = ["/samples/photo.jpg".to_string()];
        let mut garbage = whole.to_vec();
        garbage.extend_from_slice(b"oops");
        for bytes in [
            &whole[..whole.len() / 2],
            b"",
            b"{}",
            b"Error: no",
            &garbage,
        ] {
            assert_eq!(parse_output(bytes, &requested), [unreadable()]);
        }
        let mut huge = whole.to_vec();
        huge.resize(MAX_OUTPUT_BYTES + 1, b' ');
        assert_eq!(parse_output(&huge, &requested), [unreadable()]);
    }

    #[test]
    fn bytes_that_are_not_utf8_are_replaced() {
        let json = b"[{\"SourceFile\":\"/a\",\"X:A\":{\"val\":\"a\xffb\"}}]";
        let meta = parse_output(json, &["/a".to_string()]).remove(0);
        assert_eq!(meta.tags[0].text, "a\u{fffd}b");
    }

    #[test]
    fn at_most_2000_tags() {
        let body: Vec<String> = (0..100_000)
            .map(|i| format!(r#""X:T{i}":{{"val":{i}}}"#))
            .collect();
        let meta = one(&body.join(","));
        assert_eq!(meta.tags.len(), MAX_TAGS);
        assert_eq!(meta.tags[1999].name, "T1999");
    }

    #[test]
    fn long_values_are_cut_and_marked() {
        let long = "ü".repeat(5 * 1024 * 1024);
        let meta = one(&format!(
            r#""X:A":{{"val":"{long}"}},"X:B":{{"val":"b","num":"{long}"}},"X:C":{{"val":"c"}}"#
        ));
        assert_eq!(meta.tags[0].text, "ü".repeat(MAX_VALUE_CHARS));
        assert!(meta.tags[0].truncated);
        assert_eq!(meta.tags[1].raw.as_ref().unwrap().chars().count(), 4096);
        assert!(meta.tags[1].truncated);
        assert!(!meta.tags[2].truncated);
        let many = vec!["\"abcdefgh\""; 10_000].join(",");
        let list = one(&format!(r#""X:L":{{"val":[{many}]}}"#));
        assert_eq!(list.tags[0].text.chars().count(), MAX_VALUE_CHARS);
        assert!(list.tags[0].truncated);
    }

    #[test]
    fn nesting_is_dropped() {
        let deep = format!("{}{}", "[".repeat(100_000), "]".repeat(100_000));
        let meta = one(&format!(
            r#""X:Object":{{"val":{{"a":1}}}},"X:Deep":{{"val":{deep}}},
               "X:List":{{"val":["a",{{"b":1}},["c"],"d"]}},"X:Num":{{"val":"v","num":{{}}}},
               "X:NoVal":{{"desc":"d"}},"X:Bare":"text","X:Deeper":{deep}"#
        ));
        let read: Vec<(&str, &str)> = meta
            .tags
            .iter()
            .map(|t| (t.name.as_str(), t.text.as_str()))
            .collect();
        assert_eq!(read, [("Deep", ""), ("List", "a, d"), ("Num", "v")]);
        assert_eq!(meta.tags[2].raw, None);
    }

    #[test]
    fn keys_that_are_no_tag_names_are_dropped() {
        let long = "n".repeat(MAX_NAME_CHARS + 1);
        let max = "n".repeat(MAX_NAME_CHARS);
        let meta = one(&format!(
            r#""Alone":{{"val":1}},"A:B:C:D":{{"val":1}},":x":{{"val":1}},"X:":{{"val":1}},
               "X:{long}":{{"val":1}},"{long}:x":{{"val":1}},"X:{long}:x":{{"val":1}},
               "{max}:{max}:{max}":{{"val":1}}"#
        ));
        assert_eq!(meta.tags.len(), 1);
        assert_eq!(meta.tags[0].name, max);
    }

    #[cfg(windows)]
    #[test]
    fn exiftool_answers_with_forward_slashes_on_windows() {
        let json = br#"[{"SourceFile":"C:/a/b.jpg"}]"#;
        let metas = parse_output(json, &[r"C:\a\b.jpg".to_string()]);
        assert_eq!(metas[0].state, MetaState::Ok);
    }
}
