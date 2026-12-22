/**
 * DTOs of the Mole dialog (design 082) – mirror of Rust `mole/preview.rs`, `mole/mod.rs`
 * and `commands/mole.rs`. Paths are opaque strings from Rust.
 */

export type MoleOp = 'preview' | 'clean' | 'install';

/** Whether Mole would touch system caches: only `skipped` allows the real run (E11). */
export type MoleSystem = 'skipped' | 'included' | 'unknown';

export interface MoleRow {
  readonly section: string;
  readonly path: string;
  /** As Mole wrote it ("48.3MB"); empty for the Trash row. */
  readonly sizeText: string;
  readonly sizeBytes: number | null;
  readonly note: string | null;
  /** The one row that stands for all entries of the Trash (E7). */
  readonly trash: boolean;
}

export interface MoleNote {
  readonly section: string;
  readonly text: string;
}

export interface MoleSummary {
  readonly spaceText: string;
  readonly items: number;
  readonly categories: number;
}

export interface MoleReport {
  /** Rows are addressed as (id, index) – Rust looks the path up itself. */
  readonly id: string;
  /** Only then `rows` is a table; otherwise the dialog shows `raw`. */
  readonly recognised: boolean;
  readonly rows: readonly MoleRow[];
  readonly notes: readonly MoleNote[];
  readonly summary: MoleSummary | null;
  /** The patterns Mole reported as active. */
  readonly protected: readonly string[];
  readonly system: MoleSystem;
  readonly trashItems: number | null;
  readonly trashProtected: boolean;
  /** Mole would run other programs (Homebrew, npm …). */
  readonly runsTools: boolean;
  /** Mole's text without colours. */
  readonly raw: readonly string[];
}

export type MoleInstallState = 'ok' | 'missing' | 'tooOld' | 'broken' | 'unsupported';

export interface MoleStatus {
  readonly supported: boolean;
  readonly state: MoleInstallState;
  readonly version: string | null;
  /** Homebrew is at one of its known places – the app could install Mole. */
  readonly brew: boolean;
  readonly whitelistPath: string;
  /** The folder of the whitelist (from Rust – paths are opaque here). */
  readonly whitelistDir: string;
  /** The Mole job that runs now. */
  readonly running: MoleOp | null;
  /** The last preview of this session. */
  readonly lastReport: MoleReport | null;
}

export interface MoleProtected {
  readonly added: boolean;
  /** Patterns in the whitelist now. */
  readonly protected: number;
}

export interface MoleRowLocation {
  readonly dir: string;
  readonly path: string;
}
