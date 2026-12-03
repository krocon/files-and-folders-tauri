import type { TableColumnStateIf, TableStateIf, TableStatePart } from '@guiexpert/table';
import { DirEntry } from '../app/core/fs/fs.models';
import { TableBridge } from '../app/features/browser/file-list/table-bridge';

/**
 * In-memory TableBridge: keeps rows in a display order given by an optional
 * sort function, records calls. Mirrors what the real table does that
 * matters to the controller (focus index survives setRows, clamped).
 */
export class FakeTableBridge implements TableBridge {
  rows: DirEntry[] = [];
  focus = -1;
  calls: string[] = [];
  announcements: string[] = [];
  sortFn: ((a: DirEntry, b: DirEntry) => number) | null = null;

  setRows(rows: readonly DirEntry[]): void {
    this.calls.push(`setRows(${rows.length})`);
    this.all = [...rows];
    const kept = this.all.filter(this.filter);
    this.rows = this.sortFn ? kept.sort(this.sortFn) : kept;
  }

  updateRows(rows: readonly DirEntry[], columns: ReadonlySet<string>): boolean {
    this.calls.push(`updateRows(${rows.length},${[...columns].join('+')})`);
    const byPath = new Map(rows.map((r) => [r.path, r]));
    if (rows.some((r) => !this.all.some((a) => a.path === r.path))) {
      return false;
    }
    this.all = this.all.map((r) => byPath.get(r.path) ?? r);
    this.rows = this.rows.map((r) => byPath.get(r.path) ?? r);
    return true;
  }

  /** Rows hidden by the external filter (set by tests). */
  filter: (r: DirEntry) => boolean = () => true;
  private all: DirEntry[] = [];

  filterChanged(): void {
    this.calls.push('filterChanged');
    this.rows = this.all.filter(this.filter);
    if (this.sortFn) {
      this.rows.sort(this.sortFn);
    }
  }

  /** Simulates a header sort: order changes, focus index stays. */
  sort(fn: (a: DirEntry, b: DirEntry) => number): void {
    this.sortFn = fn;
    this.rows = [...this.rows].sort(fn);
  }

  displayedRows(): readonly DirEntry[] {
    return this.rows;
  }

  focusedRow(): number {
    return this.focus;
  }

  setFocusedRow(index: number): void {
    this.calls.push(`setFocusedRow(${index})`);
    this.focus = index;
  }

  layoutChanged(): void {
    this.calls.push('layoutChanged');
  }

  repaint(): void {
    this.calls.push('repaint');
  }

  announce(text: string): void {
    this.announcements.push(text);
  }

  readonly hiddenColumns = new Set<string>(['dir']);
  emptyText: string | null = null;

  setEmptyText(text: string | null): void {
    this.emptyText = text;
  }

  presentation: { headers: Readonly<Record<string, string>>; rowHeight: number } | null = null;

  setPresentation(p: { headers: Readonly<Record<string, string>>; rowHeight: number }): void {
    this.presentation = p;
  }

  setColumnVisible(property: string, visible: boolean): void {
    this.calls.push(`setColumnVisible(${property},${visible})`);
    if (visible) {
      this.hiddenColumns.delete(property);
    } else {
      this.hiddenColumns.add(property);
    }
  }

  /** The last column layout applied (design 041). */
  columns: readonly TableColumnStateIf[] = [];

  applyColumns(columns: readonly TableColumnStateIf[]): void {
    this.calls.push('applyColumns');
    this.columns = columns;
  }

  releaseMouse(): void {
    this.calls.push('releaseMouse');
  }

  columnAt(index: number): string | null {
    return this.columns[index]?.property ?? null;
  }

  covered = false;

  setCovered(covered: boolean): void {
    this.covered = covered;
    if (covered) {
      this.rename = null;
    }
  }

  /** What `getTableState` returns; `applyTableState` records and merges into it. */
  tableState: Partial<TableStateIf> = { version: 1 };

  getTableState(): Partial<TableStateIf> {
    return structuredClone(this.tableState);
  }

  applyTableState(state: Partial<TableStateIf>, parts: readonly TableStatePart[]): void {
    const wanted = parts.filter((p) => p in state);
    if (wanted.length === 0) {
      return;
    }
    this.calls.push(`applyTableState(${wanted.join(',')})`);
    this.tableState = { ...this.tableState, ...structuredClone(state) };
  }

  /** The open in-place rename: `finish` simulates Enter (a name) or Escape (null). */
  rename: { path: string; selectEnd: number; finish: (value: string | null) => void } | null = null;
  canEdit = true;

  startRename(path: string, selectEnd: number, done: (value: string | null) => void): boolean {
    if (this.covered || !this.canEdit || !this.rows.some((r) => r.path === path)) {
      return false;
    }
    this.rename = {
      path,
      selectEnd,
      finish: (value) => {
        this.rename = null;
        done(value);
      },
    };
    return true;
  }

  /** Row index `rowIndexAt` answers (tests set it). */
  rowAt = -1;

  rowIndexAt(): number {
    return this.rowAt;
  }
}
