/**
 * Session file DTOs. Keep in sync with `src-tauri/src/session.rs`.
 * Rust bounds every value (`sanitize`) – the frontend may send anything.
 */
import type { TableStateIf } from '@guiexpert/table';

export type Side = 'left' | 'right';

export interface TabSession {
  /** Stable within a session. */
  readonly id: string;
  /** `null` = home directory. Opaque platform path. */
  readonly path: string | null;
  /** Display name of the folder (last breadcrumb segment from Rust), `''` = not known yet. */
  readonly title: string;
  /** Visited folders, newest first, max. 15 (navigation in prompt 003). */
  readonly history: readonly string[];
  /** Path of the entry under the cursor. */
  readonly cursor: string | null;
  /** Prompt 003. */
  readonly hiddenVisible: boolean;
  /** Prompt 003. */
  readonly filterActive: boolean;
  /** Prompt 003. */
  readonly filterText: string;
  /** Column layout, sort and scroll of the GuiExpert Table. */
  readonly table: Partial<TableStateIf> | null;
  /** How the tab shows its folder (design 041 E4); missing = `full`. Rust `session::ViewMode`. */
  readonly view?: ViewMode;
}

/** Full = the table with columns, brief = names in several columns, thumbnails = tiles. */
export type ViewMode = 'full' | 'brief' | 'thumbnails';

export const VIEW_MODES: readonly ViewMode[] = ['full', 'brief', 'thumbnails'];

export interface PanelSession {
  readonly activeTab: number;
  readonly tabs: readonly TabSession[];
}

export interface Session {
  readonly version: 1;
  readonly activeSide: Side;
  /** Share of the left side (0.15 … 0.85). */
  readonly splitter: number;
  readonly favorites: readonly string[];
  /** Recently visited folders, newest first (max. 20). */
  readonly recent: readonly string[];
  readonly panels: { readonly left: PanelSession; readonly right: PanelSession };
  /** Shell bar (design 021 E10); missing in sessions of older builds. */
  readonly shell?: ShellSession;
  /** Terminal field (design 080 E14); missing in sessions of older builds. */
  readonly terminal?: TerminalSession;
}

/** Shell bar state across restarts – never the output. Rust bounds the height (60–800). */
export interface ShellSession {
  readonly visible: boolean;
  readonly outputOpen: boolean;
  /** CSS pixels. */
  readonly outputHeight: number;
}

export const DEFAULT_SHELL_SESSION: ShellSession = {
  visible: false,
  outputOpen: true,
  outputHeight: 160,
};

/** Terminal field across restarts: shown or not and how high – never a running shell. */
export interface TerminalSession {
  readonly visible: boolean;
  /** CSS pixels; Rust bounds it (120–1200). */
  readonly height: number;
}

export const DEFAULT_TERMINAL_SESSION: TerminalSession = { visible: false, height: 280 };

export interface AdjustedPath {
  readonly from: string;
  /** `null` = home directory. */
  readonly to: string | null;
}

export interface LoadedSession {
  readonly session: Session;
  /** The file was broken or unreadable – defaults are used. */
  readonly warning: string | null;
  /** Tab folders that no longer existed and were replaced. */
  readonly adjusted: readonly AdjustedPath[];
}
