import type { TableStateIf } from '@guiexpert/table';
import { stemLength } from '../../ops/ops-logic';
import { FileActionModifier } from '../../../core/fileactions/file-actions.models';
import { DirEntry, isArrivingRow, isNavigableDir, isParentRow } from '../../../core/fs/fs.models';
import { modifiersOf } from '../../fileactions/file-actions-logic';
import { FileBrowserStore } from '../file-browser.store';
import { quickSearchMatches, stepQuickSearchMatch } from './quick-search-logic';
import { TableBridge } from './table-bridge';

/** Result of a quick search or step in the displayed rows. */
export interface QuickSearchResult {
  /** Matched entry name, or null when no entry matches. */
  readonly name: string | null;
  /** 1-based index of the active match among all matches (0 when none). */
  readonly current: number;
  /** Total number of matching entries in the displayed list. */
  readonly total: number;
}

/** Callbacks into the surrounding panel. */
export interface FileListHooks {
  /** Strg/⌘+Enter on a folder. */
  openInNewTab?(entry: DirEntry): void;
  /**
   * Double-click on an entry with the keys held. `rule`: a double-click action took it
   * (design 073 – the marks of the first click are undone); `handled`: something else
   * took it (e.g. "view" instead of "open", design 015); `open`: open as usual.
   */
  doubleClick?(entry: DirEntry, modifiers: readonly FileActionModifier[]): DoubleClickResult;
}

export type DoubleClickResult = 'rule' | 'handled' | 'open';

/** The store API the controller uses (keeps tests independent of Angular DI). */
export type FileListStore = Pick<
  FileBrowserStore,
  | 'cursorPath'
  | 'setCursor'
  | 'open'
  | 'up'
  | 'toggleMark'
  | 'setMarked'
  | 'markRange'
  | 'markAll'
  | 'clearMarks'
  | 'replaceMarks'
  | 'invertMarks'
  | 'isMarked'
  | 'marked'
  | 'restoreMarks'
>;

export interface ClickInput {
  area: 'header' | 'body' | 'footer' | undefined;
  rowIndex: number;
  clickCount: number;
  shiftKey: boolean;
  /** Ctrl (Windows/Linux) or ⌘ (macOS). */
  toggleKey: boolean;
  /** Alt / ⌥ (design 073). */
  altKey?: boolean;
}

/**
 * Behaviour of one file list, independent of Angular and of the real table
 * (talks to a {@link TableBridge}). The store is the source of truth for
 * cursor and marks; the table owns the display order.
 *
 * Keys reach it as actions (prompt 002: `ActionService` → `FilePanel`); the
 * methods here are what those actions do.
 */
export const TYPE_AHEAD_RESET_MS = 1500;

/**
 * Where the cursor goes instead of the row of an arriving file at `index` (it is no
 * entry: the cursor never rests on it). Coming from `from` (-1: nowhere) the cursor
 * goes on in its direction to the next entry, else back to the nearest one before;
 * -1 if the list has nothing else.
 */
export function skipArriving(rows: readonly DirEntry[], index: number, from: number): number {
  const step = from >= 0 && from > index ? -1 : 1;
  for (const dir of [step, -step]) {
    for (let i = index + dir; i >= 0 && i < rows.length; i += dir) {
      if (!isArrivingRow(rows[i])) {
        return i;
      }
    }
  }
  return -1;
}

export class FileListController {
  /** Cursor before the latest focus change – anchor for Shift+click. */
  private previousCursor: string | null = null;
  /**
   * Marks before a Mod/Shift click changed them, for the row clicked: the double click
   * that follows may be a rule, which leaves the marks as they were (design 073 E15).
   */
  private marksBeforeClick: {
    readonly path: string;
    readonly marks: ReadonlySet<string>;
    readonly anchor: string | null;
  } | null = null;

  constructor(
    private readonly bridge: TableBridge,
    private readonly store: FileListStore,
    private readonly hooks: FileListHooks = {},
  ) {}

  /**
   * New listing: rows to the table, cursor to the wanted entry (or the first row).
   * `tableState` (tab switch): columns and sort before the cursor, scroll last –
   * so the saved scroll position wins over "scroll the cursor into view".
   */
  showRows(rows: readonly DirEntry[], label?: string, tableState?: Partial<TableStateIf>): void {
    this.bridge.setRows(rows);
    if (tableState) {
      this.bridge.applyTableState(tableState, ['columns', 'sort']);
    }
    this.restoreCursor();
    if (tableState) {
      this.bridge.applyTableState(tableState, ['scroll']);
    }
    if (label !== undefined) {
      const n = rows.length;
      this.bridge.announce(`${label}, ${n} ${n === 1 ? 'entry' : 'entries'}`);
    }
  }

