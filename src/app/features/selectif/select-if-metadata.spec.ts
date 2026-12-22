import { Component, input } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { KeymapApi } from '../../core/actions/keymap-api';
import { FsApi } from '../../core/fs/fs-api';
import { FS_ERROR_TEXTS } from '../../core/fs/fs-error-texts';
import { DirEntry, DirectoryListing } from '../../core/fs/fs.models';
import { BUILT_IN_FILE_TYPES } from '../../core/file-icon/file-icon.service';
import { JobsApi } from '../../core/jobs/jobs-api';
import { JobsStore } from '../../core/jobs/jobs.store';
import { MetadataApi } from '../../core/metadata/metadata-api';
import { MetaRow } from '../../core/metadata/metadata.models';
import { SessionApi } from '../../core/session/session-api';
import { SettingsApi } from '../../core/settings/settings-api';
import { SettingsStore } from '../../core/settings/settings.store';
import { PreviewGrid } from '../../shared/preview-grid/preview-grid';
import { FakeJobsApi } from '../../../testing/fake-jobs-api';
import { FakeKeymapApi } from '../../../testing/fake-keymap-api';
import {
  EXIFTOOL_MISSING,
  FakeMetadataApi,
  metaRow,
  metaTool,
} from '../../../testing/fake-metadata-api';
import { FakeSessionApi } from '../../../testing/fake-session-api';
import { FakeSettingsApi } from '../../../testing/fake-settings-api';
import { dir, entry, FakeFsApi } from '../../../testing/fs-fixtures';
import { FileBrowserStore } from '../browser/file-browser.store';
import { META_DEBOUNCE_MS } from '../metadata/metadata-loader';
import { WorkspaceStore } from '../workspace/workspace.store';
import { SelectIfDialog } from './select-if-dialog';
import {
  ConditionSpec,
  defaultCondition,
  evaluateSelectIf,
  MetadataCondition,
  metaTestsOf,
  restoreSelectIfRule,
  restoreSelectIfTemplates,
  SelectIfRule,
} from './select-if-engine';
import { SELECT_IF_PRESETS } from './select-if-presets';
import { SI_TEXTS } from './select-if-texts';
import { SelectIfStore } from './select-if.store';

