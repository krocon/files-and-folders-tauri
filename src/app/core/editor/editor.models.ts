import type { EncodingId } from '../preview/preview.models';

/** Tells whether a file is still the one that was read (Rust `editor_file::Stamp`). */
export interface Stamp {
  readonly size: number;
  /** Nanoseconds since 1970 as text – a number does not hold them. */
  readonly modifiedNs: string | null;
}

/** A text file for the built-in editor (Rust `editor_file::EditorFile`, design 090). */
export interface EditorFile {
  readonly path: string;
  readonly name: string;
  readonly text: string;
  readonly encoding: EncodingId;
  readonly bom: boolean;
  /** Some bytes mean nothing in this encoding: saving would lose them. */
  readonly lossy: boolean;
  readonly readOnly: boolean;
  readonly stamp: Stamp;
}

export interface SaveRequest {
  readonly text: string;
  readonly encoding: EncodingId;
  readonly bom: boolean;
  readonly expected: Stamp;
  /** Write even if the file is another one by now, or gone. */
  readonly overwrite: boolean;
}

/** What an editor window hears (Rust `editor_window::EditorEvent`). */
export type EditorEvent =
  /** The window – or the whole app: `quit` – wants to close, but there is unsaved text. */
  | { readonly type: 'closeRequested'; readonly quit: boolean }
  /** Colours, language or font size may have changed. */
  | { readonly type: 'lookChanged' };
