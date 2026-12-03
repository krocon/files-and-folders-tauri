import {
  ColumnDefIf,
  TableApi,
  TableColumnStateIf,
  TableStateIf,
  TableStatePart,
} from '@guiexpert/table';
import { DirEntry } from '../../../core/fs/fs.models';
import { FileBodyModel } from './file-table-model';
import { RenameEditor } from './rename-editor';

/**
 * The few table operations the file list needs. Hides the GuiExpert API
 * (and its workarounds, see design 001 §3) behind a small interface that can
 * be faked in unit tests – jsdom has no layout, the real table is tested
 * end-to-end.
 */
export interface TableBridge {
  /** Replaces the rows, re-applies filter and sort and repaints. */
  setRows(rows: readonly DirEntry[]): void;
  /** The external row filter changed (hidden files, quick filter). */
  filterChanged(): void;
  /** Rows in display order (sorted/filtered). */
  /**
   * Replaces rows of the same entries (sizes/times changed, review 012 #5):
   * re-sorts only if a changed column is sorted, repaints only if one is
   * displayed, keeps the F2 editor. False = not all rows found (use setRows).
   */
  updateRows(rows: readonly DirEntry[], columns: ReadonlySet<string>): boolean;
  displayedRows(): readonly DirEntry[];
  /** Displayed index of the focused row, -1 if none. */
  focusedRow(): number;
  /** Moves the focus (cursor) to a displayed row and scrolls it into view. */
  setFocusedRow(index: number, options?: { readonly centerIfOutside?: boolean }): void;
  /** Re-measures wrapper geometry immediately (e.g. when the quick-search bar opens/closes) and keeps the cursor visible. */
  layoutChanged?(): void;
  repaint(): void;
  announce(text: string): void;
  /** Shows or hides a column (the folder column of a result tab, design 009). */
  setColumnVisible(property: string, visible: boolean): void;
  /**
   * Order, visibility and widths of all columns in one step (design 041 E1) – no new
   * table. Columns without a width get the width of the code back.
   */
  applyColumns(columns: readonly TableColumnStateIf[]): void;
  /** Property of the column at a model index (a header click), null if there is none. */
  columnAt(index: number): string | null;
  /**
   * The table is behind another view of the same rows (design 041 E7): it keeps order,
   * filter and cursor, but nothing can be edited in it.
   */
  setCovered(covered: boolean): void;
  /** An own "no rows" text over the empty list (result tab), `null` = the table's default. */
  setEmptyText(text: string | null): void;
  /** Column layout, sort and scroll position (per tab, design 004 E2). */
  getTableState(): Partial<TableStateIf>;
  /** Applies parts of a saved table state (sort also re-sorts the rows). */
  applyTableState(state: Partial<TableStateIf>, parts: readonly TableStatePart[]): void;
  /**
   * Opens the in-place editor on the name of `path` (design 006 E3); `selectEnd`
   * = selected part of the name. `done` gets the typed name, or null if cancelled.
   * False if the entry is not displayed or the table cannot edit now.
   */
  startRename(path: string, selectEnd: number, done: (value: string | null) => void): boolean;
  /** Displayed index of the body row containing `element` (drag and drop), -1 if none. */
  rowIndexAt(element: Element): number;
  /**
   * The mouse press in the table is over without a mouseup: a drag handed to the system
   * (design 028 – the native drag keeps the mouse) or a cancelled pointer. A column move or
   * resize in the table is cancelled, no click is reported. The table notices it by itself
   * with the next move without the button; we know the moment (`tableApi.releaseMouse`,
   * table 1.1.119 – before, it stayed pressed and went on dragging a column).
   */
  releaseMouse(): void;
  /**
   * Column titles (by property) and row height changed (language, density – design
   * 015): applied to the live model and repainted, no new table.
   */
  setPresentation(p: Presentation): void;
}

/** Column titles (by property) and body row height (design 015). */
export interface Presentation {
  readonly headers: Readonly<Record<string, string>>;
  readonly rowHeight: number;
}

/** The parts of the table state that belong to a tab. */
export const TAB_TABLE_PARTS: readonly TableStatePart[] = ['columns', 'sort', 'scroll'];

