//! What `mo clean --dry-run` reports (design 082 E5): its text and the path list it
//! writes to `~/.config/mole/clean-list.txt`. Both are foreign data: every size and
//! count is bounded, and whatever is not understood for certain makes the report
//! "not recognised" – the dialog then shows Mole's text instead of a table.

use crate::shell::text::strip_ansi;
use serde::Serialize;
use std::path::Path;
use std::time::{Duration, SystemTime};

/// Bytes read of the output and of the list file.
pub const MAX_SOURCE_BYTES: usize = 2 * 1024 * 1024;
pub const MAX_LINES: usize = 20_000;
pub const MAX_LINE_BYTES: usize = 4096;
/// Lines of Mole's text kept for the dialog.
pub const MAX_RAW_LINES: usize = 2000;
/// The list may be this much older than the start of the job (clock granularity).
const LIST_TOLERANCE: Duration = Duration::from_secs(2);
const LIST_HEADER: &str = "# Mole Cleanup Preview - ";

#[derive(Debug, Clone, Default, PartialEq, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct Report {
    /// Random, set by the job: the commands address a row as (id, index).
    pub id: String,
    /// Only then `rows` is a table to trust.
    pub recognised: bool,
    pub rows: Vec<Row>,
    /// Lines of Mole's text without a path of their own.
    pub notes: Vec<Note>,
    pub summary: Option<Summary>,
    /// The patterns Mole reported as active (`↳` lines).
    pub protected: Vec<String>,
    pub system: System,
    /// Entries of the Trash Mole would remove.
    pub trash_items: Option<u64>,
    /// The Trash itself is among `protected`, literally.
    pub trash_protected: bool,
    /// Mole would run other programs ("would clean", "would cleanup").
    pub runs_tools: bool,
    /// Mole's text without colours, at most [`MAX_RAW_LINES`] lines.
    pub raw: Vec<String>,
}

#[derive(Debug, Clone, PartialEq, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct Row {
    pub section: String,
    pub path: String,
    /// As Mole wrote it; empty for the Trash row (a sum of rounded sizes).
    pub size_text: String,
    pub size_bytes: Option<u64>,
    pub note: Option<String>,
    /// The one row that stands for all entries of the Trash (design 082 E7).
    pub trash: bool,
}

#[derive(Debug, Clone, PartialEq, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct Note {
    pub section: String,
    pub text: String,
}

#[derive(Debug, Clone, PartialEq, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct Summary {
    pub space_text: String,
    pub items: u64,
    pub categories: u64,
}

/// Whether Mole would touch system caches (design 082 E11): only `Skipped` allows the
/// real run.
#[derive(Debug, Clone, Copy, Default, PartialEq, Eq, Serialize)]
#[serde(rename_all = "camelCase")]
pub enum System {
    Skipped,
    Included,
    #[default]
    Unknown,
}

/// Mole's output as plain lines: lossy UTF-8, no colours, no control characters, no
/// empty lines; bounded in bytes, lines and line length.
pub fn clean_lines(bytes: &[u8]) -> Vec<String> {
    scan(bytes).0
}

/// The lines and whether a bound was exceeded (then the output is not trusted).
fn scan(bytes: &[u8]) -> (Vec<String>, bool) {
    let mut over = bytes.len() > MAX_SOURCE_BYTES;
    let bytes = &bytes[..bytes.len().min(MAX_SOURCE_BYTES)];
    let text = strip_ansi(&String::from_utf8_lossy(bytes));
    let mut lines = Vec::new();
    for raw in text.split('\n') {
        let mut line: String = raw
            .chars()
            .map(|c| if c == '\t' { ' ' } else { c })
            .filter(|c| !c.is_control())
            .collect();
        line.truncate(line.trim_end().len());
        if line.trim().is_empty() {
            continue;
        }
        if line.len() > MAX_LINE_BYTES {
            over = true;
            let mut cut = MAX_LINE_BYTES;
            while !line.is_char_boundary(cut) {
                cut -= 1;
            }
            line.truncate(cut);
        }
        if lines.len() == MAX_LINES {
            over = true;
            break;
        }
        lines.push(line);
    }
    (lines, over)
}

