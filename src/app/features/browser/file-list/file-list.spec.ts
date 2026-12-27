import { TestBed } from '@angular/core/testing';
import { TableApi } from '@guiexpert/table';
import { vi } from 'vitest';
import { FsApi } from '../../../core/fs/fs-api';
import { ImageOverviewApi } from '../../../core/imageoverview/image-overview-api';
import { JobsApi } from '../../../core/jobs/jobs-api';
import { KeymapApi } from '../../../core/actions/keymap-api';
import { SessionApi } from '../../../core/session/session-api';
import { SettingsApi } from '../../../core/settings/settings-api';
import { SettingsStore } from '../../../core/settings/settings.store';
import { FakeImageOverviewApi, overviewItem } from '../../../../testing/fake-image-overview-api';
import { FakeJobsApi, job } from '../../../../testing/fake-jobs-api';
import { JobsStore } from '../../../core/jobs/jobs.store';
import { EMPTY_PROGRESS } from '../../../core/jobs/jobs.models';
import { DEFAULT_DOWNLOAD_OPTIONS } from '../../../core/urldownload/url-download.models';
import { isArrivingRow } from '../../../core/fs/fs.models';
import { FakeKeymapApi } from '../../../../testing/fake-keymap-api';
import { FakeSessionApi } from '../../../../testing/fake-session-api';
import { FakeSettingsApi } from '../../../../testing/fake-settings-api';
import { dir, entry, FakeFsApi, listing } from '../../../../testing/fs-fixtures';
import { FileBrowserStore } from '../file-browser.store';
import { stubLayoutApis } from '../../../../testing/layout-stubs';
import { DragStore } from '../../dnd/drag.store';
import { FileList } from './file-list';
import { TableBridge } from './table-bridge';

const wait = (ms = 0) => new Promise<void>((r) => setTimeout(r, ms));

/**
 * The list with the real GuiExpert Table in jsdom: no layout and nothing painted, but
 * the table's state (order, visibility, widths of the columns) is real – what design 041
 * relies on. Looks and scrolling are checked in the browser (`pnpm screenshots`).
 */