@Component({ selector: 'app-preview-grid', template: '{{ rows().length }} rows' })
class StubGrid {
  readonly columns = input<unknown>();
  readonly rows = input.required<readonly unknown[]>();
  readonly rowClass = input<unknown>();
  readonly labelledBy = input<string | null>(null);
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

const meta = (patch: Partial<MetadataCondition> = {}): MetadataCondition => ({
  ...(defaultCondition('metadata', 'c1') as MetadataCondition),
  ...patch,
});

const ruleOf = (...conditions: ConditionSpec[]): SelectIfRule => ({
  targetKind: 'files',
  targetMatcher: { kind: 'any' },
  matchMode: 'all',
  conditions,
  combineMode: 'replace',
});

describe('Select if – metadata conditions in the engine (design 083)', () => {
  const problemsOf = (patch: Partial<MetadataCondition>) =>
    evaluateSelectIf([], ruleOf(meta(patch)), { categories: BUILT_IN_FILE_TYPES }).problems.map(
      (p) => `${p.field} ${p.code}`,
    );

  it('starts with "has a capture date"', () => {
    expect(defaultCondition('metadata', 'c7')).toEqual({
      id: 'c7',
      kind: 'metadata',
      key: '@taken',
      operator: 'exists',
      value: '',
    });
  });

  it('checks the key and the argument of the operator', () => {
    for (const key of ['', 'bad key', '[=Artist]', 'Artist;1-2', '@taken;Y', 'a:b:c']) {
      expect(problemsOf({ key }), key).toEqual(['cond:c1:key invalidKey']);
    }
    expect(problemsOf({ key: 'System:FileName', operator: 'missing' })).toEqual([
      'cond:c1:key barredGroup',
    ]);
    for (const key of ['Artist', 'EXIF:Model', '@TAKEN', ' Model ']) {
      expect(problemsOf({ key }), key).toEqual([]);
    }
    for (const operator of ['equals', 'contains', 'regex'] as const) {
      expect(problemsOf({ operator, value: '' })).toEqual(['cond:c1:value emptyValue']);
      // Rust judges a pattern: its dialect is not JavaScript's
      expect(problemsOf({ operator, value: '(?i)([' })).toEqual([]);
    }
    for (const operator of ['gt', 'lt'] as const) {
      for (const value of ['', 'many', 'inf', '0x10', '1 2']) {
        expect(problemsOf({ operator, value }), value).toEqual([
          `cond:c1:value ${value === '' ? 'emptyValue' : 'metaNumber'}`,
        ]);
      }
      for (const value of ['100', '-48.5', ' 2,8 ', '1e3']) {
        expect(problemsOf({ operator, value }), value).toEqual([]);
      }
    }
    for (const operator of ['before', 'after'] as const) {
      expect(problemsOf({ operator, value: '2026-02-30' })).toEqual(['cond:c1:value invalidDate']);
      expect(problemsOf({ operator, value: '2026:01:01' })).toEqual(['cond:c1:value invalidDate']);
      expect(problemsOf({ operator, value: '2026-01-01' })).toEqual([]);
    }
  });

  it('collects the tests for Rust in rule order, without faulty conditions', () => {
    const rule = ruleOf(
      meta({ id: 'a', key: ' Model ', operator: 'exists', value: 'left over' }),
      defaultCondition('size', 'b'),
      meta({ id: 'c', key: 'bad key' }),
      meta({ id: 'd', key: 'FNumber', operator: 'gt', value: ' 2,8 ' }),
      meta({ id: 'e', operator: 'before', value: ' 2026-01-01 ' }),
      meta({ id: 'f', key: 'Title', operator: 'contains', value: ' x, y ' }),
    );
    expect(metaTestsOf(rule)).toEqual({
      ids: ['a', 'd', 'e', 'f'],
      tests: [
        { key: 'Model', op: 'exists', value: '' },
        { key: 'FNumber', op: 'gt', value: '2.8' },
        { key: '@taken', op: 'before', value: '2026-01-01' },
        { key: 'Title', op: 'contains', value: ' x, y ' },
      ],
    });
  });

  it('restores a stored condition and replaces wrong types', () => {
    const stored = meta({ key: 'GPSLatitude', operator: 'gt', value: '48' });
    expect(restoreSelectIfRule(ruleOf(stored)).conditions).toEqual([stored]);
    expect(
      restoreSelectIfRule({ conditions: [{ kind: 'metadata', key: 7, operator: 'x', value: [] }] })
        .conditions,
    ).toEqual([meta()]);
  });

  it('has presets for photos without a date and with GPS', () => {
    const preset = (id: string) => SELECT_IF_PRESETS.find((p) => p.id === id)!.rule;
    for (const [id, key, operator] of [
      ['photosWithoutDate', '@taken', 'missing'],
      ['photosWithGps', 'GPSLatitude', 'exists'],
    ]) {
      expect(preset(id)).toEqual({
        ...ruleOf(meta({ key, operator: operator as 'exists' })),
        targetMatcher: { kind: 'category', category: 'images' },
      });
    }
  });
});

describe('Select if – metadata conditions, store and dialog (design 083)', () => {
  let jobsApi: FakeJobsApi;
  let metaApi: FakeMetadataApi;
  let fsApi: FakeFsApi;
  let store: SelectIfStore;
  let left: FileBrowserStore;
  let listing: Partial<DirectoryListing>;

  beforeEach(async () => {
    jobsApi = new FakeJobsApi();
    metaApi = new FakeMetadataApi();
    fsApi = new FakeFsApi();
    listing = {};
    fsApi.handler = (path?: string) =>
      Promise.resolve({
        path: path!,
        parent: null,
        segments: [{ name: '/', path: '/' }],
        entries: [
          dir('Sub', { path: `${path}/Sub` }),
          entry('a.jpg', { path: `${path}/a.jpg` }),
          entry('b.jpg', { path: `${path}/b.jpg` }),
        ] as DirEntry[],
        unreadableEntries: 0,
        ...listing,
      });
    TestBed.configureTestingModule({
      providers: [
        { provide: FsApi, useValue: fsApi },
        { provide: JobsApi, useValue: jobsApi },
        { provide: SettingsApi, useValue: new FakeSettingsApi() },
        { provide: SessionApi, useValue: new FakeSessionApi() },
        { provide: KeymapApi, useValue: new FakeKeymapApi() },
        { provide: MetadataApi, useValue: metaApi },
      ],
    }).overrideComponent(SelectIfDialog, {
      remove: { imports: [PreviewGrid] },
      add: { imports: [StubGrid] },
    });
    await TestBed.inject(SettingsStore).init();
    await TestBed.inject(JobsStore).init();
    store = TestBed.inject(SelectIfStore);
    const ws = TestBed.inject(WorkspaceStore);
    left = TestBed.runInInjectionContext(() => new FileBrowserStore());
    ws.registerPanel('left', { store: left, controller: () => undefined });
  });

  const metaJobs = () => jobsApi.started.filter((j) => j.spec.kind === 'metadata');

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

  const row = (name: string, ...matches: boolean[]) => metaRow(`/src/${name}`, { matches });

  function fail(index: number, code: 'metadata_failed' | 'invalid_pattern'): void {
    jobsApi.emit({
      type: 'finished',
      id: metaJobs()[index].id,
      state: 'failed',
      summary: {
        itemsDone: 0,
        itemsSkipped: 0,
        itemsFailed: 0,
        bytesDone: 0,
        errors: [],
        error: { code, message: 'boom', path: null },
        dirSize: null,
      },
    });
  }

  async function open(rule = ruleOf(meta()), path = '/src'): Promise<void> {
    await left.load(path);
    store.open();
    store.setRule(rule);
    await quiet();
  }

  it('does nothing with metadata for a rule without such a condition', async () => {
    await open(ruleOf(defaultCondition('name')));
    expect(metaApi.statusCalls).toBe(0);
    expect(metaJobs()).toHaveLength(0);
    expect(store.metaBlocked()).toBe(false);
    expect(store.canApply()).toBe(true);
  });

  it('reads the files with the tests and locks "Apply" until every row arrived', async () => {
    await open(ruleOf(meta({ operator: 'missing' })));
    expect(metaJobs().map((j) => j.spec)).toEqual([
      {
        kind: 'metadata',
        paths: ['/src/a.jpg', '/src/b.jpg'],
        keys: [],
        tests: [{ key: '@taken', op: 'missing', value: '' }],
      },
    ]);
    expect(store.progress()).toEqual({ done: 0, total: 2 });
    expect(store.canApply()).toBe(false);
    expect(store.summaryText()).toBe('');
    expect(store.apply()).toBe(false);

    emit(0, [row('a.jpg', true)], 1, 2);
    expect([...store.evaluation().nextMarkedPaths]).toEqual(['/src/a.jpg']);
    expect(store.canApply()).toBe(false);

    emit(0, [row('b.jpg', false)], 2, 2);
    expect(store.canApply()).toBe(true);
    expect(store.summaryText()).toContain('1 of 3');
    expect(store.apply()).toBe(true);
    expect([...left.marked()]).toEqual(['/src/a.jpg']);
  });

  it('gives each condition its own result', async () => {
    await open(ruleOf(meta({ id: 'x' }), meta({ id: 'y', key: 'Model' })));
    emit(0, [row('a.jpg', true, true), row('b.jpg', true, false)], 2, 2);
    expect([...store.evaluation().nextMarkedPaths]).toEqual(['/src/a.jpg']);
  });

  it('a new condition gets an id no condition of the rule has', async () => {
    await open();
    store.addCondition('metadata');
    // after a restart the counter starts again, and the rule remembers ids from before
    const next = Number(store.rule().conditions[1].id.slice(1)) + 1;
    store.setRule(ruleOf(meta({ id: `c${next}` }), meta({ id: `c${next + 1}`, key: 'Model' })));
    store.addCondition('metadata');
    const ids = store.rule().conditions.map((c) => c.id);
    expect(ids).toHaveLength(3);
    expect(new Set(ids).size).toBe(3);
    store.removeCondition(ids[2]);
    expect(store.rule().conditions.map((c) => c.id)).toEqual(ids.slice(0, 2));
  });

  it('a stored rule or template with an id used twice gets fresh ones', () => {
    // "c2_1" is also what the second of two equal ids used to be renamed to
    for (const ids of [
      ['c11', 'c11'],
      ['c2_1', 'c2_1'],
      ['a', 'a', 'c2_1', 'a'],
    ]) {
      const rule = ruleOf(...ids.map((id) => meta({ id })));
      const [template] = restoreSelectIfTemplates([{ label: 'x', rule }]);
      for (const restored of [restoreSelectIfRule(rule), template.rule]) {
        const got = restored.conditions.map((c) => c.id);
        expect(got[0]).toBe(ids[0]);
        expect(got).toHaveLength(ids.length);
        expect(new Set(got).size, got.join()).toBe(ids.length);
      }
    }
  });

  it('never marks with the rows of an older rule', async () => {
    await open();
    emit(0, [row('a.jpg', true), row('b.jpg', true)], 2, 2);
    expect(store.canApply()).toBe(true);
    store.replaceCondition('c1', meta({ operator: 'missing' }));
    // before anything ran: the old answers are not used for the new test
    expect([...store.evaluation().nextMarkedPaths]).toEqual([]);
    expect(store.canApply()).toBe(false);
    await quiet();
    emit(0, [row('a.jpg', true)], 2, 2);
    expect([...store.evaluation().nextMarkedPaths]).toEqual([]);
    emit(1, [row('a.jpg', false), row('b.jpg', true)], 2, 2);
    expect([...store.evaluation().nextMarkedPaths]).toEqual(['/src/b.jpg']);
  });

  it('counts the files that could not be read and can try again', async () => {
    await open(ruleOf(meta({ operator: 'missing' })));
    emit(
      0,
      [row('a.jpg', true), metaRow('/src/b.jpg', { state: 'unreadable', matches: [false] })],
      2,
      2,
    );
    expect(store.unreadable()).toBe(1);
    expect([...store.evaluation().nextMarkedPaths]).toEqual(['/src/a.jpg']);
    expect(store.canApply()).toBe(true);
    expect(store.canRetry()).toBe(true);
  });

  it('stays locked after a failed load, e.g. a pattern Rust refuses', async () => {
    await open(ruleOf(meta({ operator: 'regex', value: '(' })));
    fail(0, 'invalid_pattern');
    await quiet();
    expect(store.metaError()?.code).toBe('invalid_pattern');
    expect(store.canRetry()).toBe(false); // it would be refused again
    expect(store.canApply()).toBe(false);
    store.retry();
    await quiet();
    expect(metaJobs()).toHaveLength(2);
  });

  it('cancels the load when the dialog closes', async () => {
    await open();
    store.close();
    await quiet();
    expect(jobsApi.cancelled).toEqual([metaJobs()[0].id]);
    expect(store.progress()).toBeNull();
  });

  for (const [name, path, patch] of [
    [
      'an archive',
      '/src',
      { archive: { path: '/a.zip', inner: '', format: 'zip', unsafeEntries: 0, entries: 0 } },
    ],
    ['a server folder', 'remote://nas/src', {}],
  ] as const) {
    it(`does not evaluate metadata in ${name}`, async () => {
      listing = patch as Partial<DirectoryListing>;
      await open(ruleOf(meta({ operator: 'missing' })), path);
      expect(metaApi.statusCalls).toBe(0);
      expect(metaJobs()).toHaveLength(0);
      expect(store.metaUnavailable()).toBe(true);
      expect(store.canApply()).toBe(false);
      store.setRule(ruleOf(defaultCondition('name')));
      expect(store.canApply()).toBe(true);
    });
  }

  describe('dialog', () => {
    let f: ComponentFixture<SelectIfDialog>;
    const el = () => f.nativeElement as HTMLElement;
    const query = <T extends Element = HTMLElement>(css: string) => el().querySelector<T>(css);
    const apply = () => query<HTMLButtonElement>('button[type="submit"]')!;
    const retryButton = () =>
      Array.from(el().querySelectorAll('button')).find(
        (b) => b.textContent!.trim() === 'Try again',
      );

    async function render(rule = ruleOf(meta()), path = '/src'): Promise<void> {
      await left.load(path);
      store.open();
      store.setRule(rule);
      f = TestBed.createComponent(SelectIfDialog);
      await update();
    }

    async function update(): Promise<void> {
      await quiet();
      f.detectChanges();
      await f.whenStable();
    }

    function set(css: string, value: string, type: 'input' | 'change'): void {
      const field = query<HTMLInputElement>(css)!;
      field.value = value;
      field.dispatchEvent(new Event(type));
      f.detectChanges();
    }

    it('offers the criterion "Metadata" and shows the value only where it is used', async () => {
      await render(ruleOf(defaultCondition('name')));
      expect(query('app-metadata-missing')).toBeNull();
      expect(query('[data-testid="si-meta"]')).toBeNull();
      set('.cond-card select', 'metadata', 'change');
      await update();
      expect(query('.cond-card select')!.textContent).toContain('Metadata');
      expect(query<HTMLInputElement>('input.meta-key')!.value).toBe('@taken');
      const list = query(`#${query('input.meta-key')!.getAttribute('list')}`)!;
      expect(Array.from(list.querySelectorAll('option'), (o) => o.value)).toEqual([
        '@taken',
        'Artist',
        'Title',
        'Album',
        'Model',
        'LensModel',
        'GPSLatitude',
        'Author',
      ]);
      expect(query('input.meta-value')).toBeNull();
      expect(query('.cond-card')!.textContent).toContain('has a usable value');
      expect(query('app-metadata-missing')).not.toBeNull();
      const live = query('[data-testid="si-progress"]')!;
      expect(live.getAttribute('aria-live')).toBe('polite');
      expect(live.textContent!.trim()).toBe('Metadata: 0 of 2 read');
      expect(apply().disabled).toBe(true);
      set('select.meta-op', 'contains', 'change');
      expect(query('input.meta-value')).not.toBeNull();
      expect(store.rule().conditions[0]).toMatchObject({ operator: 'contains' });
    });

    it('enables "Apply" after the rows and says how many files were not readable', async () => {
      await render();
      emit(
        0,
        [row('a.jpg', true), metaRow('/src/b.jpg', { state: 'skipped', matches: [false] })],
        2,
        2,
      );
      f.detectChanges();
      expect(apply().disabled).toBe(false);
      expect(el().textContent).toContain('1 file could not be read');
    });

    it('shows a problem at its field after it was left', async () => {
      await render(ruleOf(meta({ operator: 'gt', value: '' })));
      set('input.meta-value', 'many', 'input');
      expect(query('input.meta-value')!.getAttribute('aria-invalid')).toBeNull();
      query('input.meta-value')!.dispatchEvent(new Event('blur'));
      f.detectChanges();
      expect(query('input.meta-value')!.getAttribute('aria-invalid')).toBe('true');
      expect(query('#fnf-si-error')!.textContent).toContain(SI_TEXTS.problems.metaNumber);
      set('input.meta-key', 'bad key', 'input');
      query('input.meta-key')!.dispatchEvent(new Event('blur'));
      f.detectChanges();
      expect(query('input.meta-key')!.getAttribute('aria-invalid')).toBe('true');
    });

    it('"Try again" reads again and keeps the focus in the dialog', async () => {
      await render();
      fail(0, 'metadata_failed');
      await update();
      expect(apply().disabled).toBe(true);
      // the text of the catalogue, never Rust's message
      expect(query('[role="alert"].meta-error')!.textContent!.trim()).toBe(
        FS_ERROR_TEXTS.metadata_failed,
      );
      const button = retryButton()!;
      button.focus();
      button.click();
      f.detectChanges();
      expect(button.isConnected).toBe(false);
      expect(document.activeElement).toBe(query('input.meta-key'));
      await update();
      expect(metaJobs()).toHaveLength(2);
    });

    it('wires the hint for a missing ExifTool', async () => {
      metaApi.statusAnswer = EXIFTOOL_MISSING;
      await render();
      expect(apply().disabled).toBe(true);
      metaApi.statusAnswer = metaTool();
      query<HTMLButtonElement>('app-metadata-missing button.rescan')!.click();
      await update();
      expect(metaJobs()).toHaveLength(1);
    });

    it('says that metadata is not available in an archive', async () => {
      listing = {
        archive: { path: '/a.zip', inner: '', format: 'zip', unsafeEntries: 0, entries: 0 },
      };
      await render();
      expect(query('.cond-card')!.textContent).toContain('Metadata is not available here.');
      expect(query('app-metadata-missing')).toBeNull();
      expect(apply().disabled).toBe(true);
    });
  });
});
