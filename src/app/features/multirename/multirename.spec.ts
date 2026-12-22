import { TestBed } from '@angular/core/testing';
import { ActionService } from '../../core/actions/action.service';
import { KeymapApi } from '../../core/actions/keymap-api';
import { FsApi } from '../../core/fs/fs-api';
import { DirEntry } from '../../core/fs/fs.models';
import { JobsApi } from '../../core/jobs/jobs-api';
import { JobState, Summary } from '../../core/jobs/jobs.models';
import { JobsStore } from '../../core/jobs/jobs.store';
import { RenameApi } from '../../core/rename/rename-api';
import { SessionApi } from '../../core/session/session-api';
import { DialogService } from '../../shared/dialog/dialog.service';
import { FakeJobsApi, job } from '../../../testing/fake-jobs-api';
import { FakeKeymapApi } from '../../../testing/fake-keymap-api';
import { FakeRenameApi } from '../../../testing/fake-rename-api';
import { FakeSessionApi } from '../../../testing/fake-session-api';
import { dir, entry, FakeFsApi } from '../../../testing/fs-fixtures';
import { FileBrowserStore } from '../browser/file-browser.store';
import { FileListController } from '../browser/file-list/file-list-controller';
import { WorkspaceStore } from '../workspace/workspace.store';
import { registerMultiRenameActions } from './multirename-actions';
import {
  counterOrder,
  insertAt,
  loadKeys,
  matchesFilter,
  metaFor,
  notReadable,
  parentNames,
  previewRows,
  selectionInDisplayOrder,
} from './multirename-logic';
import {
  ENGINE_DEBOUNCE_MS,
  META_DEBOUNCE_MS,
  MultiRenameStore,
  PLAN_DEBOUNCE_MS,
} from './multirename.store';
import { MetadataApi } from '../../core/metadata/metadata-api';
import { MetaDate, MetaRow, MetaValue } from '../../core/metadata/metadata.models';
import {
  EXIFTOOL_MISSING,
  FakeMetadataApi,
  metaRow,
  metaTool,
} from '../../../testing/fake-metadata-api';
import { DEFAULT_RULES } from './rename-engine';

const SUMMARY: Summary = {
  itemsDone: 2,
  itemsSkipped: 0,
  itemsFailed: 0,
  bytesDone: 0,
  errors: [],
  error: null,
  dirSize: null,
};

const flush = () => new Promise((r) => setTimeout(r));

describe('multi-rename logic', () => {
  const a = entry('a');
  const b = entry('b');
  const c = entry('c');

  it('takes the marked entries in display order, else the cursor entry', () => {
    expect(selectionInDisplayOrder([a, b, c], a, [c, a, b])).toEqual([c, a, b]);
    // hidden by a filter: at the end
    expect(selectionInDisplayOrder([a, b, c], a, [b])).toEqual([b, a, c]);
    expect(selectionInDisplayOrder([], b, [a, b])).toEqual([b]);
    expect(selectionInDisplayOrder([], null, null)).toEqual([]);
  });

  it('parent names from the breadcrumbs; the root has none', () => {
    const seg = (name: string) => ({ name, path: name });
    expect(parentNames([seg('/'), seg('home'), seg('marc'), seg('docs')])).toEqual([
      'docs',
      'marc',
      'home',
    ]);
    expect(parentNames([seg('/'), seg('tmp')])).toEqual(['tmp', '', '']);
    expect(parentNames([seg('C:\\')])).toEqual(['', '', '']);
  });

  it('preview rows use the plan only for the names it belongs to', () => {
    const sources = [{ path: '/d/a', name: 'a' }];
    const items = [{ path: '/d/a', newName: 'b' }];
    const plan = {
      rows: [{ status: 'ok' as const, error: null }],
      ok: 1,
      unchanged: 0,
      errors: 0,
    };
    expect(previewRows(sources, items, null, null)[0].status).toBe('pending');
    expect(previewRows(sources, items, null, { items, plan })[0].status).toBe('ok');
    expect(previewRows(sources, [...items], null, { items, plan })[0].status).toBe('pending');
    expect(previewRows(sources, null, 'bad', null)[0]).toMatchObject({
      status: 'error',
      info: 'bad',
      newName: 'a',
    });
  });

  it('metadata helpers: keys to load, meta per source, counter order', () => {
    expect(loadKeys([], 'taken')).toEqual([]);
    expect(loadKeys(['Model'], 'list')).toEqual(['Model']);
    expect(loadKeys(['Model'], 'taken')).toEqual(['Model', '@taken']);
    expect(loadKeys(['@taken'], 'taken')).toEqual(['@taken']);
    const file = { path: '/d/a', isDir: false };
    expect(metaFor(file, ['A'], new Map())).toBeUndefined();
    expect(metaFor({ ...file, isDir: true }, ['A'], new Map())?.size).toBe(0);
    const rows = new Map([
      ['/d/a', { path: '/d/a', state: 'ok' as const, values: [], matches: [] }],
    ]);
    expect(metaFor(file, ['A'], rows)).toEqual(new Map([['A', null]]));
    expect(notReadable(file, new Map())).toBe(false);
    expect(notReadable(file, rows)).toBe(false);
    for (const state of ['unreadable', 'skipped'] as const) {
      const bad = new Map([[file.path, metaRow(file.path, { state })]]);
      expect(notReadable(file, bad)).toBe(true);
      expect(notReadable({ ...file, isDir: true }, bad)).toBe(false);
    }
    const day = (d: number, h = 0) => ({ y: 2026, mo: 1, d, h, mi: 0, s: 0, hasTime: h > 0 });
    expect(counterOrder([null, day(2), day(1, 5), null, day(1), day(2)])).toEqual([
      4, 2, 1, 5, 0, 3,
    ]);
  });

  it('filters and token insertion', () => {
    const row = { nr: 1, path: '', oldName: '', newName: '', info: '' };
    expect(matchesFilter({ ...row, status: 'unchanged' }, 'changed')).toBe(false);
    expect(matchesFilter({ ...row, status: 'error' }, 'changed')).toBe(true);
    expect(matchesFilter({ ...row, status: 'ok' }, 'errors')).toBe(false);
    expect(insertAt('[N].[E]', 3, 3, '_[C]')).toEqual({ value: '[N]_[C].[E]', caret: 7 });
    expect(insertAt('abc', 1, 2, 'X')).toEqual({ value: 'aXc', caret: 2 });
  });
});

