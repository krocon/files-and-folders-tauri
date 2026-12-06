/**
 * DTOs of the terminal field (design 080). Keep in sync with
 * `src-tauri/src/terminal/mod.rs` and `terminal/profiles.rs`.
 *
 * A spawn names a profile **id**, a folder and a size. There is no field for a
 * program, arguments or an environment – Rust refuses unknown fields, and a spec
 * checks that this file never grows one.
 */

/** A shell of this machine. No program path: that stays in Rust. */
export interface TerminalProfile {
  readonly id: string;
  readonly label: string;
  readonly available: boolean;
  /** The profile a spawn without an id uses. */
  readonly default: boolean;
}

export interface TerminalSpawn {
  /** Missing = the default shell. */
  readonly profileId?: string;
  /** Opaque local folder path from the backend; missing = the home folder. */
  readonly cwd?: string;
  readonly cols: number;
  readonly rows: number;
}

export interface TerminalInfo {
  readonly sessionId: string;
  readonly profileId: string;
  readonly cwd: string;
  readonly cols: number;
  readonly rows: number;
}

/** A piece of output – or, with `exited`, the end of the session. */
export interface TerminalChunk {
  readonly seq: number;
  /** Raw terminal output for xterm.js. Hostile: never interpreted by the app. */
  readonly data: string;
  /** Folder the shell reported (OSC 7). Shown only; checked by Rust before use. */
  readonly cwd?: string;
  /** Title the shell set (OSC 0/2), cleaned and cut by Rust. Text only. */
  readonly title?: string;
  readonly exited: boolean;
  readonly exitCode?: number;
}

export type TerminalSignal = 'interrupt' | 'terminate';
