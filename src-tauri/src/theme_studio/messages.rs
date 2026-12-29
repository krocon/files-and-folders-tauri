//! What the two windows may say to each other (design 084 §3). Each direction has its
//! own type, unknown fields are refused, every text, count and colour is bounded.
//! Keep in sync with `src/app/core/themestudio/theme-studio.models.ts`; the fixture
//! `testdata/messages.json` is read by the tests of both sides.

use crate::error::{FsError, FsErrorCode};
use crate::themes::{MAX_NAME_LEN, MAX_TOKENS, color_value_ok, id_ok, token_name_ok, token_ok};
use serde::{Deserialize, Serialize};
use std::collections::BTreeMap;

pub const MAX_ITEMS: usize = 16;
pub const MAX_TAKEN_NAMES: usize = 200;
pub const MAX_DELAY_MS: u32 = 10_000;
pub const MAX_MESSAGE_LEN: usize = 300;
pub const MAX_SHORTCUT_LEN: usize = 40;
/// Same codes as `core/i18n/languages.ts` and the setting `general.language`.
const LANGUAGES: [&str; 41] = [
    "bs", "ca", "cs", "cnr", "cy", "da", "de", "et", "en", "es", "eu", "fr", "ga", "gl", "hr",
    "is", "it", "lv", "lb", "lt", "hu", "mt", "nl", "nb", "pl", "pt", "ro", "sq", "sk", "sl",
    "sr-Latn", "fi", "sv", "tr", "el", "be", "bg", "mk", "ru", "sr", "uk",
];
const PLATFORMS: [&str; 3] = ["macos", "windows", "linux"];

/// `Token`: point at an area to find its colour of the scheme; `Color`: take the
/// colour itself (eyedropper).
#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub enum PickMode {
    Off,
    Token,
    Color,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub enum Role {
    Text,
    Icon,
    Background,
    Border,
    Outline,
    Fill,
    Stroke,
    Declared,
}

/// One colour of the spot the user pointed at.
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
pub struct PickItem {
    pub role: Role,
    /// `None`: not a colour of the scheme.
    pub token: Option<String>,
    pub value: String,
    /// The colour is mixed from this token and others.
    pub mixed: bool,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
pub struct Scheme {
    pub id: String,
    pub name: String,
    pub dark: bool,
    pub built_in: bool,
    pub tokens: BTreeMap<String, String>,
}

/// Unsaved changes, for a studio whose page was loaded again.
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
pub struct DraftState {
    pub name: String,
    pub dark: bool,
    pub tokens: BTreeMap<String, String>,
}

/// Studio → main window.
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(
    tag = "type",
    rename_all = "camelCase",
    rename_all_fields = "camelCase",
    deny_unknown_fields
)]
pub enum StudioMsg {
    Draft {
        name: String,
        dark: bool,
        tokens: BTreeMap<String, String>,
        dirty: bool,
    },
    /// Only what changed (while a slider moves).
    Patch {
        tokens: BTreeMap<String, String>,
        dirty: bool,
    },
    Pick {
        mode: PickMode,
        delay_ms: u32,
    },
    /// The colour shown in the editor.
    Editing {
        token: Option<String>,
    },
    Flash {
        token: String,
    },
    Save {
        request_id: u32,
        name: String,
        as_copy: bool,
    },
    /// Answer to `CloseRequested`: go on editing. For the hub only, never forwarded.
    KeepOpen {},
    /// Drop the draft, the session is over.
    End {},
}

/// Main window → studio.
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(
    tag = "type",
    rename_all = "camelCase",
    rename_all_fields = "camelCase",
    deny_unknown_fields
)]
pub enum HostMsg {
    Init {
        scheme: Scheme,
        draft: Option<DraftState>,
        taken_names: Vec<String>,
        language: String,
        platform: String,
        pick_shortcut: Option<String>,
    },
    PickState {
        mode: PickMode,
        countdown_ms: u32,
    },
    Picked {
        purpose: PickMode,
        items: Vec<PickItem>,
        selected: u8,
    },
    Saved {
        request_id: u32,
        id: String,
        name: String,
    },
    SaveFailed {
        request_id: u32,
        message: String,
    },
    Language {
        language: String,
    },
}

/// What a window hears on its channel.
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(tag = "type", rename_all = "camelCase", deny_unknown_fields)]
pub enum RelayEvent {
    PeerReady {},
    PeerClosed {},
    CloseRequested {
        quit: bool,
    },
    /// To the main window: the studio has (lost) the keyboard focus.
    StudioFocus {
        focused: bool,
    },
    Studio {
        msg: StudioMsg,
    },
    Host {
        msg: HostMsg,
    },
}

fn check(ok: bool, what: &str) -> Result<(), FsError> {
    if ok {
        Ok(())
    } else {
        Err(FsError::new(
            FsErrorCode::InvalidMessage,
            format!("Out of bounds: {what}"),
            None,
        ))
    }
}

fn short(s: &str, max: usize) -> bool {
    s.chars().count() <= max && !s.chars().any(char::is_control)
}

