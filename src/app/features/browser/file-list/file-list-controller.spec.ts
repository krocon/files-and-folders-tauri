import { JobsApi } from '../../../core/jobs/jobs-api';
import { FakeJobsApi } from '../../../../testing/fake-jobs-api';
import { TestBed } from '@angular/core/testing';
import { FsApi } from '../../../core/fs/fs-api';
import { arrivingRow, DirEntry, parentRow } from '../../../core/fs/fs.models';
import { FakeTableBridge } from '../../../../testing/fake-table-bridge';
import { dir, entry, FakeFsApi, listing } from '../../../../testing/fs-fixtures';
import { FileBrowserStore } from '../file-browser.store';
import { ClickInput, FileListController, skipArriving } from './file-list-controller';
const click = (rowIndex: number, mods: Partial<ClickInput> = {}): ClickInput => ({
  area: 'body',
  rowIndex,
  clickCount: 1,
  shiftKey: false,
  toggleKey: false,
  ...mods,
});

describe('FileListController', () => {
  let api: FakeFsApi;
  let store: FileBrowserStore;
  let bridge: FakeTableBridge;
  let ctrl: FileListController;
  const rows: DirEntry[] = [
    dir('Sub', { path: '/h/Sub' }),
    entry('a.txt', { path: '/h/a.txt', size: 3 }),
    entry('b.txt', { path: '/h/b.txt', size: 1 }),
    entry('c.txt', { path: '/h/c.txt', size: 2 }),
  ];

  /** Like the real table: the focus moves first, then the event is reported. */
  const focusRow = (i: number) => {
    bridge.focus = i;
    ctrl.onFocusChanged(i);
  };

  beforeEach(async () => {
    api = new FakeFsApi();
    api.handler = (p) =>
      Promise.resolve(
        p === '/h/Sub'
          ? listing('/h/Sub', [entry('x', { path: '/h/Sub/x' })], '/h')
          : listing('/h', rows, '/'),
      );
    TestBed.configureTestingModule({
      providers: [
        FileBrowserStore,
        { provide: FsApi, useValue: api },
        { provide: JobsApi, useValue: new FakeJobsApi() },
      ],
    });
    store = TestBed.inject(FileBrowserStore);
    bridge = new FakeTableBridge();
    ctrl = new FileListController(bridge, store);
    await store.load('/h');
    ctrl.showRows(store.entries(), 'h');
  });

  it('shows rows, focuses the first row and announces the folder', () => {
    expect(bridge.calls.slice(0, 2)).toEqual(['setRows(4)', 'setFocusedRow(0)']);
    expect(store.cursorPath()).toBe('/h/Sub');
    expect(bridge.announcements).toEqual(['h, 4 entries']);
  });

  it('puts the cursor on the wanted entry after loading (e.g. after "up")', () => {
    store.setCursor('/h/c.txt');
    ctrl.showRows(store.entries());
    expect(bridge.focus).toBe(3);
  });

  it('keeps the cursor on the same entry after the table re-sorted', () => {
    focusRow(1); // a.txt
    bridge.sort((x, y) => (x.size ?? -1) - (y.size ?? -1)); // Sub, b, c, a
    expect(bridge.rows[bridge.focus].name).not.toBe('a.txt'); // the table's index points elsewhere …
    ctrl.restoreCursor();
    expect(bridge.rows[bridge.focus].name).toBe('a.txt'); // … the controller fixes it by path
  });

  it('syncs table focus changes to the store', () => {
    focusRow(2);
    expect(store.cursorPath()).toBe('/h/b.txt');
    ctrl.onFocusChanged(99);
    expect(store.cursorPath()).toBe('/h/b.txt');
  });

  it('opens the cursor folder and goes up again', async () => {
    expect(ctrl.openCursor()).toBe(true);
    await vi.waitFor(() => expect(store.path()).toBe('/h/Sub'));
    await store.up();
    await vi.waitFor(() => expect(store.path()).toBe('/h'));
    expect(store.cursorPath()).toBe('/h/Sub');
  });

  it('opens on double click, ignores header clicks', async () => {
    ctrl.onClick(click(0, { area: 'header', clickCount: 2 }));
    expect(api.calls).toEqual(['/h']);
    ctrl.onClick(click(0, { clickCount: 2 }));
    await vi.waitFor(() => expect(store.path()).toBe('/h/Sub'));
  });

  it('toggles the mark and moves the cursor down (Space/Insert)', () => {
    focusRow(1);
    ctrl.toggleMarkAndAdvance();
    expect(store.isMarked('/h/a.txt')).toBe(true);
    expect(store.cursorPath()).toBe('/h/b.txt');
    ctrl.toggleMarkAndAdvance();
    expect(store.isMarked('/h/b.txt')).toBe(true);
    expect(store.cursorPath()).toBe('/h/c.txt');
    ctrl.toggleMarkAndAdvance(); // last row: marks, cursor stays
    expect(store.isMarked('/h/c.txt')).toBe(true);
    expect(store.cursorPath()).toBe('/h/c.txt');
  });

  it('Shift+Space toggles and moves up, Mod+Shift+Space toggles in place (018 J10, mr)', () => {
    focusRow(2);
    ctrl.toggleMarkAndMove(-1);
    expect(store.isMarked('/h/b.txt')).toBe(true);
    expect(store.cursorPath()).toBe('/h/a.txt');
    ctrl.toggleMarkAndMove(0);
    expect(store.isMarked('/h/a.txt')).toBe(true);
    expect(store.cursorPath()).toBe('/h/a.txt');
    ctrl.toggleMarkAndMove(0);
    expect(store.isMarked('/h/a.txt')).toBe(false);
  });

  it('marks and moves (Shift+↓/↑)', () => {
    ctrl.markAndMove(1);
    ctrl.markAndMove(1);
    expect([...store.marked()].sort()).toEqual(['/h/Sub', '/h/a.txt']);
    expect(store.cursorPath()).toBe('/h/b.txt');
  });

  it('marks to the first/last entry (Shift+Pos1/Ende)', () => {
    focusRow(2);
    ctrl.markToEdge('end');
    expect([...store.marked()].sort()).toEqual(['/h/b.txt', '/h/c.txt']);
    expect(store.cursorPath()).toBe('/h/c.txt');
    ctrl.markToEdge('start');
    expect(store.marked().size).toBe(4);
    expect(store.cursorPath()).toBe('/h/Sub');
  });

  it('marks all, unmarks all and inverts on the displayed rows', () => {
    ctrl.markAll();
    expect(store.marked().size).toBe(4);
    ctrl.clearMarks();
    expect(store.marked().size).toBe(0);
    store.setMarked(['/h/a.txt'], true);
    ctrl.invertMarks();
    expect([...store.marked()].sort()).toEqual(['/h/Sub', '/h/b.txt', '/h/c.txt']);
  });

  it('marks and unmarks by a name predicate', () => {
    expect(ctrl.markMatching((n) => n.endsWith('.txt'), true)).toBe(3);
    expect(ctrl.markMatching((n) => n.startsWith('a'), false)).toBe(1);
    expect([...store.marked()].sort()).toEqual(['/h/b.txt', '/h/c.txt']);
  });

  it('Ctrl/⌘+click toggles, Shift+click marks a range from the previous cursor', () => {
    ctrl.onClick(click(2, { toggleKey: true }));
    expect(store.isMarked('/h/b.txt')).toBe(true);
    focusRow(1); // plain click on a.txt moved the cursor
    focusRow(3); // shift+click on c.txt: the table moves the focus first …
    ctrl.onClick(click(3, { shiftKey: true })); // … then reports the click
    expect([...store.marked()].sort()).toEqual(['/h/a.txt', '/h/b.txt', '/h/c.txt']);
  });

  describe('double click with keys held (design 073)', () => {
    let seen: (readonly string[])[];
    let result: 'rule' | 'handled' | 'open';

    beforeEach(() => {
      seen = [];
      result = 'rule';
      ctrl = new FileListController(bridge, store, {
        doubleClick: (_entry, modifiers) => (seen.push(modifiers), result),
      });
      store.setMarked(['/h/c.txt'], true);
    });

    it('hands the keys held to the hook (⌘/Ctrl = mod, canonical order)', () => {
      ctrl.onClick(click(1, { clickCount: 2 }));
      ctrl.onClick(click(1, { clickCount: 2, shiftKey: true, altKey: true, toggleKey: true }));
      expect(seen).toEqual([[], ['mod', 'alt', 'shift']]);
    });

    it('a rule after Mod+click leaves the marks as they were', () => {
      focusRow(1);
      ctrl.onClick(click(1, { toggleKey: true }));
      expect(store.isMarked('/h/a.txt')).toBe(true); // the first click marks …
      ctrl.onClick(click(1, { clickCount: 2, toggleKey: true }));
      expect([...store.marked()]).toEqual(['/h/c.txt']); // … the rule undoes it
    });

    it('a rule after Shift+click leaves the marks as they were', () => {
      focusRow(0);
      focusRow(2);
      ctrl.onClick(click(2, { shiftKey: true }));
      expect(store.marked().size).toBe(4);
      ctrl.onClick(click(2, { clickCount: 2, shiftKey: true }));
      expect([...store.marked()]).toEqual(['/h/c.txt']);
    });

    it('without a rule the marks of the first click stay, as before', async () => {
      result = 'open';
      focusRow(1);
      ctrl.onClick(click(1, { toggleKey: true }));
      ctrl.onClick(click(1, { clickCount: 2, toggleKey: true }));
      expect([...store.marked()].sort()).toEqual(['/h/a.txt', '/h/c.txt']);
      result = 'handled';
      focusRow(2);
      ctrl.onClick(click(2, { toggleKey: true }));
      ctrl.onClick(click(2, { clickCount: 2, toggleKey: true }));
      expect([...store.marked()].sort()).toEqual(['/h/a.txt', '/h/b.txt', '/h/c.txt']);
    });
  });

  it('does nothing on an empty folder', () => {
    bridge.setRows([]);
    bridge.focus = -1;
    expect(ctrl.openCursor()).toBe(false);
    ctrl.toggleMarkAndAdvance();
    ctrl.restoreCursor();
    expect(store.marked().size).toBe(0);
  });

  it('Ctrl/⌘+Enter opens the folder under the cursor (or a result hit folder) in a new tab', () => {
    const opened: string[] = [];
    const withHooks = new FileListController(bridge, store, {
      openInNewTab: (e) => opened.push(e.path),
    });
    bridge.focus = 0;
    expect(withHooks.openCursorInNewTab()).toBe(true);
    expect(opened).toEqual(['/h/Sub']);
    bridge.focus = 1; // a regular file: not a folder
    expect(withHooks.openCursorInNewTab()).toBe(false);
    expect(opened).toHaveLength(1);
    const hit = { ...rows[1], dir: '/h' };
    bridge.setRows([hit]);
    bridge.focus = 0;
    expect(withHooks.openCursorInNewTab()).toBe(true);
    expect(opened).toEqual(['/h/Sub', '/h/a.txt']);
  });

  it('applies a tab table state around the cursor: columns + sort first, scroll last', () => {
    bridge.calls = [];
    ctrl.showRows(rows, 'h', { version: 1, sort: [], scroll: { left: 0, top: 48 } });
    expect(bridge.calls).toEqual([
      'setRows(4)',
      'applyTableState(sort)',
      'setFocusedRow(0)',
      'applyTableState(scroll)',
    ]);
  });

  // design 041 E7: the tile views move the cursor by index and click like the table
  it('moves the cursor to a displayed index; a covered table cannot rename in place', () => {
    expect(ctrl.moveCursorToIndex(2)).toBe(true);
    expect(store.cursorPath()).toBe('/h/b.txt');
    expect(bridge.focus).toBe(2);
    expect(ctrl.moveCursorToIndex(99)).toBe(false);
    expect(ctrl.moveCursorToIndex(-1)).toBe(false);
    expect(store.cursorPath()).toBe('/h/b.txt');
    // a click on a tile: the focus first, then the click – Shift marks the range from the cursor before
    ctrl.moveCursorToIndex(0);
    ctrl.moveCursorToIndex(2);
    ctrl.onClick(click(2, { shiftKey: true }));
    expect([...store.marked()].sort()).toEqual(['/h/Sub', '/h/a.txt', '/h/b.txt']);
    bridge.setCovered(true);
    expect(ctrl.startRename(rows[1], () => undefined)).toBe(false);
    bridge.setCovered(false);
    expect(ctrl.startRename(rows[1], () => undefined)).toBe(true);
  });
  describe('the row of a file a download is writing (view.downloadRows)', () => {
    const arriving = arrivingRow('j1', 'b-film.mp4');
    // Sub, a.txt, [arriving], b.txt, c.txt
    const withRow = () => [rows[0], rows[1], arriving, rows[2], rows[3]];
    /** Like the real table: setting the focus reports the change. */
    const live = () => {
      const set = bridge.setFocusedRow.bind(bridge);
      bridge.setFocusedRow = (i: number) => {
        set(i);
        ctrl.onFocusChanged(i);
      };
    };

    beforeEach(() => {
      ctrl.showRows(withRow(), 'h');
    });

    it('is skipped by the cursor in the direction it moves', () => {
      focusRow(1);
      focusRow(2); // ↓ from a.txt
      expect(bridge.focus).toBe(3);
      expect(store.cursorPath()).toBe('/h/b.txt');
      focusRow(2); // ↑ from b.txt
      expect(bridge.focus).toBe(1);
      expect(store.cursorPath()).toBe('/h/a.txt');
    });

    it('is skipped the same way when the table reports every focus change itself', () => {
      live();
      focusRow(1);
      ctrl.toggleMarkAndAdvance(); // Space on a.txt: mark, one down
      expect(store.isMarked('/h/a.txt')).toBe(true);
      expect(bridge.focus).toBe(3);
      expect(store.cursorPath()).toBe('/h/b.txt');
      ctrl.markAndMove(-1); // Shift+↑ on b.txt
      expect(store.isMarked('/h/b.txt')).toBe(true);
      expect(bridge.focus).toBe(1);
      expect(store.marked().has(arriving.path)).toBe(false);
    });

    it('at the end of the list the cursor stays on the last entry', () => {
      ctrl.showRows([rows[0], rows[1], arriving], 'h');
      focusRow(1);
      focusRow(2); // ↓ or End
      expect(bridge.focus).toBe(1);
      expect(store.cursorPath()).toBe('/h/a.txt');
      // … and at the start on the first one (Home)
      ctrl.showRows([arriving, rows[0], rows[1]], 'h');
      focusRow(2);
      focusRow(0);
      expect(bridge.focus).toBe(1);
      expect(store.cursorPath()).toBe('/h/Sub');
    });

    it('a click leaves the cursor where it is and neither marks nor opens', async () => {
      focusRow(4);
      ctrl.pressed(2);
      focusRow(2);
      expect(bridge.focus).toBe(4);
      expect(store.cursorPath()).toBe('/h/c.txt');
      const calls = api.calls.length;
      ctrl.onClick(click(2, { toggleKey: true }));
      ctrl.onClick(click(2, { shiftKey: true }));
      ctrl.onClick(click(2, { clickCount: 2 }));
      await Promise.resolve();
      expect(store.marked().size).toBe(0);
      expect(api.calls.length).toBe(calls);
      expect(store.cursorPath()).toBe('/h/c.txt');
      // a key gives the focus back to the keyboard: ↑ from b.txt skips again
      ctrl.keyed();
      focusRow(3);
      focusRow(2);
      expect(bridge.focus).toBe(1);
    });

    it('is no entry: not among the displayed entries, not at its row, never found by typing', () => {
      expect(ctrl.displayedEntries().map((e) => e.name)).toEqual([
        'Sub',
        'a.txt',
        'b.txt',
        'c.txt',
      ]);
      expect(ctrl.rowAt(2)).toBeUndefined();
      expect(ctrl.rowAt(3)?.name).toBe('b.txt');
      expect(ctrl.rowAt(9)).toBeUndefined();
      expect(ctrl.typeAhead('b', 1000)).toBe('b.txt');
      expect(bridge.focus).toBe(3);
      ctrl.resetTypeAhead();
      expect(ctrl.typeAhead('f', 5000)).toBeNull(); // "b-film.mp4" contains an f
    });

    it('is never marked: all, invert, to the edge, by pattern', () => {
      ctrl.markAll();
      expect(store.marked().size).toBe(4);
      ctrl.clearMarks();
      ctrl.invertMarks();
      expect(store.marked().has(arriving.path)).toBe(false);
      expect(store.marked().size).toBe(4);
      ctrl.clearMarks();
      focusRow(1);
      ctrl.markToEdge('end');
      expect([...store.marked()].sort()).toEqual(['/h/a.txt', '/h/b.txt', '/h/c.txt']);
      ctrl.clearMarks();
      expect(ctrl.markMatching((n) => n.startsWith('b'), true)).toBe(2);
      expect([...store.marked()]).toEqual(['/h/b.txt']);
    });

    it('a new list never starts with the cursor on it', () => {
      store.setCursor(null);
      ctrl.showRows([arriving, rows[1]], 'h');
      expect(bridge.focus).toBe(1);
      expect(store.cursorPath()).toBe('/h/a.txt');
      // nothing but the arriving file: no cursor entry, nothing to act on
      store.setCursor(null);
      ctrl.showRows([arriving], 'h');
      expect(store.cursorPath()).toBeNull();
      expect(ctrl.cursorEntry()).toBeUndefined();
      expect(ctrl.openCursor()).toBe(false);
    });

    it('skipArriving: on in the direction of travel, else back, -1 if there is nothing else', () => {
      const r = [parentRow('/'), arriving, arrivingRow('j2', 'x'), rows[1], arriving];
      expect(skipArriving(r, 1, 0)).toBe(3);
      expect(skipArriving(r, 2, 3)).toBe(0);
      expect(skipArriving(r, 4, 3)).toBe(3);
      expect(skipArriving(r, 1, -1)).toBe(3);
      expect(skipArriving([arriving], 0, -1)).toBe(-1);
    });
  });
});
