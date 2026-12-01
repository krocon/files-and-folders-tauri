/**
 * Full Disk Access on macOS as Rust's probe sees it. Keep in sync with `DiskAccess` in
 * `src-tauri/src/disk_access.rs`.
 *
 * - `granted`: switched on – macOS no longer asks per folder
 * - `denied`: off – Documents, Desktop, Downloads, drives … each ask on their own
 * - `unknown`: the probe could not tell
 * - `notNeeded`: not macOS
 */
export type DiskAccess = 'granted' | 'denied' | 'unknown' | 'notNeeded';
