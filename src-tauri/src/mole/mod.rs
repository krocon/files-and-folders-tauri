//! Mole (design 082): a front end for the cleaner `mo clean` on macOS. Pure logic, no
//! Tauri – finding the programs, reading the preview, writing Mole's whitelist. The
//! processes run as jobs (`jobs/mole.rs`), the commands are in `commands/mole.rs`.

pub mod preview;
pub mod whitelist;
