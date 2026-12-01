import { DEFAULT_DOWNLOAD_OPTIONS } from '../../core/urldownload/url-download.models';
import { EMPTY_PROGRESS } from '../../core/jobs/jobs.models';
import { DISPLAY } from '../../core/settings/display';
import { JobsApi } from '../../core/jobs/jobs-api';
import { JobsStore } from '../../core/jobs/jobs.store';
import { FakeJobsApi, job } from '../../../testing/fake-jobs-api';
import { TestBed } from '@angular/core/testing';
import { FsApi } from '../../core/fs/fs-api';
import { DirectoryListing } from '../../core/fs/fs.models';
import { deferred, dir, entry, FakeFsApi, listing } from '../../../testing/fs-fixtures';
import { FileBrowserStore, TRANSFER_SIZE_INTERVAL_MS } from './file-browser.store';
import { afterEach, vi } from 'vitest';

describe('FileBrowserStore', () => {
  let api: FakeFsApi;
  let store: FileBrowserStore;

  beforeEach(() => {
    api = new FakeFsApi();
    TestBed.configureTestingModule({
      providers: [
        FileBrowserStore,
        { provide: FsApi, useValue: api },
        { provide: JobsApi, useValue: new FakeJobsApi() },
      ],
    });
    store = TestBed.inject(FileBrowserStore);
  });

  it('loads the home directory; cursor null = first displayed row', async () => {
    api.handler = () => Promise.resolve(listing('/home/ä ö', [dir('Docs'), entry('a.txt')]));
    await store.load();
    expect(api.calls).toEqual([undefined]);
    expect(store.path()).toBe('/home/ä ö');
    expect(store.entries().length).toBe(2);
    expect(store.cursorPath()).toBeNull();
    expect(store.loading()).toBe(false);
    expect(store.error()).toBeNull();
  });

  it('keeps the previous listing and exposes a typed error on failure', async () => {
    api.handler = () => Promise.resolve(listing('/home', [dir('Locked')]));
    await store.load();
    api.handler = () =>
      Promise.reject({ code: 'permission_denied', message: 'denied', path: '/home/Locked' });
    await store.open(store.entries()[0]);
    expect(store.path()).toBe('/home');
    expect(store.error()).toEqual({
      code: 'permission_denied',
      message: 'denied',
      path: '/home/Locked',
    });
    expect(store.loading()).toBe(false);
  });

  it('opens directories and symlinks to directories, files only get the cursor', async () => {
    const link = entry('link', { kind: 'symlink', targetKind: 'directory', path: '/home/link' });
    api.handler = (p) =>
      Promise.resolve(listing(p ?? '/home', [dir('Sub', { path: '/home/Sub' }), link, entry('f')]));
    await store.load();
    await store.open(store.entries()[0]);
    expect(api.calls.at(-1)).toBe('/home/Sub');
    await store.open(link);
    expect(api.calls.at(-1)).toBe('/home/link');
    const before = api.calls.length;
    await store.open(entry('f'));
    expect(api.calls.length).toBe(before);
    expect(store.cursorPath()).toBe('/root/f');
  });

  it('does not open lossy-named folders', async () => {
    api.handler = () => Promise.resolve(listing('/x', []));
    await store.open(dir('bad', { lossyName: true }));
    expect(api.calls).toEqual([]);
  });

  it('goes up and puts the cursor on the folder it came from', async () => {
    api.handler = (p) =>
      Promise.resolve(
        p === '/home'
          ? listing('/home', [dir('A', { path: '/home/A' }), dir('B', { path: '/home/B' })], '/')
          : listing('/home/B', [], '/home'),
      );
    await store.load('/home/B');
    expect(store.canGoUp()).toBe(true);
    await store.up();
    expect(store.path()).toBe('/home');
    expect(store.cursorEntry()?.name).toBe('B');
  });

  it('cannot go up at the root', async () => {
    api.handler = () => Promise.resolve(listing('/', [], null));
    await store.load();
    expect(store.canGoUp()).toBe(false);
    await store.up();
    expect(api.calls.length).toBe(1);
  });

  it('ignores responses of superseded requests', async () => {
    const slow = deferred<DirectoryListing>();
    const fast = deferred<DirectoryListing>();
    api.handler = (p) => (p === '/slow' ? slow.promise : fast.promise);
    const first = store.load('/slow');
    const second = store.load('/fast');
    fast.resolve(listing('/fast', []));
    await second;
    slow.resolve(listing('/slow', []));
    await first;
    expect(store.path()).toBe('/fast');
    expect(store.loading()).toBe(false);
  });

  describe('marks', () => {
    const rows = [
      entry('a', { path: '/x/a' }),
      entry('b', { path: '/x/b' }),
      entry('c', { path: '/x/c' }),
    ];
    const displayed = ['/x/c', '/x/a', '/x/b']; // e.g. sorted descending by size

    beforeEach(async () => {
      api.handler = (p) => Promise.resolve(listing(p ?? '/x', rows));
      await store.load('/x');
    });

    it('toggles, sets and clears marks', () => {
      store.toggleMark('/x/a');
      expect(store.isMarked('/x/a')).toBe(true);
      store.toggleMark('/x/a');
      expect(store.isMarked('/x/a')).toBe(false);
      store.setMarked(['/x/a', '/x/b'], true);
      expect(store.markedEntries().map((e) => e.name)).toEqual(['a', 'b']);
      store.clearMarks();
      expect(store.marked().size).toBe(0);
    });

    it('marks a range in the displayed order, in both directions', () => {
      store.markRange('/x/b', '/x/c', displayed);
      expect([...store.marked()].sort()).toEqual(['/x/a', '/x/b', '/x/c']);
      store.clearMarks();
      store.markRange('/x/c', '/x/a', displayed);
      expect([...store.marked()].sort()).toEqual(['/x/a', '/x/c']);
      store.markRange('/x/c', '/nope', displayed);
      expect(store.marked().size).toBe(2);
    });

    it('marks all and inverts', () => {
      store.markAll(displayed);
      expect(store.marked().size).toBe(3);
      store.toggleMark('/x/a');
      store.invertMarks(displayed);
      expect([...store.marked()]).toEqual(['/x/a']);
    });

    it('keeps existing marks on refresh, clears them on folder change', async () => {
      store.setMarked(['/x/a', '/x/b'], true);
      api.handler = () => Promise.resolve(listing('/x', [rows[0], rows[2]]));
      await store.refresh();
      expect([...store.marked()]).toEqual(['/x/a']);
      api.handler = () => Promise.resolve(listing('/y', [entry('a', { path: '/y/a' })]));
      await store.load('/y');
      expect(store.marked().size).toBe(0);
    });

    it('keeps the cursor on refresh if the entry still exists', async () => {
      store.setCursor('/x/b');
      await store.refresh();
      expect(store.cursorPath()).toBe('/x/b');
      api.handler = () => Promise.resolve(listing('/x', [rows[0]]));
      await store.refresh();
      expect(store.cursorPath()).toBeNull();
    });
  });

  it('hands a pending table state out exactly once', () => {
    const store = TestBed.inject(FileBrowserStore);
    store.setPendingTableState({ version: 1, sort: [] });
    expect(store.takePendingTableState()).toEqual({ version: 1, sort: [] });
    expect(store.takePendingTableState()).toBeNull();
  });

  it('ignores up/open/refresh while a tab folder is being opened', async () => {
    const store = TestBed.inject(FileBrowserStore);
    store.navigationLocked.set(true);
    const before = api.calls.length;
    await store.refresh();
    await store.open(dir('X', { path: '/x' }));
    await store.up();
    expect(api.calls.length).toBe(before);
  });

  describe('a file a download is writing into the shown folder (view.downloadRows)', () => {
    const dl = {
      kind: 'download' as const,
      urls: ['https://example.org/a'],
      targetDir: '/dl',
      options: DEFAULT_DOWNLOAD_OPTIONS,
    };
    const pending = {
      dir: '/dl',
      name: 'Film.mp4',
      parts: ['Film.mp4', 'Film.temp.mp4', 'Film.f1.mp4'],
    };
    const running = (bytesDone: number, bytesTotal: number, p = pending) => {
      const jobs = TestBed.inject(JobsStore);
      if (!jobs.find('d1')) {
        jobs.apply({ type: 'added', job: job('d1', dl, { state: 'running' }) });
      }
      jobs.apply({
        type: 'progress',
        id: 'd1',
        progress: { ...EMPTY_PROGRESS, bytesDone, bytesTotal, phase: 'downloading', pending: p },
      });
    };
    const names = () => store.visibleEntries().map((e) => e.name);

    beforeEach(async () => {
      api.handler = (p) =>
        Promise.resolve(
          listing(p ?? '/dl', [
            entry('Film.f1.mp4.part', { path: '/dl/Film.f1.mp4.part' }),
            entry('Film.f1.mp4.ytdl', { path: '/dl/Film.f1.mp4.ytdl' }),
            entry('Film.srt', { path: '/dl/Film.srt' }),
            entry('other.txt', { path: '/dl/other.txt' }),
          ]),
        );
      await store.load('/dl');
    });
    afterEach(() => DISPLAY.downloadRows.set(true));

    it('is one row; its pieces are filtered out of the list and its counts', () => {
      expect(store.arrivingRows()).toEqual([]);
      running(250, 1000);
      expect(store.arrivingRows().map((r) => r.name)).toEqual(['Film.mp4']);
      expect(names()).toEqual(['Film.srt', 'other.txt']);
      const row = store.arrivingRows()[0];
      // the row itself passes the filter (its name is one of the pieces)
      expect(store.rowFilter()(row)).toBe(true);
      expect(store.arrivingOf(row.path)).toEqual({
        percent: 25,
        bytesDone: 250,
        bytesTotal: 1000,
        processing: false,
      });
      expect(store.arrivingOf('/dl/other.txt')).toBeUndefined();
      // it is no entry: never the cursor entry, never marked
      store.setCursor(row.path);
      expect(store.cursorEntry()).toBeNull();
      store.toggleMark(row.path);
      store.markAll([row.path, '/dl/other.txt']);
      expect([...store.marked()]).toEqual(['/dl/other.txt']);
    });

    it('keeps its row and the filter while only the progress changes', () => {
      running(250, 1000);
      const rows = store.arrivingRows();
      const filter = store.rowFilter();
      const shown = store.arrivingShown();
      running(259, 1000);
      expect(store.arrivingRows()).toBe(rows);
      expect(store.rowFilter()).toBe(filter);
      expect(store.arrivingShown()).toBe(shown);
      running(260, 1000);
      expect(store.arrivingShown()).not.toBe(shown);
      expect(store.arrivingRows()).toBe(rows);
      // another stream of the same file: one more piece, the same row
      running(0, 50, { ...pending, parts: [...pending.parts, 'Film.srt'] });
      expect(store.arrivingRows()).toBe(rows);
      expect(names()).toEqual(['other.txt']);
    });

    it('goes when the file is there, the job ends or the folder is another one', async () => {
      running(250, 1000);
      const jobs = TestBed.inject(JobsStore);
      jobs.apply({ type: 'progress', id: 'd1', progress: EMPTY_PROGRESS });
      expect(store.arrivingRows()).toEqual([]);
      expect(names().length).toBe(4);
      running(250, 1000);
      expect(store.arrivingRows().length).toBe(1);
      await store.load('/elsewhere');
      expect(store.arrivingRows()).toEqual([]);
      expect(names().length).toBe(4);
    });

    it('is not shown when the setting is off: the list shows the part files', () => {
      running(250, 1000);
      DISPLAY.downloadRows.set(false);
      expect(store.arrivingRows()).toEqual([]);
      expect(names().length).toBe(4);
    });
  });

  describe('size of a folder a copy is writing into', () => {
    let jobsApi: FakeJobsApi;
    let now: number;

    const progress = (bytesDone: number, destBytes: Record<string, number>) => ({
      bytesDone,
      bytesTotal: 4_300_000_000,
      itemsDone: 50,
      itemsTotal: 100,
      current: '/src/dalai/file.bin',
      rateBps: 50_000_000,
      destBytes,
    });

    const startCopy = (destBytes: Record<string, number>) =>
      jobsApi.emit({
        type: 'added',
        job: job(
          'copy1',
          { kind: 'copy', sources: ['/src/dalai'], targetDir: '/target' },
          { state: 'running', progress: progress(3_300_000_000, destBytes) },
        ),
      });

    beforeEach(async () => {
      jobsApi = TestBed.inject(JobsApi) as FakeJobsApi;
      await TestBed.inject(JobsStore).init();
      now = 1_000_000;
      vi.spyOn(Date, 'now').mockImplementation(() => now);
      api.handler = () =>
        Promise.resolve(listing('/target', [dir('dalai', { path: '/target/dalai' })]));
      await store.load('/target');
    });

    afterEach(() => vi.restoreAllMocks());

    it('follows the running copy instead of starting a size job', async () => {
      startCopy({ '/target/dalai': 3_300_000_000 });
      await store.calcDirSize(store.entries()[0]);
      expect(jobsApi.started.filter((s) => s.spec.kind === 'dirSize')).toHaveLength(0);
      expect(store.entries()[0].size).toBe(3_300_000_000);

      // within the interval the listing is left alone (each write re-sorts the table)
      jobsApi.emit({
        type: 'progress',
        id: 'copy1',
        progress: progress(3_500_000_000, { '/target/dalai': 3_500_000_000 }),
      });
      TestBed.flushEffects();
      expect(store.entries()[0].size).toBe(3_300_000_000);

      now += TRANSFER_SIZE_INTERVAL_MS;
      jobsApi.emit({
        type: 'progress',
        id: 'copy1',
        progress: progress(3_800_000_000, { '/target/dalai': 3_800_000_000 }),
      });
      TestBed.flushEffects();
      expect(store.entries()[0].size).toBe(3_800_000_000);

      // the final size comes at once
      jobsApi.emit({
        type: 'finished',
        id: 'copy1',
        state: 'done',
        summary: {
          itemsDone: 100,
          itemsSkipped: 0,
          itemsFailed: 0,
          bytesDone: 4_300_000_000,
          errors: [],
          error: null,
          dirSize: null,
          destBytes: { '/target/dalai': 4_300_000_000 },
        },
      });
      TestBed.flushEffects();
      expect(store.entries()[0].size).toBe(4_300_000_000);
    });

    it('calculates a folder the copy merges into (no live size reported) as usual', async () => {
      startCopy({});
      void store.calcDirSize(store.entries()[0]);
      await Promise.resolve();
      expect(jobsApi.started.filter((s) => s.spec.kind === 'dirSize')).toHaveLength(1);
    });
  });
});