export function createTableBridge(
  api: TableApi,
  body: FileBodyModel,
  columnDefs: readonly ColumnDefIf[] = [],
): TableBridge {
  const scope = api.getTableScope();
  let manualOverlay = false;
  let covered = false;
  const stopRename = () => {
    body.renaming?.editor.cancel();
  };
  return {
    setRows(rows) {
      // a reload under the F2 editor (e.g. a background copy into this folder): close it
      // while the rows change, then reopen it with the typed text if the entry is still there
      const renaming = body.renaming;
      if (renaming) {
        body.renaming = null;
        api.stopEditing(true);
      }
      api.setRows([...rows]);
      api.externalFilterChanged();
      // setRows resets the order (G4) – re-apply the sort of the header
      api.reSort();
      api.repaintHard();
      if (renaming) {
        const index = body.getFilteredRows().findIndex((r) => r.path === renaming.path);
        body.renaming = renaming;
        if (index < 0 || !api.startEditing(index, 'name')) {
          renaming.editor.cancel();
        }
      }
    },
    updateRows(rows, columns) {
      const { found, visible } = body.replaceRows(rows);
      if (found !== rows.length) {
        return false;
      }
      if (!visible || body.renaming) {
        // hidden/filtered rows need no repaint; an open F2 editor stays (the next repaint shows them)
        return true;
      }
      const sorted = api.getState(['sort']).sort ?? [];
      if (sorted.some((s) => s.property !== undefined && columns.has(s.property))) {
        api.reSort();
        api.repaintHard();
      } else {
        api.repaint();
      }
      return true;
    },
    filterChanged() {
      api.externalFilterChanged();
      api.reSort();
      api.repaintHard();
    },
    displayedRows: () => body.getFilteredRows(),
    setEmptyText(text) {
      if (text !== null) {
        api.showNoRowsOverlay(text);
        manualOverlay = true;
      } else if (manualOverlay) {
        api.hideOverlay();
        manualOverlay = false;
      }
    },
    setColumnVisible(property, visible) {
      if (api.isColumnVisible(property) !== visible) {
        api.setColumnVisible(property, visible);
      }
    },
    focusedRow() {
      const focus = scope.focusModel()?.getFocus();
      return focus ? focus[0] : -1;
    },
    setFocusedRow(index, options) {
      // no public setFocus on TableApi (G1)
      scope.focusModel()?.setFocus(index, 0);
      if (options?.centerIfOutside) {
        const first = api.getFirstFullVisibleRowIndex();
        const last = api.getLastFullVisibleRowIndex();
        const visible = api.getDisplayedRowCount();
        if (first < 0 || last < 0 || index < first || index > last) {
          const offset = visible > 2 ? Math.floor(visible / 3) : 0;
          api.scrollToIndex(-1, Math.max(0, index - offset));
        }
      } else {
        api.ensureRowIsVisible(index);
      }
      api.repaint();
    },
    layoutChanged() {
      api.recalcWrappers();
      const focus = scope.focusModel()?.getFocus();
      const row = focus ? focus[0] : -1;
      if (row >= 0 && row < body.getFilteredRows().length) {
        api.ensureRowIsVisible(row);
        api.repaint();
      }
    },
    repaint: () => api.repaint(),
    announce: (text) => api.announce(text),
    getTableState: () => api.getState([...TAB_TABLE_PARTS]),
    applyColumns(columns) {
      api.applyState({ columns: columns.map((c) => ({ ...c })) }, ['columns']);
    },
    columnAt(index) {
      return api.getTableModel().getColumnDefs()?.[index]?.property ?? null;
    },
    setCovered(value) {
      if (covered !== value) {
        covered = value;
        if (value) {
          stopRename();
        }
      }
    },
    startRename(path, selectEnd, done) {
      stopRename();
      if (covered) {
        return false; // no cell to edit in: the caller opens the dialog
      }
      const rows = body.getFilteredRows();
      const index = rows.findIndex((r) => r.path === path);
      if (index < 0) {
        return false;
      }
      const editor = new RenameEditor(rows[index].name, selectEnd, (value) => {
        if (body.renaming?.editor === editor) {
          body.renaming = null;
          api.stopEditing(true); // closes the cell editor, focus back to the table
        }
        done(value);
      });
      body.renaming = { path, editor };
      if (!api.startEditing(index, 'name')) {
        body.renaming = null;
        return false;
      }
      return true;
    },
    rowIndexAt(element) {
      // TODO(guiexpert): no "row at point" API (G18): body cells carry data-area="body" and the displayed row index
      const cell = element.closest('[data-area="body"][data-row-index]');
      if (!cell || !scope.hostElement.contains(cell)) {
        return -1;
      }
      const index = Number(cell.getAttribute('data-row-index'));
      return Number.isInteger(index) && index >= 0 && index < body.getFilteredRows().length
        ? index
        : -1;
    },
    releaseMouse() {
      api.releaseMouse();
    },
    setPresentation({ headers, rowHeight }) {
      const header = api.getTableModel().getAreaModel('header');
      for (const def of columnDefs) {
        const label = headers[def.property];
        // the columns can be in another order than at creation (design 041): by property
        // TODO(guiexpert): no `setColumnHeaderLabel(property, label)` (G23)
        const i = api.getColumnIndex(def.property);
        if (label !== undefined && i >= 0 && header.getValueAt(0, i) !== label) {
          def.headerLabel = label;
          // the header row is a copy of the titles made at creation (public AreaModel API)
          header.setValue(0, i, label);
        }
      }
      if (body.defaultRowHeight !== rowHeight) {
        body.defaultRowHeight = rowHeight;
        // content height and wrappers were sized with the old height (E2E 015: last row clipped)
        api.getTableModel().recalcHeightAndPadding();
        api.recalcWrappers();
      }
      api.repaintHard();
    },
    applyTableState(state, parts) {
      const wanted = parts.filter((p) => p in state);
      if (wanted.length === 0) {
        return;
      }
      api.applyState(state, wanted);
      if (wanted.includes('sort')) {
        // applyState sets the sort icons; the rows follow with reSort (as after setRows, G4)
        api.reSort();
        api.repaintHard();
      }
    },
  };
}

/**
 * Removes default bindings that clash with file-manager keys
 * (Ctrl/⌘+X = DESELECT_ALL in the table, later "cut"). The mapping cannot be
 * unbound through options (G5), but the live object can be changed.
 */
export function removeConflictingShortcuts(api: TableApi): void {
  const mapping = api.getShortcutActionMapping() as Record<string, string>;
  for (const key of Object.keys(mapping)) {
    const isCut = /(^|[+ ])x$/.test(key) && /(ctrl|meta|cmd)/.test(key);
    if (isCut && mapping[key] === 'DESELECT_ALL') {
      delete mapping[key];
    }
  }
}