/// The size at the start of `text` and what follows it: `("48.3MB", bytes, rest)`.
fn leading_size(text: &str) -> Option<(&str, u64, &str)> {
    let digits = text
        .find(|c: char| !(c.is_ascii_digit() || c == '.'))
        .unwrap_or(text.len());
    let number = &text[..digits];
    if number.is_empty()
        || number.len() > 12
        || number.matches('.').count() > 1
        || !number.starts_with(|c: char| c.is_ascii_digit())
    {
        return None;
    }
    let after = &text[digits..];
    let (unit, factor) = [
        // Mole counts like macOS: powers of 1000 (`bytes_to_human` in its `base.sh`)
        ("KB", 1e3),
        ("MB", 1e6),
        ("GB", 1e9),
        ("TB", 1e12),
        ("B", 1.0),
    ]
    .into_iter()
    .find(|(u, _)| after.starts_with(u))?;
    let rest = &after[unit.len()..];
    // "1KBx" is not a size followed by a note
    if rest.starts_with(|c: char| c.is_ascii_alphanumeric()) {
        return None;
    }
    let value: f64 = number.parse().ok()?;
    let bytes = value * factor;
    if !bytes.is_finite() || bytes > 1e18 {
        return None;
    }
    Some((&text[..digits + unit.len()], bytes as u64, rest))
}

/// `0B`, `18KB`, `48.3MB`, `27.69GB`, `1.2TB` in bytes (powers of 1000, as Mole counts).
pub fn parse_size(text: &str) -> Option<u64> {
    match leading_size(text) {
        Some((_, bytes, "")) => Some(bytes),
        _ => None,
    }
}

fn note_of(rest: &str) -> Option<String> {
    let rest = rest.trim();
    (!rest.is_empty()).then(|| rest.to_string())
}

/// One line of the list: `<absolute path>  # <size><note>`, cut at the **last** separator
/// (a name may contain it).
fn list_row(line: &str, section: &str) -> Option<Row> {
    const SEPARATOR: &str = "  # ";
    const UNKNOWN: &str = "size unknown";
    let at = line.rfind(SEPARATOR)?;
    let (path, rest) = (&line[..at], &line[at + SEPARATOR.len()..]);
    let p = Path::new(path);
    if !path.starts_with('/')
        || path.chars().any(char::is_control)
        || p.components()
            .any(|c| matches!(c, std::path::Component::ParentDir))
    {
        return None;
    }
    let (size_text, size_bytes, note) = if let Some(after) = rest.strip_prefix(UNKNOWN) {
        (UNKNOWN, None, note_of(after))
    } else {
        let (text, bytes, after) = leading_size(rest)?;
        (text, Some(bytes), note_of(after))
    };
    Some(Row {
        section: section.to_string(),
        path: path.to_string(),
        size_text: size_text.to_string(),
        size_bytes,
        note,
        trash: false,
    })
}

/// The rows of the list file, `None` when anything in it is not understood.
fn list_rows(list: &str) -> Option<Vec<Row>> {
    if list.len() > MAX_SOURCE_BYTES {
        return None;
    }
    let mut lines = list.lines().map(|l| l.trim_end_matches('\r'));
    let header = lines.by_ref().find(|l| !l.trim().is_empty())?;
    if !header.starts_with(LIST_HEADER) {
        return None;
    }
    let mut rows = Vec::new();
    let mut section = String::new();
    for (n, line) in lines.enumerate() {
        if n >= MAX_LINES || line.len() > MAX_LINE_BYTES {
            return None;
        }
        if line.trim().is_empty() || line.starts_with('#') {
            continue;
        }
        if let Some(name) = line
            .strip_prefix("=== ")
            .and_then(|l| l.strip_suffix(" ==="))
        {
            section = name.trim().to_string();
            continue;
        }
        rows.push(list_row(line, &section)?);
    }
    Some(rows)
}

