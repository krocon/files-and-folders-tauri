/**
 * DTOs of "read metadata with ExifTool" (design 083). Keep in sync with Rust `metadata/`
 * (`mod.rs`, `parse.rs`, `keys.rs`, `clean.rs`, `matcher.rs`, `locate.rs`). Everything
 * read from a file is hostile: text only.
 */
import { ToolStatus } from '../urldownload/url-download.models';

export type MetaState = 'ok' | 'unreadable' | 'skipped';

export interface MetaTag {
  /** ExifTool's family 0 (`EXIF`, `XMP`, `ID3` …). */
  readonly group0: string;
  /** Family 1 (`IFD0`, `ExifIFD`, `XMP-dc` …). */
  readonly group1: string;
  readonly name: string;
  readonly text: string;
  readonly raw: string | null;
  readonly binary: boolean;
  readonly truncated: boolean;
}

export interface MetaRecord {
  readonly state: MetaState;
  readonly tags: readonly MetaTag[];
}

export interface MetaDate {
  readonly y: number;
  readonly mo: number;
  readonly d: number;
  readonly h: number;
  readonly mi: number;
  readonly s: number;
  readonly hasTime: boolean;
}

export interface MetaValue {
  readonly text: string;
  /** `text` as part of a file name (cleaned by Rust), never empty. */
  readonly safe: string;
  readonly raw: string | null;
  readonly date: MetaDate | null;
}

export interface MetaRow {
  readonly path: string;
  readonly state: MetaState;
  /** In the order of the asked keys. */
  readonly values: readonly (MetaValue | null)[];
  /** In the order of the asked tests. */
  readonly matches: readonly boolean[];
}

export type MetaOp =
  'exists' | 'missing' | 'equals' | 'contains' | 'regex' | 'gt' | 'lt' | 'before' | 'after';

export interface MetaTest {
  readonly key: string;
  readonly op: MetaOp;
  readonly value: string;
}

/** Who reads a single file: a new read ends the one still running for the same place. */
export type ReadSlot = 'viewer' | 'quick' | 'properties' | 'rename';

/** ExifTool as Rust found it. */
export interface MetaTool {
  readonly tool: ToolStatus;
  /** Older than the last version with a security fix. */
  readonly securityHint: boolean;
  /** Missing, and the app can install it through Homebrew (`metadataInstall`). */
  readonly canInstall: boolean;
}