  /** Puts the table focus back on `store.cursorPath` (e.g. after sorting or clearing a filter). */
  restoreCursor(centerIfOutside = false): void {
    const rows = this.bridge.displayedRows();
    if (rows.length === 0) {
      return;
    }
    const wanted = this.store.cursorPath();
    const index = wanted === null ? -1 : rows.findIndex((r) => r.path === wanted);
    let target = index >= 0 ? index : 0;
    if (isArrivingRow(rows[target])) {
      // the first row is a file still arriving: the first entry instead
      target = skipArriving(rows, target, -1);
      if (target < 0) {
        this.store.setCursor(null); // nothing but arriving files: no cursor entry
        return;
      }
    }
    this.bridge.setFocusedRow(target, centerIfOutside ? { centerIfOutside: true } : undefined);
    this.store.setCursor(rows[target].path);
  }

  /**
   * After rows were replaced in place: the table keeps its focused row index, but the store
   * may want another entry (the shown folder loaded again with a cursor) or the entry may
   * have moved (re-sorted). The table does not report a click on the row that has its focus
   * already, so the two would stay apart: one file highlighted, F8 acting on another.
   * Nothing happens while they agree – a refresh must not scroll the list to the cursor.
   */
  syncCursor(): void {
    const focused = this.bridge.displayedRows()[this.bridge.focusedRow()];
    if (focused?.path !== this.store.cursorPath()) {
      this.restoreCursor();
    }
  }

  /**
   * A press on a row (any button): the focus change that follows is the mouse's, not a
   * key's – on the row of an arriving file the cursor then stays where it is.
   */
  pressed(rowIndex: number): void {
    this.pressedRow = rowIndex;
  }

  /** A key went down: focus changes are the keyboard's again. */
  keyed(): void {
    this.pressedRow = -1;
  }

  private pressedRow = -1;

  /** Table → store: the focus moved (keyboard or mouse). */
  onFocusChanged(rowIndex: number): void {
    const rows = this.bridge.displayedRows();
    let row = rows[rowIndex];
    if (row && isArrivingRow(row)) {
      if (this.bridge.focusedRow() !== rowIndex) {
        return; // reported twice (by the table and by us): the cursor went on already
      }
      // no entry: the cursor never rests on it – it skips the row, a click leaves it
      const from = rows.findIndex((r) => r.path === this.store.cursorPath());
      const target =
        this.pressedRow === rowIndex && from >= 0 ? from : skipArriving(rows, rowIndex, from);
      if (target < 0) {
        return;
      }
      this.bridge.setFocusedRow(target);
      row = rows[target];
    }
    // the table also reports focus changes we made ourselves – only real moves count
    if (!row || row.path === this.store.cursorPath()) {
      return;
    }
    this.previousCursor = this.store.cursorPath();
    this.store.setCursor(row.path);
  }

  onClick(click: ClickInput): void {
    if (click.area !== 'body') {
      return;
    }
    const row = this.bridge.displayedRows()[click.rowIndex];
    if (!row || isArrivingRow(row)) {
      // an arriving file is no entry: nothing to open or mark
      this.marksBeforeClick = null;
      return;
    }
    const modifiers = modifiersOf({ ...click, altKey: click.altKey ?? false });
    if (click.clickCount >= 2) {
      const before = this.marksBeforeClick;
      this.marksBeforeClick = null;
      const result = this.hooks.doubleClick?.(row, modifiers) ?? 'open';
      if (result === 'open') {
        void this.store.open(row);
      } else if (result === 'rule' && before?.path === row.path) {
        this.store.restoreMarks(before.marks);
        this.previousCursor = before.anchor;
      }
      return;
    }
    this.marksBeforeClick =
      click.toggleKey || click.shiftKey
        ? { path: row.path, marks: this.store.marked(), anchor: this.previousCursor }
        : null;
    if (click.toggleKey) {
      this.store.toggleMark(row.path);
    } else if (click.shiftKey && this.previousCursor !== null) {
      this.store.markRange(this.previousCursor, row.path, this.displayedPaths());
    }
  }