/// All entries directly in the Trash become one row where the first of them stood
/// (design 082 E7): protecting a single entry would protect the whole Trash for good.
fn collapse_trash(rows: Vec<Row>, trash_dir: &Path) -> (Vec<Row>, u64) {
    let mut out: Vec<Row> = Vec::with_capacity(rows.len());
    let mut at: Option<usize> = None;
    let mut count = 0u64;
    for row in rows {
        if Path::new(&row.path).parent() != Some(trash_dir) {
            out.push(row);
            continue;
        }
        count += 1;
        match at {
            Some(i) => {
                let sum = out[i].size_bytes.unwrap_or(0) + row.size_bytes.unwrap_or(0);
                out[i].size_bytes = Some(sum);
            }
            None => {
                at = Some(out.len());
                out.push(Row {
                    section: row.section,
                    path: trash_dir.to_string_lossy().into_owned(),
                    size_text: String::new(),
                    size_bytes: Some(row.size_bytes.unwrap_or(0)),
                    note: None,
                    trash: true,
                });
            }
        }
    }
    (out, count)
}

/// `Potential space: 27.89GB | Items: 44 | Categories: 4`
fn summary_of(line: &str) -> Option<Summary> {
    let mut parts = line.split('|').map(str::trim);
    let space = parts.next()?.strip_prefix("Potential space:")?.trim();
    let items = parts.next()?.strip_prefix("Items:")?.trim().parse().ok()?;
    let categories = parts
        .next()?
        .strip_prefix("Categories:")?
        .trim()
        .parse()
        .ok()?;
    (!space.is_empty()).then(|| Summary {
        space_text: space.to_string(),
        items,
        categories,
    })
}

/// `Trash · would empty, 12 items`
fn trash_count(text: &str) -> Option<u64> {
    let rest = text.strip_prefix("Trash")?;
    let rest = &rest[rest.find("would empty,")? + "would empty,".len()..];
    rest.split_whitespace().next()?.parse().ok()
}

/// The report of a preview: `stdout` is Mole's text, `list` the content of
/// `clean-list.txt` (only when this run wrote it), `home` the user's home folder (for
/// the Trash). The id stays empty.
pub fn parse(stdout: &[u8], list: Option<&str>, home: &Path) -> Report {
    let (lines, over) = scan(stdout);
    let trash_dir = home.join(".Trash");
    let mut report = Report::default();
    let mut section = String::new();
    let mut in_whitelist = false;
    let (mut skipped, mut included) = (false, false);
    // (entries, section) of the line `Trash · would empty, N items`
    let mut trash_in_text: Option<(u64, String)> = None;
    for line in &lines {
        let t = line.trim();
        skipped |= t.contains("System caches need sudo");
        included |= t.contains("Admin access available");
        if let Some(pattern) = t.strip_prefix('↳') {
            if in_whitelist {
                report.protected.push(pattern.trim().to_string());
            }
            continue;
        }
        in_whitelist = t.contains("Whitelist:");
        if let Some(name) = t.strip_prefix('➤') {
            section = name.trim().to_string();
        } else if t.starts_with("Potential space:") {
            report.summary = report.summary.or_else(|| summary_of(t));
        } else if let Some(text) = t.strip_prefix('→') {
            let text = text.trim();
            if let Some(count) = trash_count(text) {
                // the Trash gets a row of its own (below), not a remark
                trash_in_text.get_or_insert((count, section.clone()));
                continue;
            }
            if !section.is_empty() && !text.ends_with(" dry") {
                report.notes.push(Note {
                    section: section.clone(),
                    text: text.to_string(),
                });
            }
        } else if let Some(text) = t.strip_prefix('⊙').or_else(|| t.strip_prefix('◎')) {
            // before the first section these are remarks on the run, not on an entry
            if !section.is_empty() {
                report.notes.push(Note {
                    section: section.clone(),
                    text: text.trim().to_string(),
                });
            }
        }
    }
    report.system = match (skipped, included) {
        (true, false) => System::Skipped,
        (false, true) => System::Included,
        _ => System::Unknown,
    };
    report.runs_tools = report
        .notes
        .iter()
        .any(|n| n.text.contains("would clean") || n.text.contains("would cleanup"));
    let trash_text = trash_dir.to_string_lossy();
    report.trash_protected = report.protected.iter().any(|p| *p == trash_text);
    let rows = list.and_then(list_rows);
    report.recognised = rows.is_some() && report.summary.is_some() && !over;
    if let (true, Some(rows)) = (report.recognised, rows) {
        let (rows, in_trash) = collapse_trash(rows, &trash_dir);
        report.rows = rows;
        report.trash_items = (in_trash > 0).then_some(in_trash);
        // Mole 1.53 names the Trash in its text only: the row stands for it all the same,
        // so the whole Trash can be protected (design 082 E7)
        if let (None, Some((_, section))) = (report.trash_items, &trash_in_text) {
            report.rows.push(Row {
                section: section.clone(),
                path: trash_text.to_string(),
                size_text: String::new(),
                size_bytes: None,
                note: None,
                trash: true,
            });
        }
    }
    report.trash_items = report.trash_items.or(trash_in_text.map(|(count, _)| count));
    report.raw = lines.into_iter().take(MAX_RAW_LINES).collect();
    report
}