describe('FileList: columns and view modes (design 041)', () => {
  let restore: () => void;
  beforeAll(() => {
    restore = stubLayoutApis();
  });
  afterAll(() => restore());

  const rows = [
    dir('Sub', { path: '/fotos/Sub' }),
    entry('a.jpg', { path: '/fotos/a.jpg', size: 3, createdMs: 5 }),
    entry('b.jpg', { path: '/fotos/b.jpg', size: 1, createdMs: 9 }),
  ];
  let overview: FakeImageOverviewApi;

  async function setup() {
    const fs = new FakeFsApi();
    fs.handler = (p) =>
      Promise.resolve(
        p === '/other'
          ? listing('/other', [entry('x', { path: '/other/x' })], '/')
          : listing('/fotos', rows, '/'),
      );
    overview = new FakeImageOverviewApi();
    TestBed.configureTestingModule({
      imports: [FileList],
      providers: [
        FileBrowserStore,
        { provide: FsApi, useValue: fs },
        { provide: JobsApi, useValue: new FakeJobsApi() },
        { provide: SettingsApi, useValue: new FakeSettingsApi() },
        { provide: SessionApi, useValue: new FakeSessionApi() },
        { provide: KeymapApi, useValue: new FakeKeymapApi() },
        { provide: ImageOverviewApi, useValue: overview },
      ],
    });
    const store = TestBed.inject(FileBrowserStore);
    const settings = TestBed.inject(SettingsStore);
    const fixture = TestBed.createComponent(FileList);
    fixture.componentRef.setInput('labelledBy', 'x');
    document.body.appendChild(fixture.nativeElement);
    const settle = async () => {
      fixture.detectChanges();
      await fixture.whenStable();
      await wait();
      fixture.detectChanges();
    };
    await settle();
    await store.load('/fotos');
    await settle();
    const list = fixture.componentInstance;
    const el = fixture.nativeElement as HTMLElement;
    const columns = () => list.captureTableState()?.columns ?? [];
    const shown = () =>
      columns()
        .filter((c) => c.visible !== false)
        .map((c) => c.property);
    return { fixture, fs, store, settings, list, el, settle, columns, shown };
  }

  afterEach(() => {
    document.body.querySelectorAll('app-file-list, ng-component').forEach((n) => n.remove());
  });

  it('shows the chosen columns in their order – live, and after another folder', async () => {
    const { store, settings, settle, shown, list } = await setup();
    expect(shown()).toEqual(['name', 'ext', 'size', 'modifiedMs']);
    // the acceptance case: "Created" in, "Size" out, another order
    settings.set('view.columns', ['name', 'createdMs', 'modifiedMs', 'ext']);
    await settle();
    expect(shown()).toEqual(['name', 'createdMs', 'modifiedMs', 'ext']);
    await store.load('/other');
    await settle();
    expect(shown()).toEqual(['name', 'createdMs', 'modifiedMs', 'ext']);
    // a tab state from before (its own order and visibility) does not win; its widths do
    store.setPendingTableState({
      columns: [
        { property: 'size', visible: true, width: 222 },
        { property: 'name', visible: true },
        { property: 'ext', visible: true, width: 99 },
      ],
    });
    await store.load('/fotos');
    await settle();
    expect(shown()).toEqual(['name', 'createdMs', 'modifiedMs', 'ext']);
    const by = Object.fromEntries(
      (list.captureTableState()?.columns ?? []).map((c) => [c.property, c]),
    );
    expect(by['ext'].width).toBe(99);
    expect(by['size']).toMatchObject({ visible: false, width: 222 });
    // the measured width of a date column is not stored as the user's
    expect(by['modifiedMs'].width).toBeUndefined();
    expect(by['createdMs'].width).toBeUndefined();
  });

  it('a download into the folder: one row for the file, its pieces gone – until it is there', async () => {
    const { store, settings, list, settle } = await setup();
    const jobs = TestBed.inject(JobsStore);
    const spec = {
      kind: 'download' as const,
      urls: ['https://example.org/a'],
      targetDir: '/fotos',
      options: DEFAULT_DOWNLOAD_OPTIONS,
    };
    // `a.jpg` plays the part file of the film that is arriving
    const pending = { dir: '/fotos', name: 'film.mp4', parts: ['film.mp4', 'a.jpg'] };
    const progress = (bytesDone: number) =>
      jobs.apply({
        type: 'progress',
        id: 'd1',
        progress: { ...EMPTY_PROGRESS, bytesDone, bytesTotal: 100, pending },
      });
    const bridge = () => (list as unknown as { bridge: TableBridge }).bridge;
    const shown = () => bridge().displayedRows();
    const entries = () => list.listController?.displayedEntries().map((e) => e.name);
    store.setCursor('/fotos/b.jpg');
    list.listController?.restoreCursor();
    expect(shown().length).toBe(4); // "..", Sub, a.jpg, b.jpg

    jobs.apply({ type: 'added', job: job('d1', spec, { state: 'running' }) });
    progress(10);
    await settle();
    expect(
      shown()
        .filter(isArrivingRow)
        .map((r) => r.name),
    ).toEqual(['film.mp4']);
    expect(shown().some((r) => r.name === 'a.jpg')).toBe(false);
    expect(entries()).toEqual(['..', 'Sub', 'b.jpg']);
    // the cursor stays on its entry; the row is sorted in like a file of that name
    expect(store.cursorPath()).toBe('/fotos/b.jpg');
    expect(shown().map((r) => r.name)).toEqual(['..', 'Sub', 'b.jpg', 'film.mp4']);

    // progress alone gives the table no new rows
    const setRows = vi.spyOn(bridge(), 'setRows');
    progress(55);
    await settle();
    expect(setRows).not.toHaveBeenCalled();

    // switched off: the folder as it is
    settings.set('view.downloadRows', false);
    await settle();
    expect(shown().map((r) => r.name)).toEqual(['..', 'Sub', 'a.jpg', 'b.jpg']);
    settings.set('view.downloadRows', true);
    await settle();
    expect(shown().length).toBe(4);
    expect(shown().some(isArrivingRow)).toBe(true);

    // the file is at its place: the row goes, what is in the folder shows again
    jobs.apply({ type: 'progress', id: 'd1', progress: EMPTY_PROGRESS });
    await settle();
    expect(shown().map((r) => r.name)).toEqual(['..', 'Sub', 'a.jpg', 'b.jpg']);
    expect(store.cursorPath()).toBe('/fotos/b.jpg');
  });

  describe('the shown folder read again with the same entries (rows are replaced in place)', () => {
    /** As after IPC: every answer has new objects – else the list takes the way of a new folder. */
    async function reread(changes: Partial<Record<string, number>> = {}) {
      const s = await setup();
      const answer = (sizes: Partial<Record<string, number>>) => () =>
        Promise.resolve(
          listing(
            '/fotos',
            rows.map((r) => ({ ...r, size: sizes[r.name] ?? r.size })),
            '/',
          ),
        );
      s.fs.handler = answer({});
      await s.store.load('/fotos');
      await s.settle();
      s.fs.handler = answer(changes);
      const bridge = (s.list as unknown as { bridge: TableBridge }).bridge;
      const controller = s.list.listController!;
      /** What the row highlighted in the table stands for. */
      const highlighted = () => bridge.displayedRows()[bridge.focusedRow()]?.path;
      const setRows = vi.spyOn(bridge, 'setRows');
      return { ...s, bridge, controller, highlighted, setRows };
    }

    it('entered once more in the path field: the cursor stays, for the store as in the table', async () => {
      const { store, settle, controller, highlighted, setRows } = await reread();
      controller.moveCursorTo('/fotos/a.jpg');
      await store.load('/fotos');
      await settle();
      expect(setRows).not.toHaveBeenCalled(); // in place, the case this is about
      expect(highlighted()).toBe('/fotos/a.jpg');
      expect(store.cursorEntry()?.path).toBe('/fotos/a.jpg'); // F5, F6, F8 act on it
      // the keys go on from there
      controller.toggleMarkAndMove(1);
      expect(store.cursorPath()).toBe('/fotos/b.jpg');
    });

    it('with another entry wanted (a file path + Shift+Enter): the table goes there too', async () => {
      const { store, settle, controller, highlighted, setRows } = await reread();
      controller.moveCursorTo('/fotos/a.jpg');
      await store.load('/fotos', { cursor: '/fotos/b.jpg' });
      await settle();
      expect(setRows).not.toHaveBeenCalled();
      expect(store.cursorPath()).toBe('/fotos/b.jpg');
      expect(highlighted()).toBe('/fotos/b.jpg'); // else F8 deletes another file than highlighted
      await store.load('/fotos', { cursor: null }); // "the first row"
      await settle();
      expect(highlighted()).toBe('/');
      expect(store.cursorPath()).toBe('/');
    });

    it('sorted by size, a file grows past the cursor entry: the cursor stays on its entry', async () => {
      const { store, settle, bridge, controller, highlighted } = await reread({ 'b.jpg': 99 });
      bridge.applyTableState({ sort: [{ property: 'size', sortState: 'asc' }] }, ['sort']);
      controller.moveCursorTo('/fotos/a.jpg');
      const names = () => bridge.displayedRows().map((r) => r.name);
      expect(names()).toEqual(['..', 'Sub', 'b.jpg', 'a.jpg']);
      await store.refresh();
      await settle();
      expect(names()).toEqual(['..', 'Sub', 'a.jpg', 'b.jpg']);
      expect(store.cursorPath()).toBe('/fotos/a.jpg');
      expect(highlighted()).toBe('/fotos/a.jpg');
    });

    it('a refresh does not touch the cursor, on ".." neither: it would scroll the list to it', async () => {
      const { store, settle, bridge, controller, highlighted } = await reread({ 'a.jpg': 7 });
      const setFocusedRow = vi.spyOn(bridge, 'setFocusedRow');
      for (const path of ['/fotos/a.jpg', '/']) {
        controller.moveCursorTo(path);
        setFocusedRow.mockClear();
        await store.refresh();
        await settle();
        expect(setFocusedRow).not.toHaveBeenCalled();
        expect(store.cursorPath()).toBe(path);
        expect(highlighted()).toBe(path);
      }
    });
  });

  it('the focus goes into the table, in a tile view into the grid; cursor and marks stay', async () => {
    const { fixture, store, list, el, settle } = await setup();
    list.focus();
    const table = el.querySelector<HTMLElement>('.table');
    expect(table).not.toBeNull();
    expect(document.activeElement).toBe(table);
    store.setCursor('/fotos/b.jpg');
    store.toggleMark('/fotos/a.jpg');
    fixture.componentRef.setInput('viewMode', 'brief');
    await settle();
    await wait(120);
    const grid = el.querySelector<HTMLElement>('app-file-grid');
    expect(grid).not.toBeNull();
    expect(table?.classList.contains('covered')).toBe(true);
    expect(table?.hasAttribute('inert')).toBe(true);
    expect(grid?.contains(document.activeElement)).toBe(true);
    expect(store.cursorPath()).toBe('/fotos/b.jpg');
    expect([...store.marked()]).toEqual(['/fotos/a.jpg']);
    // F2 has no cell to edit in: the caller opens the dialog
    expect(list.listController?.startRename(rows[1], () => undefined)).toBe(false);
    // the grid moves the cursor through the list's controller
    grid?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }));
    expect(store.cursorPath()).toBe('/');
    fixture.componentRef.setInput('viewMode', 'full');
    await settle();
    await wait(120);
    expect(el.querySelector('app-file-grid')).toBeNull();
    expect(table?.classList.contains('covered')).toBe(false);
    expect(document.activeElement).toBe(table);
    expect([...store.marked()]).toEqual(['/fotos/a.jpg']);
  });

  it('thumbnails are asked for only in the thumbnail view of a local folder', async () => {
    const { fixture, store, settle } = await setup();
    expect(overview.opened).toEqual([]);
    fixture.componentRef.setInput('viewMode', 'brief');
    await settle();
    expect(overview.opened).toEqual([]);
    fixture.componentRef.setInput('viewMode', 'thumbnails');
    await settle();
    expect(overview.opened.map((o) => [o.root, o.recursive])).toEqual([['/fotos', false]]);
    overview.deliver([overviewItem(0, 'a.jpg')]);
    // a result tab has no folder Rust could list pictures for
    store.showSearch('s1', [], 'search');
    await settle();
    expect(overview.closed).toEqual(['ov1']);
    expect(overview.opened.length).toBe(1);
    fixture.destroy();
  });

  // ---- the table and our own drag (design 012 E5, 028) ----

  /** A body cell as the table renders it (jsdom paints none): the press finds its row. */
  function fakeCell(el: HTMLElement, rowIndex: number): HTMLElement {
    const cell = document.createElement('div');
    cell.setAttribute('data-area', 'body');
    cell.setAttribute('data-row-index', String(rowIndex));
    el.querySelector<HTMLElement>('.table')!.appendChild(cell);
    return cell;
  }

  const pointer = (type: string, x: number, y: number, buttons = 1) =>
    new MouseEvent(type, { bubbles: true, button: 0, buttons, clientX: x, clientY: y });

  /** The real table: is it "pressed" (between its mousedown and the end of the press)? */
  const pressed = (list: FileList) =>
    (list as unknown as { api(): TableApi | undefined }).api()?.isMouseDown();

  /** The press as the browser sends it: to us (pointer) and to the table (mouse). */
  function press(cell: HTMLElement, x: number, y: number): void {
    cell.dispatchEvent(pointer('pointerdown', x, y));
    cell.dispatchEvent(pointer('mousedown', x, y));
  }

  it('dragged out of the window, the table is not left pressed: the system keeps the mouseup', async () => {
    const { fixture, list, el, settle } = await setup();
    fixture.componentRef.setInput('side', 'left');
    await settle();
    const dnd = TestBed.inject(DragStore);
    const handOff = vi.spyOn(dnd, 'handOff').mockResolvedValue();
    const cell = fakeCell(el, 2); // '..', Sub, a.jpg
    press(cell, 10, 10);
    window.dispatchEvent(pointer('pointermove', 60, 10));
    expect(dnd.drag()?.sources.map((s) => s.path)).toEqual(['/fotos/a.jpg']);
    expect(pressed(list)).toBe(true);
    window.dispatchEvent(pointer('pointermove', window.innerWidth + 20, 10));
    expect(handOff).toHaveBeenCalledTimes(1);
    // without it the next mouse move went on as a drag in the table (a column changed places)
    expect(pressed(list)).toBe(false);
    fixture.destroy();
  });

  it('a cancelled pointer (the system took it) ends the press of the table too', async () => {
    const { fixture, list, el, settle } = await setup();
    fixture.componentRef.setInput('side', 'left');
    await settle();
    const cell = fakeCell(el, 2); // '..', Sub, a.jpg
    press(cell, 10, 10);
    window.dispatchEvent(pointer('pointermove', 60, 10));
    expect(pressed(list)).toBe(true);
    window.dispatchEvent(pointer('pointercancel', 60, 10, 0));
    expect(pressed(list)).toBe(false);
    expect(TestBed.inject(DragStore).drag()).toBeNull();
    fixture.destroy();
  });

  it('a drop inside the window leaves the press to the table: its mouseup ends it', async () => {
    const { fixture, list, el, settle } = await setup();
    fixture.componentRef.setInput('side', 'left');
    await settle();
    const cell = fakeCell(el, 2); // '..', Sub, a.jpg
    press(cell, 10, 10);
    window.dispatchEvent(pointer('pointermove', 60, 10));
    window.dispatchEvent(pointer('pointerup', 60, 10, 0));
    expect(pressed(list)).toBe(true);
    cell.dispatchEvent(pointer('mouseup', 60, 10, 0));
    expect(pressed(list)).toBe(false);
    fixture.destroy();
  });

  // ---- Total Commander-style Quick Search ----

  it('quick search jumps to prefix before substring, supports Ctrl+S filter, arrows and Esc', async () => {
    const fs = new FakeFsApi();
    const movieRows = [
      entry('Das finstere Tal (2014).mkv', { path: '/movies/Das finstere Tal.mkv' }),
      entry('Das Glueck an meiner Seite (2014).jpg', { path: '/movies/Das Glueck.jpg' }),
      entry('Der Hobbit (2014).mkv', { path: '/movies/Der Hobbit.mkv' }),
      entry('Mein Schein (2014).jpg', { path: '/movies/Mein Schein.jpg' }),
      entry('Mein Schein (2014).mkv', { path: '/movies/Mein Schein.mkv' }),
      entry('Zebra (2014).mkv', { path: '/movies/Zebra.mkv' }),
    ];
    fs.handler = () => Promise.resolve(listing('/movies', movieRows, '/'));
    TestBed.configureTestingModule({
      imports: [FileList],
      providers: [
        FileBrowserStore,
        { provide: FsApi, useValue: fs },
        { provide: JobsApi, useValue: new FakeJobsApi() },
        { provide: SettingsApi, useValue: new FakeSettingsApi() },
        { provide: SessionApi, useValue: new FakeSessionApi() },
        { provide: KeymapApi, useValue: new FakeKeymapApi() },
        { provide: ImageOverviewApi, useValue: new FakeImageOverviewApi() },
      ],
    });
    const store = TestBed.inject(FileBrowserStore);
    const fixture = TestBed.createComponent(FileList);
    fixture.componentRef.setInput('labelledBy', 'x');
    document.body.appendChild(fixture.nativeElement);
    const settle = async () => {
      fixture.detectChanges();
      await fixture.whenStable();
      await wait();
      fixture.detectChanges();
    };
    await settle();
    await store.load('/movies');
    await settle();

    const list = fixture.componentInstance;
    const el = fixture.nativeElement as HTMLElement;
    const bridge = () => (list as unknown as { bridge: TableBridge }).bridge;

    // fast typing before the input renders appends all characters without losing any
    expect(list.startQuickSearch('m')).toBe(true);
    expect(list.startQuickSearch('e')).toBe(true);
    await settle();
    const input = el.querySelector<HTMLInputElement>('.qs-input')!;
    expect(input).not.toBeNull();
    expect(input.value).toBe('me');
    expect(document.activeElement).toBe(input);

    // typing the rest in the input: prefix match "Mein Schein (2014).jpg" wins over substring "Das Glueck an meiner Seite"
    input.value = 'mein';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    await settle();
    expect(store.cursorPath()).toBe('/movies/Mein Schein.jpg');
    expect(el.querySelector('.qs-count')?.textContent?.trim()).toBe('1 / 3');

    // ArrowDown cycles through matches (prefix first, then substring)
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    await settle();
    expect(store.cursorPath()).toBe('/movies/Mein Schein.mkv');
    expect(el.querySelector('.qs-count')?.textContent?.trim()).toBe('2 / 3');

    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp', bubbles: true }));
    await settle();
    expect(store.cursorPath()).toBe('/movies/Mein Schein.jpg');

    // Ctrl+S toggles Quick Search filter mode: only matching items + ".." remain
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 's', ctrlKey: true, bubbles: true }));
    await settle();
    expect(store.quickSearchFilter()).toBe('mein');
    expect(
      bridge()
        .displayedRows()
        .map((r) => r.name),
    ).toEqual([
      '..',
      'Das Glueck an meiner Seite (2014).jpg',
      'Mein Schein (2014).jpg',
      'Mein Schein (2014).mkv',
    ]);
    expect(store.cursorPath()).toBe('/movies/Mein Schein.jpg');

    // Escape closes Quick Search, turns off filter, restores all rows and keeps cursor on the matched file
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await settle();
    expect(el.querySelector('.quick-search')).toBeNull();
    expect(store.quickSearchFilter()).toBe('');
    expect(bridge().displayedRows().length).toBe(7); // ".." + 6 movies
    expect(store.cursorPath()).toBe('/movies/Mein Schein.jpg');
    expect(document.activeElement).toBe(el.querySelector('.table'));
    fixture.destroy();
  });
});