  openCursor(): boolean {
    const row = this.cursorRow();
    if (!row) {
      return false;
    }
    void this.store.open(row);
    return true;
  }

  /** Strg/⌘+Enter: open the folder under the cursor (or a result hit's folder) in a new tab. */
  openCursorInNewTab(): boolean {
    const row = this.cursorRow();
    if (!row || !this.hooks.openInNewTab) {
      return false;
    }
    const dir = isNavigableDir(row);
    if (dir ? row.lossyName : !hitDir(row)) {
      return false;
    }
    this.hooks.openInNewTab(row);
    return true;
  }

  /** Space/Insert: toggle the mark of the cursor entry and move down (Total Commander). */
  toggleMarkAndAdvance(): void {
    this.toggleMarkAndMove(1);
  }

  /** Space (`delta` 1), Shift+Space (-1) and Mod+Shift+Space (0) of the old version (018 J10). */
  toggleMarkAndMove(delta: -1 | 0 | 1): void {
    const row = this.cursorRow();
    if (!row) {
      return;
    }
    this.store.toggleMark(row.path);
    if (delta !== 0) {
      this.move(delta);
    } else {
      this.bridge.repaint();
    }
  }

  /** Shift+Pos1/Ende: mark from the cursor to the first/last entry and move there. */
  markToEdge(edge: 'start' | 'end'): void {
    const rows = this.bridge.displayedRows();
    const current = this.bridge.focusedRow();
    if (rows.length === 0 || current < 0) {
      return;
    }
    const target = edge === 'start' ? 0 : rows.length - 1;
    const [from, to] = current <= target ? [current, target] : [target, current];
    this.store.setMarked(
      rows.slice(from, to + 1).map((r) => r.path),
      true,
    );
    this.bridge.setFocusedRow(target);
    this.onFocusChanged(target);
    this.bridge.repaint();
  }

  markAll(): void {
    this.store.markAll(this.displayedPaths());
    this.bridge.repaint();
  }

  clearMarks(): void {
    this.store.clearMarks();
    this.bridge.repaint();
  }

  replaceMarks(nextMarked: ReadonlySet<string>): void {
    this.store.replaceMarks(this.displayedPaths(), nextMarked);
    this.bridge.repaint();
  }

  invertMarks(): void {
    this.store.invertMarks(this.displayedPaths());
    this.bridge.repaint();
  }

  /** Marks (or unmarks) every displayed entry whose name matches. Returns the number of matches. */
  markMatching(matches: (name: string) => boolean, mark: boolean): number {
    const paths = this.bridge
      .displayedRows()
      .filter((r) => matches(r.name))
      .map((r) => r.path);
    this.store.setMarked(paths, mark);
    this.bridge.repaint();
    return paths.length;
  }

  /**
   * The entries the list displays, in its order – without the rows of files still
   * arriving: those are no entries, nothing may act on them. For a row index of the
   * list use {@link rowAt}.
   */
  displayedEntries(): readonly DirEntry[] {
    const rows = this.bridge.displayedRows();
    return rows.some(isArrivingRow) ? rows.filter((r) => !isArrivingRow(r)) : rows;
  }

  /** The entry at a displayed row index; undefined for no row and for an arriving file. */
  rowAt(index: number): DirEntry | undefined {
    const row = this.bridge.displayedRows()[index];
    return row && !isArrivingRow(row) ? row : undefined;
  }

  cursorEntry(): DirEntry | undefined {
    return this.cursorRow();
  }

  /** Moves the cursor to `path` (viewer ←/→, design 010 E8); false if it is not displayed. */
  moveCursorTo(path: string): boolean {
    const index = this.bridge.displayedRows().findIndex((r) => r.path === path);
    if (index < 0) {
      return false;
    }
    this.bridge.setFocusedRow(index);
    this.onFocusChanged(index);
    return true;
  }

  /** Moves the cursor to a displayed row (the tile views, design 041 E7); false if there is none. */
  moveCursorToIndex(index: number): boolean {
    if (index < 0 || index >= this.bridge.displayedRows().length) {
      return false;
    }
    this.bridge.setFocusedRow(index);
    this.onFocusChanged(index);
    return true;
  }