/// The list file, if this run wrote it: a plain file of the user, not older than
/// `not_before`, not larger than [`MAX_SOURCE_BYTES`]. Links are not followed.
pub fn read_list(file: &Path, not_before: SystemTime) -> Option<String> {
    let meta = std::fs::symlink_metadata(file).ok()?;
    if !meta.file_type().is_file() || meta.len() > MAX_SOURCE_BYTES as u64 {
        return None;
    }
    #[cfg(unix)]
    {
        use std::os::unix::fs::MetadataExt;
        // SAFETY: `getuid` has no preconditions and cannot fail.
        if meta.uid() != unsafe { libc::getuid() } {
            return None;
        }
    }
    let earliest = not_before.checked_sub(LIST_TOLERANCE).unwrap_or(not_before);
    if meta.modified().ok()? < earliest {
        return None;
    }
    let bytes = std::fs::read(file).ok()?;
    (bytes.len() <= MAX_SOURCE_BYTES).then(|| String::from_utf8_lossy(&bytes).into_owned())
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::fs;
    use std::path::PathBuf;

    const FIXTURE_OUT: &[u8] = include_bytes!("testdata/preview-1.53.0.txt");
    const FIXTURE_LIST: &str = include_str!("testdata/clean-list-1.53.0.txt");
    const GB: f64 = 1e9;

    fn home() -> PathBuf {
        PathBuf::from("/Users/demo")
    }

    /// A minimal preview that is recognised, with `rows` as the body of the list.
    fn out(extra: &str) -> Vec<u8> {
        format!(
            "Clean Your Mac\n◎ System caches need sudo, run sudo -v\n{extra}\n\
             Potential space: 1.00GB | Items: 2 | Categories: 1\n"
        )
        .into_bytes()
    }

    fn list(rows: &str) -> String {
        format!("# Mole Cleanup Preview - 2026-12-22 19:40:48\n#\n\n=== Sec ===\n{rows}\n")
    }

    #[test]
    fn reads_the_real_preview_of_1_53() {
        let r = parse(FIXTURE_OUT, Some(FIXTURE_LIST), &home());
        assert!(r.recognised);
        assert_eq!(r.system, System::Skipped);
        assert_eq!(
            r.summary,
            Some(Summary {
                space_text: "27.89GB".into(),
                items: 44,
                categories: 4
            })
        );
        assert_eq!(r.protected.len(), 18);
        assert_eq!(r.protected[0], "/Users/demo/Library/Caches/ms-playwright*");
        assert!(r.rows.iter().any(|x| {
            x.path == "/Library/Developer/CoreSimulator/Caches/dyld"
                && x.section == "Developer tools"
                && x.size_text == "27.69GB"
                && x.size_bytes == Some((27.69 * GB) as u64)
        }));
        assert!(r.rows.iter().any(|x| {
            x.path == "/Users/demo/Library/Caches/Google/Chrome/Profile 1"
                && x.section == "Browsers"
        }));
        assert!(r.rows.iter().all(|x| !x.trash));
        assert!(
            r.notes
                .iter()
                .any(|n| n.section == "Developer tools" && n.text == "npm cache · would clean")
        );
        assert!(r.notes.iter().any(|n| n.text.contains("manual review")));
        assert!(!r.notes.iter().any(|n| n.text.ends_with(" dry")));
        assert!(r.runs_tools);
        assert_eq!(r.trash_items, None);
        assert!(!r.trash_protected);
        assert!(r.raw.iter().any(|l| l.contains("Dry run complete")));
        assert!(r.id.is_empty());
    }

    #[test]
    fn sizes() {
        assert_eq!(parse_size("0B"), Some(0));
        assert_eq!(parse_size("18KB"), Some(18_000));
        assert_eq!(parse_size("48.3MB"), Some(48_300_000));
        assert_eq!(parse_size("27.69GB"), Some((27.69 * GB) as u64));
        assert_eq!(parse_size("1.2TB"), Some(1_200_000_000_000));
        for bad in [
            "size unknown",
            "x",
            "",
            "1e9GB",
            "12",
            "1.2.3MB",
            "-1MB",
            "1 MB",
            "999999999999999999999TB",
            "1PB",
            ".MB",
        ] {
            assert_eq!(parse_size(bad), None, "{bad}");
        }
    }

    // the Trash is a macOS path: `Path::join` writes `\\` on Windows, where Mole never runs
    #[cfg(unix)]
    #[test]
    fn the_trash_is_one_row() {
        let h = PathBuf::from("/Users/d ä");
        let rows = "/Users/d ä/Library/x  # 1KB\n\
                    /Users/d ä/.Trash/a.txt  # 1KB\n\
                    /Users/d ä/.Trash/Ordner 🎬  # 2MB\n\
                    /Users/d ä/.Trash/c  # size unknown\n\
                    /Users/d ä/.Trash/sub/deep  # 5KB";
        let r = parse(&out(""), Some(&list(rows)), &h);
        assert!(r.recognised);
        let trash: Vec<&Row> = r.rows.iter().filter(|x| x.trash).collect();
        assert_eq!(trash.len(), 1);
        assert_eq!(trash[0].path, "/Users/d ä/.Trash");
        assert_eq!(trash[0].size_bytes, Some(1000 + 2_000_000));
        assert_eq!(trash[0].size_text, "");
        assert_eq!(r.trash_items, Some(3));
        // an entry further down is a row of its own, and so is everything else
        assert_eq!(r.rows.len(), 3);
        assert!(
            r.rows
                .iter()
                .any(|x| x.path == "/Users/d ä/.Trash/sub/deep" && !x.trash)
        );
        // the Trash row stands where its first entry stood
        assert!(r.rows[1].trash);
    }

    /// Seen with the real Mole 1.53.0: the entries of the Trash are not in the list, only
    /// the line in the text – the Trash still gets its one row, so it can be protected (E7).
    // the Trash is a macOS path: `Path::join` writes `\\` on Windows, where Mole never runs
    #[cfg(unix)]
    #[test]
    fn the_trash_gets_its_row_when_only_the_text_names_it() {
        let r = parse(
            &out(
                "➤ User essentials\n  → Trash · would empty, 12 items\n  → npm cache · would clean",
            ),
            Some(&list("/a  # 1KB")),
            &home(),
        );
        assert!(r.recognised);
        assert_eq!(r.trash_items, Some(12));
        let trash: Vec<&Row> = r.rows.iter().filter(|x| x.trash).collect();
        assert_eq!(trash.len(), 1);
        assert_eq!(trash[0].path, "/Users/demo/.Trash");
        assert_eq!(trash[0].section, "User essentials");
        assert_eq!(
            (trash[0].size_bytes, trash[0].size_text.as_str()),
            (None, "")
        );
        // the row says it: the remark is not shown a second time
        assert!(!r.notes.iter().any(|n| n.text.starts_with("Trash")));
        assert!(r.notes.iter().any(|n| n.text == "npm cache · would clean"));
        // not recognised: no table, so no row either – the count stays for the confirmation
        let text = parse(
            &out("➤ User essentials\n  → Trash · would empty, 12 items"),
            None,
            &home(),
        );
        assert!(text.rows.is_empty());
        assert_eq!(text.trash_items, Some(12));
    }

    // the Trash is a macOS path: `Path::join` writes `\\` on Windows, where Mole never runs
    #[cfg(unix)]
    #[test]
    fn trash_protected_only_by_the_literal_path() {
        let with = |pattern: &str| {
            let text = format!("✓ Whitelist: 1 core patterns active\n  ↳ {pattern}\n➤ A");
            parse(&out(&text), Some(&list("/a  # 1KB")), &home()).trash_protected
        };
        assert!(with("/Users/demo/.Trash"));
        assert!(!with("/Users/demo/.Trash/x"));
        assert!(!with("/Users/demo/.Tr*"));
        assert!(!with("/Users/other/.Trash"));
    }

    #[test]
    fn protected_patterns_are_the_block_after_the_whitelist_line() {
        let text =
            "✓ Whitelist: 2 core patterns active\n  ↳ /a/*\n  ↳ /b c\n➤ Sec\n  ↳ not a pattern";
        let r = parse(&out(text), Some(&list("/a  # 1KB")), &home());
        assert_eq!(r.protected, ["/a/*", "/b c"]);
    }

    #[test]
    fn system_states() {
        let with = |line: &str| {
            let text = format!(
                "Clean Your Mac\n{line}\nPotential space: 1GB | Items: 1 | Categories: 1\n"
            );
            parse(text.as_bytes(), Some(&list("/a  # 1KB")), &home()).system
        };
        assert_eq!(
            with("◎ System caches need sudo, run sudo -v"),
            System::Skipped
        );
        assert_eq!(
            with("✓ Admin access available, system preview included"),
            System::Included
        );
        assert_eq!(
            with("◎ System caches need sudo\n✓ Admin access available, system preview included"),
            System::Unknown
        );
        assert_eq!(with("something else"), System::Unknown);
    }

    #[test]
    fn notes_and_tools() {
        let text = "➤ Dev\n  → npm cache · would clean\n  → Cache · 5 items, 91.2MB dry\n  \
                    ⊙ Docker · review with docker system df\n  ◎ Project caches · skipped\n    \
                    • detail line\n➤ Other\n  ✓ Nothing to clean";
        let r = parse(&out(text), Some(&list("/a  # 1KB")), &home());
        let got: Vec<(&str, &str)> = r
            .notes
            .iter()
            .map(|n| (n.section.as_str(), n.text.as_str()))
            .collect();
        assert_eq!(
            got,
            [
                ("Dev", "npm cache · would clean"),
                ("Dev", "Docker · review with docker system df"),
                ("Dev", "Project caches · skipped"),
            ]
        );
        assert!(r.runs_tools);
        let none = parse(
            &out("➤ Dev\n  ⊙ Docker · review"),
            Some(&list("/a  # 1KB")),
            &home(),
        );
        assert!(!none.runs_tools);
    }

    #[test]
    fn a_name_with_the_separator_in_it() {
        let r = parse(&out(""), Some(&list("/a/b  # c.txt  # 1KB")), &home());
        assert!(r.recognised);
        assert_eq!(r.rows[0].path, "/a/b  # c.txt");
        assert_eq!(r.rows[0].size_bytes, Some(1000));
    }

    #[test]
    fn a_note_after_the_size() {
        let r = parse(
            &out(""),
            Some(&list("/a  # 1KB (partial)\n/b  # size unknown, busy")),
            &home(),
        );
        assert!(r.recognised);
        assert_eq!(r.rows[0].size_text, "1KB");
        assert_eq!(r.rows[0].note.as_deref(), Some("(partial)"));
        assert_eq!(r.rows[1].size_text, "size unknown");
        assert_eq!(r.rows[1].size_bytes, None);
        assert_eq!(r.rows[1].note.as_deref(), Some(", busy"));
    }

    #[test]
    fn hostile_input_is_not_recognised() {
        let ok = list("/a  # 1KB");
        let long = format!("/{}  # 1KB", "x".repeat(MAX_LINE_BYTES + 1));
        let many = list(&"/a  # 1KB\n".repeat(MAX_LINES + 1));
        let cases: Vec<(&str, Vec<u8>, Option<String>)> = vec![
            ("no list", out(""), None),
            (
                "no header",
                out(""),
                Some("=== Sec ===\n/a  # 1KB\n".into()),
            ),
            ("relative path", out(""), Some(list("a/b  # 1KB"))),
            ("dot dot", out(""), Some(list("/a/../b  # 1KB"))),
            ("no separator", out(""), Some(list("/a/b 1KB"))),
            // seen with the real Mole: a folder whose name has a line break in it
            (
                "name with a line break",
                out(""),
                Some(list("/a  # 1KB\n/Users/demo/Library/Logs/mole\n,  # 0B")),
            ),
            ("no size", out(""), Some(list("/a/b  # soon"))),
            ("control character", out(""), Some(list("/a\u{7}b  # 1KB"))),
            ("long line", out(""), Some(list(&long))),
            ("too many lines", out(""), Some(many)),
            ("no summary", b"Clean Your Mac\n".to_vec(), Some(ok.clone())),
            (
                "summary without numbers",
                b"Potential space: 1GB | Items: many | Categories: 1\n".to_vec(),
                Some(ok.clone()),
            ),
        ];
        for (name, stdout, l) in cases {
            let r = parse(&stdout, l.as_deref(), &home());
            assert!(!r.recognised, "{name}");
            assert!(r.rows.is_empty(), "{name}: no table without recognition");
        }
        // and the good one, so the cases above fail for their own reason
        assert!(parse(&out(""), Some(&ok), &home()).recognised);
    }

    #[test]
    fn raw_is_cut_and_clean() {
        let mut bytes = Vec::new();
        for i in 0..5000 {
            bytes.extend_from_slice(format!("\x1b[0;32mline {i}\x1b[0m\r\n").as_bytes());
        }
        bytes.extend_from_slice(b"\xff\xfe no utf8\n\n   \nbell\x07 tab\there\n");
        let r = parse(&bytes, None, &home());
        assert_eq!(r.raw.len(), MAX_RAW_LINES);
        assert_eq!(r.raw[0], "line 0");
        let lines = clean_lines(&bytes);
        assert_eq!(lines.len(), 5002);
        assert!(lines.iter().all(|l| !l.chars().any(|c| c.is_control())));
        assert!(lines.iter().all(|l| !l.trim().is_empty()));
        assert_eq!(lines[5001], "bell tab here");
        let long = "x".repeat(MAX_LINE_BYTES * 2);
        assert!(clean_lines(long.as_bytes())[0].len() <= MAX_LINE_BYTES);
        let huge = vec![b'a'; MAX_SOURCE_BYTES + 10];
        assert!(!parse(&huge, None, &home()).recognised);
    }

    #[test]
    fn stale_or_foreign_list_is_not_read() {
        let d = tempfile::tempdir().unwrap();
        let file = d.path().join("clean-list.txt");
        fs::write(&file, "# Mole Cleanup Preview - x\n").unwrap();
        let now = SystemTime::now();
        assert_eq!(
            read_list(&file, now - Duration::from_secs(60)).as_deref(),
            Some("# Mole Cleanup Preview - x\n")
        );
        // written before this run started
        assert_eq!(read_list(&file, now + Duration::from_secs(3600)), None);
        assert_eq!(read_list(&d.path().join("missing"), now), None);
        assert_eq!(read_list(d.path(), now - Duration::from_secs(60)), None);
        #[cfg(unix)]
        {
            let link = d.path().join("link");
            std::os::unix::fs::symlink(&file, &link).unwrap();
            assert_eq!(read_list(&link, now - Duration::from_secs(60)), None);
        }
        let big = d.path().join("big");
        fs::write(&big, vec![b'#'; MAX_SOURCE_BYTES + 1]).unwrap();
        assert_eq!(read_list(&big, now - Duration::from_secs(60)), None);
    }

    #[test]
    fn the_report_is_camel_case_for_the_frontend() {
        let r = parse(&out(""), Some(&list("/a  # 1KB")), &home());
        let v = serde_json::to_value(&r).unwrap();
        assert_eq!(v["system"], "skipped");
        assert_eq!(v["trashProtected"], false);
        assert_eq!(v["rows"][0]["sizeBytes"], 1000);
        assert_eq!(v["summary"]["spaceText"], "1.00GB");
    }
}
