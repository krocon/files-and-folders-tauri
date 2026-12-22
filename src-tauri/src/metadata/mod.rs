//! File metadata as ExifTool reports it (design 083): parsing its hostile JSON, looking
//! up placeholder keys and making a value safe for a file name. Pure – no Tauri, no
//! process.

// until the hub uses it (task 2 of plan 083)
#![allow(dead_code, unused_imports)]

pub mod clean;
pub mod keys;
pub mod parse;

pub use clean::MetaDate;
pub use keys::{MetaKey, MetaValue};
pub use parse::{FileMeta, MetaState, MetaTag};