  /**
   * F2: edit the name of `entry` in place, the name without extension selected
   * (design 006 E3). False if the list cannot edit it now (the caller opens the dialog).
   */
  startRename(entry: DirEntry, done: (value: string | null) => void): boolean {
    return this.bridge.startRename(
      entry.path,
      stemLength(entry.name, entry.kind === 'directory'),
      done,
    );
  }

  /** Shift+↑/↓: mark the cursor entry and move. */
  markAndMove(delta: number): void {
    const row = this.cursorRow();
    if (!row) {
      return;
    }
    this.store.setMarked([row.path], true);
    this.move(delta);
  }

  private move(delta: number): void {
    const rows = this.bridge.displayedRows();
    const current = this.bridge.focusedRow();
    const next = Math.min(rows.length - 1, Math.max(0, current + delta));
    if (next !== current) {
      this.bridge.setFocusedRow(next);
      this.onFocusChanged(next);
    } else {
      this.bridge.repaint();
    }
  }

  private cursorRow(): DirEntry | undefined {
    return this.rowAt(this.bridge.focusedRow());
  }

  private displayedPaths(): string[] {
    return this.bridge
      .displayedRows()
      .filter((r) => !isParentRow(r) && !isArrivingRow(r))
      .map((r) => r.path);
  }

  // ---- type-ahead / quick search (design 003 E6, Total Commander quick search) ----

  private typed = '';
  private typedAt = 0;

  /**
   * Jumps to the first entry matching `query` (prefix before substring, accent- and
   * case-insensitive, supports `*`/`?` wildcards) and scrolls it into view.
   */
  quickSearch(query: string): QuickSearchResult {
    const rows = this.bridge.displayedRows();
    const matches = quickSearchMatches(rows, query);
    if (matches.length === 0) {
      return { name: null, current: 0, total: 0 };
    }
    const index = matches[0];
    this.bridge.setFocusedRow(index, { centerIfOutside: true });
    this.onFocusChanged(index);
    return { name: rows[index].name, current: 1, total: matches.length };
  }

  /** Jumps to the next (`+1`) or previous (`-1`) entry matching `query`, wrapping around. */
  stepQuickSearch(query: string, delta: -1 | 1): QuickSearchResult {
    const rows = this.bridge.displayedRows();
    const matches = quickSearchMatches(rows, query);
    const index = stepQuickSearchMatch(matches, this.bridge.focusedRow(), delta);
    if (index < 0) {
      return { name: null, current: 0, total: 0 };
    }
    this.bridge.setFocusedRow(index, { centerIfOutside: true });
    this.onFocusChanged(index);
    return { name: rows[index].name, current: matches.indexOf(index) + 1, total: matches.length };
  }

  /** Match count and 1-based position of the current cursor for `query`, without moving. */
  quickSearchStatus(query: string): QuickSearchResult {
    const rows = this.bridge.displayedRows();
    const matches = quickSearchMatches(rows, query);
    if (matches.length === 0) {
      return { name: null, current: 0, total: 0 };
    }
    const focused = this.bridge.focusedRow();
    const pos = matches.indexOf(focused);
    const idx = pos >= 0 ? focused : matches[0];
    return {
      name: rows[idx]?.name ?? null,
      current: pos >= 0 ? pos + 1 : 0,
      total: matches.length,
    };
  }

  /** Re-measures the table viewport and ensures the focused row is visible (after the quick-search bar resizes the list). */
  revealCursor(): void {
    if (this.bridge.layoutChanged) {
      this.bridge.layoutChanged();
      return;
    }
    const rows = this.bridge.displayedRows();
    const focused = this.bridge.focusedRow();
    if (focused >= 0 && focused < rows.length) {
      this.bridge.setFocusedRow(focused);
    }
  }

  /**
   * A printable character typed in the list: extends the prefix (reset after
   * {@link TYPE_AHEAD_RESET_MS}) and moves the cursor to the first entry starting
   * with it (accent- and case-insensitive), otherwise to the first containing it.
   * Returns the name found, or null.
   */
  typeAhead(char: string, now = Date.now()): string | null {
    this.typed = now - this.typedAt > TYPE_AHEAD_RESET_MS ? char : this.typed + char;
    this.typedAt = now;
    return this.quickSearch(this.typed).name;
  }

  resetTypeAhead(): void {
    this.typed = '';
    this.typedAt = 0;
  }
}

function hitDir(entry: DirEntry): string | null {
  const dir = (entry as { readonly dir?: string }).dir;
  return typeof dir === 'string' && dir.length > 0 ? dir : null;
}