fn tokens_ok(tokens: &BTreeMap<String, String>) -> bool {
    tokens.len() <= MAX_TOKENS && tokens.iter().all(|(k, v)| token_ok(k, v))
}

/// The limits of what the studio may say.
pub fn check_studio(msg: &StudioMsg) -> Result<(), FsError> {
    match msg {
        StudioMsg::Draft { name, tokens, .. } => {
            check(short(name, MAX_NAME_LEN), "name")?;
            check(tokens_ok(tokens), "tokens")
        }
        StudioMsg::Patch { tokens, .. } => check(tokens_ok(tokens), "tokens"),
        StudioMsg::Pick { delay_ms, .. } => check(*delay_ms <= MAX_DELAY_MS, "delay"),
        StudioMsg::Editing { token } => {
            check(token.as_deref().is_none_or(token_name_ok), "token name")
        }
        StudioMsg::Flash { token } => check(token_name_ok(token), "token name"),
        StudioMsg::Save { name, .. } => {
            check(short(name, MAX_NAME_LEN) && !name.trim().is_empty(), "name")
        }
        StudioMsg::KeepOpen {} | StudioMsg::End {} => Ok(()),
    }
}

/// The limits of what the main window may say.
pub fn check_host(msg: &HostMsg) -> Result<(), FsError> {
    let language_ok = |l: &String| LANGUAGES.contains(&l.as_str());
    match msg {
        HostMsg::Init {
            scheme,
            draft,
            taken_names,
            language,
            platform,
            pick_shortcut,
        } => {
            check(id_ok(&scheme.id), "scheme id")?;
            check(short(&scheme.name, MAX_NAME_LEN), "scheme name")?;
            check(tokens_ok(&scheme.tokens), "tokens")?;
            if let Some(d) = draft {
                check(short(&d.name, MAX_NAME_LEN), "draft name")?;
                check(tokens_ok(&d.tokens), "draft tokens")?;
            }
            check(
                taken_names.len() <= MAX_TAKEN_NAMES
                    && taken_names.iter().all(|n| short(n, MAX_NAME_LEN)),
                "taken names",
            )?;
            check(language_ok(language), "language")?;
            check(PLATFORMS.contains(&platform.as_str()), "platform")?;
            check(
                pick_shortcut
                    .as_deref()
                    .is_none_or(|s| short(s, MAX_SHORTCUT_LEN)),
                "shortcut",
            )
        }
        HostMsg::PickState { countdown_ms, .. } => {
            check(*countdown_ms <= MAX_DELAY_MS, "countdown")
        }
        HostMsg::Picked {
            items, selected, ..
        } => {
            check(items.len() <= MAX_ITEMS, "items")?;
            check(
                items.iter().all(|i| {
                    color_value_ok(&i.value) && i.token.as_deref().is_none_or(token_name_ok)
                }),
                "item",
            )?;
            check(
                items.is_empty() || usize::from(*selected) < items.len(),
                "selected",
            )
        }
        HostMsg::Saved { id, name, .. } => {
            check(id_ok(id), "scheme id")?;
            check(short(name, MAX_NAME_LEN), "scheme name")
        }
        HostMsg::SaveFailed { message, .. } => {
            check(message.chars().count() <= MAX_MESSAGE_LEN, "message")
        }
        HostMsg::Language { language } => check(language_ok(language), "language"),
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use serde_json::{Value, json};

    fn fixture() -> Value {
        serde_json::from_str(include_str!("testdata/messages.json")).unwrap()
    }

    fn studio(v: Value) -> StudioMsg {
        serde_json::from_value(v).unwrap()
    }

    fn host(v: Value) -> HostMsg {
        serde_json::from_value(v).unwrap()
    }

    fn refused(r: Result<(), FsError>, what: &str) {
        assert_eq!(
            r.expect_err(what).code,
            FsErrorCode::InvalidMessage,
            "{what}"
        );
    }

    fn many_tokens(n: usize) -> Value {
        Value::Object(
            (0..n)
                .map(|i| (format!("--color-x{i}"), json!("#000")))
                .collect(),
        )
    }

    #[test]
    fn fixture_round_trips() {
        let f = fixture();
        for v in f["studio"].as_array().unwrap() {
            let msg = studio(v.clone());
            check_studio(&msg).unwrap();
            assert_eq!(&serde_json::to_value(&msg).unwrap(), v);
        }
        for v in f["host"].as_array().unwrap() {
            let msg = host(v.clone());
            check_host(&msg).unwrap();
            assert_eq!(&serde_json::to_value(&msg).unwrap(), v);
        }
        for v in f["relay"].as_array().unwrap() {
            let ev: RelayEvent = serde_json::from_value(v.clone()).unwrap();
            assert_eq!(&serde_json::to_value(&ev).unwrap(), v);
        }
    }

    #[test]
    fn rejects_unknown_fields_and_types() {
        for v in [
            json!({"type":"end","extra":1}),
            json!({"type":"patch","tokens":{},"dirty":true,"path":"/etc"}),
            json!({"type":"init"}),
            json!({"type":"nope"}),
        ] {
            assert!(
                serde_json::from_value::<StudioMsg>(v.clone()).is_err(),
                "{v}"
            );
        }
        let mut init = fixture()["host"][0].clone();
        init["scheme"]["extra"] = json!(true);
        assert!(serde_json::from_value::<HostMsg>(init).is_err());
    }

    #[test]
    fn bounds_what_the_studio_says() {
        let draft = |name: &str, tokens: Value| {
            check_studio(&studio(
                json!({"type":"draft","name":name,"dark":true,"tokens":tokens,"dirty":true}),
            ))
        };
        draft("a", many_tokens(300)).unwrap();
        // an empty name is a state of the text field, not an attack; saving needs one
        draft("", json!({})).unwrap();
        refused(draft(&"x".repeat(101), json!({})), "long name");
        refused(draft("a\nb", json!({})), "control character");
        refused(draft("a", many_tokens(301)), "301 tokens");
        for (token, value) in [
            ("--color-bg", "red; x"),
            ("--color-bg", "12px"),
            ("--color-bg", "url(x)"),
            ("color-bg", "#fff"),
            ("--spacing-1", "4px"),
        ] {
            refused(draft("a", json!({ token: value })), value);
            refused(
                check_studio(&studio(
                    json!({"type":"patch","tokens":{token: value},"dirty":true}),
                )),
                value,
            );
        }
        let pick =
            |ms: u32| check_studio(&studio(json!({"type":"pick","mode":"token","delayMs":ms})));
        pick(10_000).unwrap();
        refused(pick(10_001), "delay");
        refused(
            check_studio(&studio(json!({"type":"flash","token":"nope"}))),
            "flash",
        );
        refused(
            check_studio(&studio(json!({"type":"editing","token":"--Bad"}))),
            "editing",
        );
        for name in ["", "  ", &"x".repeat(101)] {
            refused(
                check_studio(&studio(
                    json!({"type":"save","requestId":1,"name":name,"asCopy":true}),
                )),
                "save name",
            );
        }
    }

    #[test]
    fn knows_the_languages_of_the_setting() {
        let Some(crate::settings::Spec::Enum { values, .. }) =
            crate::settings::SCHEMA.get("general.language")
        else {
            panic!("general.language is a choice");
        };
        assert_eq!(values[0], "system");
        assert_eq!(values[1..], LANGUAGES);
    }

    #[test]
    fn bounds_what_the_host_says() {
        let init = |key: &str, value: Value| {
            let mut v = fixture()["host"][0].clone();
            if let Some(k) = key.strip_prefix("scheme.") {
                v["scheme"][k] = value;
            } else {
                v[key] = value;
            }
            check_host(&host(v))
        };
        init("scheme.tokens", many_tokens(139)).unwrap();
        init("pickShortcut", Value::Null).unwrap();
        init("takenNames", json!(vec!["n"; 200])).unwrap();
        refused(init("scheme.id", json!("Bad Id")), "id");
        refused(init("scheme.name", json!("x".repeat(101))), "name");
        refused(init("scheme.tokens", many_tokens(301)), "tokens");
        init("draft", json!({"name":"","dark":true,"tokens":{}})).unwrap();
        refused(
            init(
                "draft",
                json!({"name":"x".repeat(101),"dark":true,"tokens":{}}),
            ),
            "draft name",
        );
        refused(
            init(
                "draft",
                json!({"name":"n","dark":true,"tokens":many_tokens(301)}),
            ),
            "draft tokens",
        );
        refused(init("takenNames", json!(vec!["n"; 201])), "201 names");
        refused(init("takenNames", json!(["x".repeat(101)])), "taken name");
        refused(init("language", json!("ja")), "language");
        refused(init("platform", json!("beos")), "platform");
        refused(init("pickShortcut", json!("x".repeat(41))), "shortcut");
        refused(init("pickShortcut", json!("a\u{7}")), "shortcut control");

        let picked = |n: usize, value: &str, token: Value, selected: u8| {
            let item = json!({"role":"text","token":token,"value":value,"mixed":false});
            check_host(&host(
                json!({"type":"picked","purpose":"token","items":vec![item; n],"selected":selected}),
            ))
        };
        picked(16, "#fff", json!("--color-bg"), 15).unwrap();
        refused(picked(17, "#fff", Value::Null, 0), "17 items");
        refused(picked(1, "url(x)", Value::Null, 0), "value");
        refused(picked(1, "#fff", json!("bg"), 0), "token");
        refused(picked(2, "#fff", Value::Null, 2), "selected");
        refused(
            check_host(&host(
                json!({"type":"saveFailed","requestId":1,"message":"x".repeat(301)}),
            )),
            "message",
        );
        refused(
            check_host(&host(
                json!({"type":"saved","requestId":1,"id":"../x","name":"n"}),
            )),
            "saved id",
        );
        refused(
            check_host(&host(json!({"type":"language","language":"xx"}))),
            "language",
        );
        refused(
            check_host(&host(
                json!({"type":"pickState","mode":"token","countdownMs":10_001}),
            )),
            "countdown",
        );
    }
}