describe('multi-rename store (design 007)', () => {
  let fsApi: FakeFsApi;
  let jobsApi: FakeJobsApi;
  let renameApi: FakeRenameApi;
  let metaApi: FakeMetadataApi;
  let actions: ActionService;
  let mr: MultiRenameStore;
  let dialogs: DialogService;
  let jobs: JobsStore;
  let left: FileBrowserStore;
  let names: string[];
  let displayed: DirEntry[] | null;

  const entries = () =>
    names.map((n) =>
      n.endsWith('/')
        ? dir(n.slice(0, -1), { path: `/src/${n.slice(0, -1)}` })
        : entry(n, { path: `/src/${n}` }),
    );

  beforeEach(async () => {
    names = ['a.txt', 'b.txt', 'Ordner/'];
    displayed = null;
    fsApi = new FakeFsApi();
    fsApi.handler = () =>
      Promise.resolve({
        path: '/src',
        parent: '/',
        segments: [
          { name: '/', path: '/' },
          { name: 'home', path: '/home' },
          { name: 'src', path: '/src' },
        ],
        entries: entries(),
        unreadableEntries: 0,
      });
    jobsApi = new FakeJobsApi();
    renameApi = new FakeRenameApi();
    metaApi = new FakeMetadataApi();
    TestBed.configureTestingModule({
      providers: [
        { provide: FsApi, useValue: fsApi },
        { provide: JobsApi, useValue: jobsApi },
        { provide: RenameApi, useValue: renameApi },
        { provide: MetadataApi, useValue: metaApi },
        { provide: SessionApi, useValue: new FakeSessionApi() },
        { provide: KeymapApi, useValue: new FakeKeymapApi() },
      ],
    });
    actions = TestBed.inject(ActionService);
    mr = TestBed.inject(MultiRenameStore);
    dialogs = TestBed.inject(DialogService);
    jobs = TestBed.inject(JobsStore);
    await jobs.init();
    const ws = TestBed.inject(WorkspaceStore);
    left = TestBed.runInInjectionContext(() => new FileBrowserStore());
    const right = TestBed.runInInjectionContext(() => new FileBrowserStore());
    await left.load('/src');
    const controller = {
      displayedEntries: () => displayed ?? left.visibleEntries(),
    } as unknown as FileListController;
    ws.registerPanel('left', { store: left, controller: () => controller });
    ws.registerPanel('right', { store: right, controller: () => undefined });
    registerMultiRenameActions(actions, mr, jobs);
  });

  afterEach(() => mr.close());

  function finish(index: number, state: JobState = 'done', summary: Partial<Summary> = {}) {
    jobsApi.emit({
      type: 'finished',
      id: jobsApi.started[index].id,
      state,
      summary: { ...SUMMARY, ...summary },
    });
  }

  async function openWith(paths: string[], rules = {}): Promise<void> {
    left.setMarked(paths, true);
    await mr.open();
    mr.update(rules);
    await mr.checkNow();
  }

  it('needs a folder and an entry', () => {
    expect(actions.state('OPEN_MULTIRENAME_DLG')).toBe('disabled');
    left.setCursor('/src/a.txt');
    expect(actions.state('OPEN_MULTIRENAME_DLG')).toBe('ready');
    expect(actions.state('UNDO_RENAME')).toBe('disabled');
  });

  it('opens with the selection in display order and the parent from the breadcrumbs', async () => {
    displayed = [...entries()].reverse();
    left.setMarked(['/src/a.txt', '/src/b.txt'], true);
    await actions.run('OPEN_MULTIRENAME_DLG');
    expect(dialogs.open()).toBe('multi-rename');
    const req = mr.request()!;
    expect(req.sources.map((s) => s.name)).toEqual(['b.txt', 'a.txt']);
    expect(req.sources[0].parents).toEqual(['src', 'home', '']);
    mr.update({ pattern: '[P]-[C].[E]' });
    expect(mr.items()!.map((i) => i.newName)).toEqual(['src-0001.txt', 'src-0002.txt']);
  });

  it('result tab: every hit brings its own parent names from Rust (no path splitting)', async () => {
    const hit = (name: string, dirPath: string, parentNames: [string, string, string]) => ({
      ...entry(name, { path: `${dirPath}/${name}` }),
      dir: dirPath,
      parentNames,
    });
    const ws = TestBed.inject(WorkspaceStore);
    ws.updateTab(ws.activeTab('left').id, { path: '/home', title: 'home' }); // search root
    left.showSearch('s1', [
      hit('x.jpg', '/home/marc/Urlaub 2026', ['Urlaub 2026', 'marc', 'home']),
      hit('y.jpg', 'C:\\Fotos', ['Fotos', '', '']),
    ]);
    left.setMarked(['/home/marc/Urlaub 2026/x.jpg', 'C:\\Fotos/y.jpg'], true);
    await mr.open();
    const req = mr.request()!;
    expect(req.searchKey).toBe('s1');
    expect(req.sources.map((s) => s.parents)).toEqual([
      ['Urlaub 2026', 'marc', 'home'],
      ['Fotos', '', ''],
    ]);
    mr.update({ pattern: '[P]-[Q]-[N].[E]' });
    expect(mr.items()!.map((i) => i.newName)).toEqual(['Urlaub 2026-marc-x.jpg', 'Fotos--y.jpg']);
  });

  it('folders are not split and keep their name with the default pattern', async () => {
    await openWith(['/src/Ordner', '/src/a.txt']);
    expect(mr.rows().map((r) => r.status)).toEqual(['unchanged', 'unchanged']);
    expect(mr.canRun()).toBe(false); // nothing to do
  });

  it('enables Rename only after Rust checked exactly these names', async () => {
    left.setMarked(['/src/a.txt', '/src/b.txt'], true);
    await mr.open();
    mr.update({ pattern: '[N]-x.[E]' });
    expect(mr.rows()[0].status).toBe('pending');
    expect(mr.canRun()).toBe(false);
    await mr.checkNow();
    expect(mr.rows().map((r) => r.newName)).toEqual(['a-x.txt', 'b-x.txt']);
    expect(mr.canRun()).toBe(true);
    // duplicates: all rows fail → blocked
    mr.update({ pattern: 'same' });
    await mr.checkNow();
    expect(mr.summary().errors).toBe(2);
    expect(mr.canRun()).toBe(false);
  });

  it('allows renaming the valid entries when other rows have errors and skips the errored rows', async () => {
    names = ['a.txt', 'b.txt', 'c.txt'];
    await left.load('/src');
    renameApi.existing = new Set(['b-x.txt']);
    await openWith(['/src/a.txt', '/src/b.txt', '/src/c.txt'], { pattern: '[N]-x.[E]' });
    expect(mr.summary()).toEqual({ ok: 2, unchanged: 0, errors: 1, pending: 0 });
    expect(mr.canRun()).toBe(true);
    await mr.run();
    expect(dialogs.open()).toBeNull();
    expect(jobsApi.started[0].spec).toEqual({
      kind: 'rename',
      items: [
        { path: '/src/a.txt', newName: 'a-x.txt' },
        { path: '/src/c.txt', newName: 'c-x.txt' },
      ],
    });
    names = ['a-x.txt', 'b.txt', 'c-x.txt'];
    finish(0);
    await flush();
    await flush();
    // only the renamed entries are unmarked; the skipped errored entry stays marked
    expect([...left.marked()]).toEqual(['/src/b.txt']);
  });

  it('drops answers of older checks', async () => {
    left.setMarked(['/src/a.txt'], true);
    await mr.open();
    await flush(); // the first check after opening
    renameApi.hold = true;
    mr.update({ pattern: 'one' });
    const first = mr.checkNow();
    mr.update({ pattern: 'two' });
    const second = mr.checkNow();
    renameApi.release('lifo'); // the newer answer arrives first
    await Promise.all([first, second]);
    expect(mr.rows()[0]).toMatchObject({ newName: 'two', status: 'ok' });
    expect(mr.checked()).toBe(true);
  });

  it('a broken expression shows an error and checks nothing', async () => {
    await openWith(['/src/a.txt']);
    const before = renameApi.plans.length;
    mr.update({
      replaceEnabled: true,
      replacements: DEFAULT_RULES.replacements.map((r, i) =>
        i === 0 ? { ...r, enabled: true, find: '/(/', regex: true } : r,
      ),
    });
    expect(mr.ruleErrors()[0].field).toBe('find0');
    expect(mr.rows()[0].status).toBe('error');
    await mr.checkNow();
    expect(renameApi.plans.length).toBe(before);
    expect(mr.canRun()).toBe(false);
  });

  it('runs a job with all pairs, unmarks, follows the cursor and remembers the rules', async () => {
    left.setCursor('/src/a.txt');
    await openWith(['/src/a.txt', '/src/b.txt'], { pattern: '[N]_new.[E]' });
    expect(mr.canRun()).toBe(true);
    await mr.run();
    expect(dialogs.open()).toBeNull();
    const spec = jobsApi.started[0].spec;
    expect(spec).toEqual({
      kind: 'rename',
      items: [
        { path: '/src/a.txt', newName: 'a_new.txt' },
        { path: '/src/b.txt', newName: 'b_new.txt' },
      ],
    });
    expect(renameApi.saved.at(-1)!.last).toMatchObject({ pattern: '[N]_new.[E]' });
    names = ['a_new.txt', 'b_new.txt', 'Ordner/'];
    finish(0);
    await flush();
    await flush();
    expect(left.marked().size).toBe(0);
    expect(left.cursorPath()).toBe('/src/a_new.txt');
    expect(jobs.messages().some((m) => m.startsWith('2 entries renamed'))).toBe(true);
    // the next dialog starts with the last rules
    left.setCursor('/src/a_new.txt');
    await mr.open();
    expect(mr.rules().pattern).toBe('[N]_new.[E]');
  });

  it('a refused job keeps the dialog open with the error', async () => {
    await openWith(['/src/a.txt'], { pattern: 'z' });
    jobsApi.refuse = { code: 'invalid_path', message: 'Nothing selected', path: null };
    await mr.run();
    expect(dialogs.open()).toBe('multi-rename');
    expect(mr.runError()?.message).toBe('Nothing selected');
  });

  it('presets: save, apply, delete', async () => {
    await openWith(['/src/a.txt'], { pattern: '[C]' });
    await mr.savePreset(' Zähler ');
    expect(mr.presets().presets.map((p) => p.name)).toEqual(['Zähler']);
    mr.reset();
    expect(mr.rules().pattern).toBe('[N].[E]');
    mr.applyPreset('Zähler');
    expect(mr.rules().pattern).toBe('[C]');
    await mr.deletePreset('Zähler');
    expect(renameApi.saved.at(-1)!.presets).toEqual([]);
  });

  it('undo: the action takes the last undoable job', async () => {
    jobsApi.emit({
      type: 'added',
      job: {
        ...job('j7', {
          kind: 'rename',
          items: [{ path: '/src/a', newName: 'b' }],
        }),
        state: 'done',
      },
    });
    expect(actions.state('UNDO_RENAME')).toBe('disabled');
    jobsApi.emit({ type: 'undoAvailable', id: 'j7', available: true });
    expect(actions.state('UNDO_RENAME')).toBe('ready');
    await actions.run('UNDO_RENAME');
    expect(renameApi.undos).toEqual(['j7']);
    renameApi.undoResult = {
      code: 'undo_unavailable',
      message: 'There is no rename to undo',
      path: null,
    };
    await mr.undo(null);
    expect(jobs.messages().at(-1)).toBe(
      'Undo failed: There is nothing to undo. (There is no rename to undo)',
    );
  });

  it('10 000 entries: names follow 80 ms after typing stops; preview is computed fast', async () => {
    const parents: [string, string, string] = ['src', '', ''];
    mr.request.set({
      side: 'left',
      folder: '/src',
      sources: Array.from({ length: 10_000 }, (_, i) => ({
        path: `/src/file ${i}.txt`,
        name: `file ${i}.txt`,
        isDir: false,
        modifiedMs: null,
        parents,
      })),
    });
    mr.update({ pattern: '[C]-[N].[E]' });
    expect(mr.items()![0].newName).toBe('file 0.txt'); // not yet
    expect(mr.canRun()).toBe(false);
    await new Promise((r) => setTimeout(r, ENGINE_DEBOUNCE_MS + 20));
    const start = performance.now();
    const rows = mr.rows();
    const ms = performance.now() - start;
    expect(rows[9999].newName).toBe('10000-file 9999.txt');
    await mr.checkNow();
    expect(mr.canRun()).toBe(true);
    // engine + rows for 10 000 entries (the table is measured in the window)
    console.debug('[fnf:perf] store 10 000 names + rows', Math.round(ms), 'ms');
    expect(ms).toBeLessThan(1000);
  });

  describe('metadata placeholders (design 083)', () => {
    const value = (safe: string, date: MetaDate | null = null): MetaValue => ({
      text: safe,
      safe,
      raw: null,
      date,
    });
    const taken = (d: number): MetaValue =>
      value('x', { y: 2026, mo: 8, d, h: 10, mi: 0, s: 0, hasTime: true });
    const row = (name: string, ...values: (MetaValue | null)[]): MetaRow =>
      metaRow(`/src/${name}`, { values });
    const metaJobs = () => jobsApi.started.filter((j) => j.spec.kind === 'metadata');
    const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

    /** Lets the effects run and the quiet time pass. */
    async function quiet(): Promise<void> {
      await sleep(0);
      TestBed.tick();
      await sleep(META_DEBOUNCE_MS + 30);
      TestBed.tick();
    }

    function emit(index: number, rows: MetaRow[], done: number, total: number): void {
      jobsApi.emit({ type: 'metadataRows', id: metaJobs()[index].id, rows, done, total });
      TestBed.tick();
    }

    async function openMeta(rules: object, paths = ['/src/a.txt', '/src/b.txt']): Promise<void> {
      left.setMarked(paths, true);
      await mr.open();
      mr.update(rules);
      await quiet();
    }

    it('a pattern without [=…] never looks for ExifTool and loads nothing', async () => {
      await openMeta({ pattern: '[N]-x.[E]', counterBy: 'taken' });
      expect(metaApi.statusCalls).toBe(0);
      expect(metaJobs()).toHaveLength(0);
      expect(mr.metaKeys()).toEqual([]);
      await mr.checkNow();
      expect(mr.rows().map((r) => r.newName)).toEqual(['a-x.txt', 'b-x.txt']);
      expect(mr.canRun()).toBe(true);
    });

    it('loads after 250 ms of quiet, for the files only, and blocks until all rows arrived', async () => {
      await openMeta({ pattern: '[=Artist].[E]' }, ['/src/a.txt', '/src/b.txt', '/src/Ordner']);
      expect(metaApi.statusCalls).toBe(1);
      expect(metaJobs()).toHaveLength(1);
      expect(metaJobs()[0].spec).toEqual({
        kind: 'metadata',
        paths: ['/src/a.txt', '/src/b.txt'],
        keys: ['Artist'],
        tests: [],
      });
      expect(mr.metaProgress()).toEqual({ done: 0, total: 2 });
      await mr.checkNow();
      expect(mr.summary().pending).toBeGreaterThan(0);
      expect(mr.canRun()).toBe(false);

      const plans = renameApi.plans.length;
      emit(0, [row('a.txt', value('Nina'))], 1, 2);
      expect(mr.metaProgress()).toEqual({ done: 1, total: 2 });
      await mr.checkNow();
      expect(renameApi.plans.length).toBe(plans); // nothing checked while a row is pending
      expect(mr.rows().find((r) => r.path === '/src/a.txt')).toMatchObject({
        newName: 'Nina.txt',
        status: 'pending',
      });
      expect(mr.canRun()).toBe(false);
      await mr.run();
      expect(jobsApi.started.every((j) => j.spec.kind === 'metadata')).toBe(true);

      emit(0, [row('b.txt', null)], 2, 2);
      finish(0);
      await mr.checkNow();
      expect(mr.metaProgress()).toBeNull();
      // the file without a value and the folder stay, with the reason, and are not checked
      expect(renameApi.plans.at(-1)).toEqual([{ path: '/src/a.txt', newName: 'Nina.txt' }]);
      expect(mr.rows().map((r) => [r.newName, r.status, r.info])).toEqual([
        ['Nina.txt', 'ok', 'OK'],
        ['b.txt', 'unchanged', 'no value: [=Artist]'],
        ['Ordner', 'unchanged', 'no value: [=Artist]'],
      ]);
      expect(mr.canRun()).toBe(true);
      await mr.run();
      expect(jobsApi.started.at(-1)!.spec).toEqual({
        kind: 'rename',
        items: [{ path: '/src/a.txt', newName: 'Nina.txt' }],
      });
    });

    it('checks the names by itself once everything arrived', async () => {
      await openMeta({ pattern: '[=Artist].[E]' }, ['/src/a.txt']);
      emit(0, [row('a.txt', value('Nina'))], 1, 1);
      await sleep(PLAN_DEBOUNCE_MS + 30);
      expect(mr.canRun()).toBe(true);
    });

    it('a stale load never writes into the preview', async () => {
      await openMeta({ pattern: '[=Artist].[E]' });
      mr.update({ pattern: '[=Title].[E]' });
      TestBed.tick();
      await sleep(0);
      // the old job still answers
      emit(0, [row('a.txt', value('Nina')), row('b.txt', value('Bo'))], 2, 2);
      expect(jobsApi.cancelled).toContain(metaJobs()[0].id);
      expect(mr.rows().map((r) => r.newName)).toEqual(['a.txt', 'b.txt']);
      expect(mr.rows().every((r) => r.status === 'pending')).toBe(true);
      await quiet();
      expect(metaJobs()).toHaveLength(2);
      emit(0, [row('a.txt', value('Nina'))], 1, 2);
      expect(mr.rows()[0].newName).toBe('a.txt');
      emit(1, [row('a.txt', value('T1')), row('b.txt', value('T2'))], 2, 2);
      expect(mr.rows().map((r) => r.newName)).toEqual(['T1.txt', 'T2.txt']);
    });

    it('typing outside the placeholders does not load again', async () => {
      await openMeta({ pattern: '[=Artist].[E]' });
      emit(0, [row('a.txt', value('Nina')), row('b.txt', value('Bo'))], 2, 2);
      mr.update({ pattern: '[=Artist;0-1].[E]' });
      await quiet();
      expect(metaJobs()).toHaveLength(1);
      expect(mr.rows().map((r) => r.newName)).toEqual(['N.txt', 'B.txt']);
    });

    it('closing cancels the load', async () => {
      await openMeta({ pattern: '[=Artist].[E]' });
      const id = metaJobs()[0].id;
      mr.close();
      expect(jobsApi.cancelled).toContain(id);
      expect(mr.metaProgress()).toBeNull();
    });

    it('closing before the quiet time is over starts no job', async () => {
      left.setMarked(['/src/a.txt'], true);
      await mr.open();
      mr.update({ pattern: '[=Artist].[E]' });
      TestBed.tick();
      await sleep(0);
      mr.close();
      await quiet();
      expect(metaJobs()).toHaveLength(0);
    });

    it('without ExifTool only patterns with [=…] are blocked', async () => {
      metaApi.statusAnswer = EXIFTOOL_MISSING;
      await openMeta({ pattern: '[=Artist].[E]' });
      await mr.checkNow();
      expect(metaJobs()).toHaveLength(0);
      expect(mr.metaUnavailable()).toBe(true);
      expect(mr.rows().map((r) => r.info)).toEqual(['needs ExifTool', 'needs ExifTool']);
      expect(mr.canRun()).toBe(false);

      mr.update({ pattern: '[N]-x.[E]' });
      TestBed.tick();
      await mr.checkNow();
      expect(mr.metaUnavailable()).toBe(false);
      expect(mr.canRun()).toBe(true);

      // installed meanwhile: "Search again" starts the load
      mr.update({ pattern: '[=Artist].[E]' });
      metaApi.statusAnswer = metaTool();
      await mr.rescanTool();
      await quiet();
      expect(metaJobs()).toHaveLength(1);
    });

    it('a failed job shows its error and keeps Rename blocked', async () => {
      await openMeta({ pattern: '[=Artist].[E]' });
      finish(0, 'failed', {
        error: { code: 'too_many', message: 'Too many files', path: null },
      });
      await sleep(0);
      expect(mr.metaError()?.code).toBe('too_many');
      expect(mr.canRetryMetadata()).toBe(false); // it would be refused again
      expect(mr.metaProgress()).toBeNull();
      expect(mr.canRun()).toBe(false);
    });

    it('"file date used" is shown on the row', async () => {
      await openMeta({ pattern: '[=@taken;Y]-[N].[E]', missing: 'fileDate' }, ['/src/a.txt']);
      emit(0, [row('a.txt', null)], 1, 1);
      await mr.checkNow();
      expect(mr.request()!.sources[0].modifiedMs).not.toBeNull();
      expect(mr.rows()[0].info).toBe('file date used');
    });

    const toolError = { code: 'metadata_tool_missing', message: 'gone', path: null } as const;
    const all = () => [row('a.txt', value('Nina')), row('b.txt', value('Bo'))];

    it('ExifTool gone after the first check: the hint comes back and finding it loads', async () => {
      await openMeta({ pattern: '[=Artist].[E]' });
      metaApi.statusAnswer = EXIFTOOL_MISSING;
      finish(0, 'failed', { error: toolError });
      await quiet();
      expect(metaApi.statusCalls).toBe(2);
      expect(mr.metaUnavailable()).toBe(true);
      expect(mr.rows()[0].info).toBe('needs ExifTool');
      expect(metaJobs()).toHaveLength(1);
      metaApi.statusAnswer = metaTool();
      await mr.rescanTool();
      await quiet();
      expect(metaJobs()).toHaveLength(2);
      expect(mr.metaError()).toBeNull();
      emit(1, all(), 2, 2);
      await mr.checkNow();
      expect(mr.canRun()).toBe(true);
    });

    it('a transient failure: the rows say so, "try again" loads', async () => {
      await openMeta({ pattern: '[=Artist].[E]' });
      emit(0, [row('a.txt', value('Nina'))], 1, 2);
      finish(0, 'failed', { error: { ...toolError, code: 'metadata_failed' } });
      await quiet();
      expect(mr.metaError()?.code).toBe('metadata_failed');
      expect(mr.canRetryMetadata()).toBe(true);
      expect(mr.rows().map((r) => r.info)).toEqual(['not checked', 'metadata not read']);
      expect(mr.canRun()).toBe(false);
      mr.retryMetadata();
      expect(mr.metaError()).toBeNull();
      await quiet();
      expect(metaJobs()).toHaveLength(2);
      emit(1, all(), 2, 2);
      await mr.checkNow();
      expect(mr.canRun()).toBe(true);
    });

    it('a barred group loads and has no value', async () => {
      await openMeta({ pattern: '[=System:FileName]_[C]' }, ['/src/a.txt']);
      expect(metaJobs()[0].spec).toMatchObject({ keys: ['System:FileName'] });
      emit(0, [row('a.txt', null)], 1, 1);
      finish(0);
      await sleep(0);
      expect(mr.metaError()).toBeNull();
      expect(mr.rows()[0]).toMatchObject({
        newName: 'a.txt',
        status: 'unchanged',
        info: 'no value: [=System:FileName]',
      });
    });

    for (const state of ['unreadable', 'skipped'] as const) {
      for (const missing of ['skip', 'fileDate', 'text'] as const) {
        it(`a file that is ${state} is left out with "${missing}"`, async () => {
          await openMeta({ pattern: '[=@taken]_[C].[E]', missing, missingText: 'x' });
          emit(0, [metaRow('/src/a.txt', { state, values: [null] }), row('b.txt', taken(2))], 2, 2);
          finish(0);
          await mr.checkNow();
          const newName = '2026-08-02_10-00-00_0001.txt';
          expect(renameApi.plans.at(-1)).toEqual([{ path: '/src/b.txt', newName }]);
          expect(mr.rows().map((r) => [r.nr, r.newName, r.status, r.info])).toEqual([
            ['', 'a.txt', 'unchanged', 'metadata not readable'],
            [1, newName, 'ok', 'OK'],
          ]);
          expect(mr.canRun()).toBe(true);
          expect(mr.canRetryMetadata()).toBe(state === 'unreadable');
        });
      }
    }

    it('"try again" reads anew after an unreadable file', async () => {
      await openMeta({ pattern: '[=Artist].[E]' });
      const bad = metaRow('/src/a.txt', { state: 'unreadable', values: [null] });
      emit(0, [bad], 1, 2);
      expect(mr.canRetryMetadata()).toBe(false); // still reading
      emit(0, [row('b.txt', value('Bo'))], 2, 2);
      finish(0);
      mr.retryMetadata();
      expect(mr.canRetryMetadata()).toBe(false);
      await quiet();
      expect(metaJobs()).toHaveLength(2);
      emit(1, all(), 2, 2);
      expect(mr.rows().map((r) => r.newName)).toEqual(['Nina.txt', 'Bo.txt']);
      expect(mr.canRetryMetadata()).toBe(false);
    });

    it('two files with the same metadata: both are checked and collide', async () => {
      await openMeta({ pattern: '[=Artist].[E]' });
      emit(0, [row('a.txt', value('Nina')), row('b.txt', value('Nina'))], 2, 2);
      await mr.checkNow();
      expect(renameApi.plans.at(-1)).toEqual([
        { path: '/src/a.txt', newName: 'Nina.txt' },
        { path: '/src/b.txt', newName: 'Nina.txt' },
      ]);
      expect(mr.rows().map((r) => [r.status, r.info])).toEqual([
        ['error', 'Another selected entry gets the same name'],
        ['error', 'Another selected entry gets the same name'],
      ]);
      expect(mr.canRun()).toBe(false);
    });

    it('looks for ExifTool again once per dialog while it was not usable', async () => {
      metaApi.statusAnswer = EXIFTOOL_MISSING;
      await openMeta({ pattern: '[=Artist].[E]' });
      expect(metaApi.statusCalls).toBe(1);
      mr.update({ pattern: '[=Title].[E]' });
      await quiet();
      await mr.loadFileTags();
      expect(metaApi.statusCalls).toBe(1); // not on every keystroke
      mr.close();
      // the path was set in the settings meanwhile
      metaApi.statusAnswer = metaTool();
      await openMeta({ pattern: '[=Artist].[E]' });
      expect(metaApi.statusCalls).toBe(2);
      expect(mr.metaUnavailable()).toBe(false);
      expect(metaJobs()).toHaveLength(1);
      mr.close();
      await openMeta({ pattern: '[=Artist].[E]' });
      expect(metaApi.statusCalls).toBe(2); // usable: not asked again
    });

    it('the tags of the first file look for ExifTool again, too, and use their own slot', async () => {
      metaApi.statusAnswer = EXIFTOOL_MISSING;
      await openMeta({ pattern: '[=Artist].[E]' });
      mr.close();
      metaApi.statusAnswer = metaTool();
      await openMeta({ pattern: '[N].[E]' });
      expect(metaApi.statusCalls).toBe(1);
      await mr.loadFileTags();
      expect(metaApi.statusCalls).toBe(2);
      expect(metaApi.reads).toEqual(['/src/a.txt']);
      expect(metaApi.slots).toEqual(['rename']);
    });

    for (const state of ['done', 'cancelled'] as const) {
      it(`a job that ends "${state}" without all rows is an error`, async () => {
        await openMeta({ pattern: '[=Artist].[E]' });
        emit(0, [row('a.txt', value('Nina'))], 1, 2);
        finish(0, state);
        await sleep(0);
        expect(mr.metaError()?.code).toBe('metadata_failed');
        expect(mr.metaProgress()).toBeNull();
        mr.retryMetadata();
        await quiet();
        expect(metaJobs()).toHaveLength(2);
      });
    }

    it('a load the store cancelled itself is no error', async () => {
      await openMeta({ pattern: '[=Artist].[E]' });
      mr.update({ pattern: '[=Title].[E]' });
      await quiet();
      finish(0, 'cancelled');
      await sleep(0);
      expect(mr.metaError()).toBeNull();
    });

    it('a file that is left out takes no counter number', async () => {
      names = ['a.txt', 'b.txt', 'c.txt'];
      await left.load('/src');
      await openMeta(
        { pattern: '[=Artist]_[C]' },
        names.map((n) => `/src/${n}`),
      );
      emit(0, [row('a.txt', value('A')), row('b.txt', null), row('c.txt', value('C'))], 3, 3);
      expect(mr.rows().map((r) => [r.nr, r.newName])).toEqual([
        [1, 'A_0001'],
        ['', 'b.txt'],
        [2, 'C_0002'],
      ]);
    });

    it('counter by capture date: rows in counter order, ties and undated in list order', async () => {
      names = ['a.txt', 'b.txt', 'c.txt', 'd.txt'];
      await left.load('/src');
      await openMeta(
        { pattern: '[=Model]_[C].[E]', counterBy: 'taken', missing: 'text', missingText: 'x' },
        names.map((n) => `/src/${n}`),
      );
      expect(metaJobs()[0].spec).toMatchObject({ keys: ['Model', '@taken'] });
      const m = value('M');
      emit(0, [row('a.txt', m, null), row('b.txt', m, taken(9)), row('c.txt', m, taken(2))], 3, 4);
      expect(mr.rows().map((r) => r.oldName)).toEqual(['a.txt', 'b.txt', 'c.txt', 'd.txt']);
      emit(0, [row('d.txt', m, taken(9))], 4, 4);
      expect(mr.rows().map((r) => [r.nr, r.oldName, r.newName])).toEqual([
        [1, 'c.txt', 'M_0001.txt'],
        [2, 'b.txt', 'M_0002.txt'],
        [3, 'd.txt', 'M_0003.txt'],
        [4, 'a.txt', 'M_0004.txt'],
      ]);
      mr.update({ counterBy: 'list' });
      await quiet();
      emit(1, [row('a.txt', m), row('b.txt', m), row('c.txt', m), row('d.txt', m)], 4, 4);
      expect(mr.rows().map((r) => r.oldName)).toEqual(['a.txt', 'b.txt', 'c.txt', 'd.txt']);
    });
  });
});
