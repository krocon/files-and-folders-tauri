//! The comparisons of metadata tests (design 083 E-j). Only here: "Select if…" and the
//! search get their results as data. Everything a test names is checked by [`compile`]
//! before anything is read.

use super::clean::parse_date;
use super::keys::{MetaKey, MetaValue, lookup};
use super::parse::{FileMeta, MetaState};
use crate::error::{FsError, FsErrorCode};
use regex::Regex;
use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub enum MetaOp {
    Exists,
    Missing,
    Equals,
    Contains,
    Regex,
    Gt,
    Lt,
    Before,
    After,
}

/// What a client asks: `value` is the argument of the operator (ignored by `exists`
/// and `missing`).
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct MetaTest {
    pub key: String,
    pub op: MetaOp,
    #[serde(default)]
    pub value: String,
}

/// Year, month, day.
type Day = (u16, u8, u8);

#[derive(Debug)]
enum Check {
    Exists,
    Missing,
    /// Lower case.
    Equals(String),
    /// Lower case.
    Contains(String),
    Matches(Regex),
    Greater(f64),
    Less(f64),
    Before(Day),
    After(Day),
}

#[derive(Debug)]
pub struct CompiledTest {
    key: MetaKey,
    check: Check,
}

fn invalid(message: &str) -> FsError {
    FsError::new(FsErrorCode::InvalidPattern, message, None)
}

/// A finite number; `inf` and `nan` are none.
fn number(text: &str) -> Option<f64> {
    text.trim().parse().ok().filter(|n: &f64| n.is_finite())
}

/// Exactly `YYYY-MM-DD`.
fn day(text: &str) -> Option<Day> {
    let shaped = text.len() == 10
        && text.bytes().enumerate().all(|(i, b)| match i {
            4 | 7 => b == b'-',
            _ => b.is_ascii_digit(),
        });
    let date = parse_date(&shaped.then(|| text.replace('-', ":"))?)?;
    Some((date.y, date.mo, date.d))
}

fn check_of(op: MetaOp, value: &str) -> Result<Check, FsError> {
    let number = || number(value).ok_or_else(|| invalid("Not a number"));
    let day = || day(value).ok_or_else(|| invalid("Not a date (YYYY-MM-DD)"));
    Ok(match op {
        MetaOp::Exists => Check::Exists,
        MetaOp::Missing => Check::Missing,
        MetaOp::Equals => Check::Equals(value.to_lowercase()),
        MetaOp::Contains => Check::Contains(value.to_lowercase()),
        MetaOp::Regex => Check::Matches(crate::search::build(value, false)?),
        MetaOp::Gt => Check::Greater(number()?),
        MetaOp::Lt => Check::Less(number()?),
        MetaOp::Before => Check::Before(day()?),
        MetaOp::After => Check::After(day()?),
    })
}

/// Checks every test; `invalid_pattern` for a key or argument that cannot be used.
pub fn compile(tests: &[MetaTest]) -> Result<Vec<CompiledTest>, FsError> {
    tests
        .iter()
        .map(|t| {
            let key = MetaKey::parse(&t.key).map_err(|m| invalid(&m))?;
            // never a value: `missing` would be true for every file
            if key.is_barred() {
                return Err(invalid("This group cannot be used in a condition"));
            }
            Ok(CompiledTest {
                key,
                check: check_of(t.op, &t.value)?,
            })
        })
        .collect()
}

/// Whether `meta` passes `test`. A file that was not read matches no test at all: what
/// it has is unknown, so it does not count as `missing` either.
///
/// `exists`/`missing` mean "has a usable value" in the sense of the placeholder lookup
/// ([`lookup`]): a tag that is present but binary, blank, zero-dated or in the barred
/// groups `System`/`ExifTool` counts as missing ([`compile`] refuses a key naming one).
pub fn matches(meta: &FileMeta, test: &CompiledTest) -> bool {
    if meta.state != MetaState::Ok {
        return false;
    }
    let Some(value) = lookup(meta, &test.key) else {
        return matches!(test.check, Check::Missing);
    };
    let number_of = |v: &MetaValue| number(v.raw.as_deref().unwrap_or(&v.text));
    let day_of = |v: &MetaValue| v.date.map(|d| (d.y, d.mo, d.d));
    match &test.check {
        Check::Exists => true,
        Check::Missing => false,
        Check::Equals(wanted) => value.text.to_lowercase() == *wanted,
        Check::Contains(wanted) => value.text.to_lowercase().contains(wanted),
        Check::Matches(pattern) => pattern.is_match(&value.text),
        Check::Greater(limit) => number_of(&value).is_some_and(|n| n > *limit),
        Check::Less(limit) => number_of(&value).is_some_and(|n| n < *limit),
        Check::Before(limit) => day_of(&value).is_some_and(|d| d < *limit),
        Check::After(limit) => day_of(&value).is_some_and(|d| d > *limit),
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::error::FsErrorCode;
    use crate::metadata::parse::{FileMeta, MetaState, MetaTag};

    fn catalogue() -> serde_json::Value {
        serde_json::from_str(include_str!("testdata/match.cases.json")).unwrap()
    }

    fn meta(tags: &serde_json::Value) -> FileMeta {
        let tags = tags.as_array().unwrap().iter().map(|t| {
            let (group0, group1) = t[0].as_str().unwrap().split_once(':').unwrap();
            MetaTag {
                group0: group0.into(),
                group1: group1.into(),
                name: t[1].as_str().unwrap().into(),
                text: t[2].as_str().unwrap().into(),
                raw: t[3].as_str().map(String::from),
                binary: false,
                truncated: false,
            }
        });
        FileMeta {
            state: MetaState::Ok,
            tags: tags.collect(),
        }
    }

    fn test_of(case: &serde_json::Value) -> MetaTest {
        serde_json::from_value(case["test"].clone()).unwrap()
    }

    #[test]
    fn cases() {
        let catalogue = catalogue();
        let meta = meta(&catalogue["tags"]);
        let cases = catalogue["cases"].as_array().unwrap();
        assert!(!cases.is_empty());
        for case in cases {
            let compiled = compile(&[test_of(case)]).unwrap();
            assert_eq!(
                matches(&meta, &compiled[0]),
                case["expected"].as_bool().unwrap(),
                "{}",
                case["name"]
            );
        }
    }

    #[test]
    fn what_cannot_be_compiled() {
        let catalogue = catalogue();
        let invalid = catalogue["invalid"].as_array().unwrap();
        assert!(!invalid.is_empty());
        for case in invalid {
            // a good test before it does not hide the bad one
            let good = MetaTest {
                key: "Model".into(),
                op: MetaOp::Exists,
                value: String::new(),
            };
            let error = compile(&[good, test_of(case)]).err();
            assert_eq!(
                error.map(|e| e.code),
                Some(FsErrorCode::InvalidPattern),
                "{}",
                case["name"]
            );
        }
    }

    #[test]
    fn a_file_that_was_not_read_matches_nothing() {
        for state in [MetaState::Unreadable, MetaState::Skipped] {
            let meta = FileMeta {
                state,
                tags: Vec::new(),
            };
            for op in [
                "exists", "missing", "equals", "contains", "regex", "gt", "lt", "before", "after",
            ] {
                let value = match op {
                    "gt" | "lt" => "1",
                    "before" | "after" => "2026-01-01",
                    _ => "",
                };
                let test: MetaTest = serde_json::from_value(
                    serde_json::json!({"key": "Model", "op": op, "value": value}),
                )
                .unwrap();
                let compiled = compile(&[test]).unwrap();
                assert!(!matches(&meta, &compiled[0]), "{op}");
            }
        }
    }
}
