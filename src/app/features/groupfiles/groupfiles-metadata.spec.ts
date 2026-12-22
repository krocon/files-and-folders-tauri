import { Component, input } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { KeymapApi } from '../../core/actions/keymap-api';
import { FsApi } from '../../core/fs/fs-api';
import { FS_ERROR_TEXTS } from '../../core/fs/fs-error-texts';
import { JobsApi } from '../../core/jobs/jobs-api';
import { JobsStore } from '../../core/jobs/jobs.store';
import { MetadataApi } from '../../core/metadata/metadata-api';
import { MetaDate, MetaRow, MetaValue } from '../../core/metadata/metadata.models';
import { RenameApi } from '../../core/rename/rename-api';
import { SessionApi } from '../../core/session/session-api';
import { PreviewGrid } from '../../shared/preview-grid/preview-grid';
import { FakeJobsApi } from '../../../testing/fake-jobs-api';
import { FakeKeymapApi } from '../../../testing/fake-keymap-api';
import {
  EXIFTOOL_MISSING,
  FakeMetadataApi,
  metaRow,
  metaTool,
} from '../../../testing/fake-metadata-api';
import { FakeRenameApi } from '../../../testing/fake-rename-api';
import { FakeSessionApi } from '../../../testing/fake-session-api';
import { dir, entry, FakeFsApi } from '../../../testing/fs-fixtures';
import { META_DEBOUNCE_MS } from '../multirename/multirename.store';
import { GroupFilesDialog } from './groupfiles-dialog';
import { GroupFilesStore } from './groupfiles.store';

/** The GuiExpert Table needs a layout (ResizeObserver) – jsdom has none. */
@Component({ selector: 'app-preview-grid', template: '{{ rows().length }} rows' })
class StubGrid {
  readonly rows = input.required<readonly unknown[]>();
  readonly columns = input<unknown>();
  readonly rowClass = input<unknown>();
  readonly cellClass = input<unknown>();
  readonly labelledBy = input<string | null>(null);
  readonly activeIndex = input<number>(-1);
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

const value = (safe: string, date: MetaDate | null = null): MetaValue => ({
  text: safe,
  safe,
  raw: null,
  date,
});
const taken = (mo: number): MetaValue =>
  value('x', { y: 2026, mo, d: 1, h: 10, mi: 0, s: 0, hasTime: true });
const row = (name: string, ...values: (MetaValue | null)[]): MetaRow =>
  metaRow(`/src/${name}`, { values });

describe('group files by metadata (design 083)', () => {
  let jobsApi: FakeJobsApi;
  let metaApi: FakeMetadataApi;
  let gf: GroupFilesStore;

  beforeEach(async () => {
    jobsApi = new FakeJobsApi();
    metaApi = new FakeMetadataApi();
    TestBed.configureTestingModule({
      providers: [
        { provide: FsApi, useValue: new FakeFsApi() },
        { provide: JobsApi, useValue: jobsApi },
        { provide: RenameApi, useValue: new FakeRenameApi() },
        { provide: SessionApi, useValue: new FakeSessionApi() },
        { provide: KeymapApi, useValue: new FakeKeymapApi() },
        { provide: MetadataApi, useValue: metaApi },
      ],
    });
    TestBed.overrideComponent(GroupFilesDialog, {
      remove: { imports: [PreviewGrid] },
      add: { imports: [StubGrid] },
    });
    await TestBed.inject(JobsStore).init();
    gf = TestBed.inject(GroupFilesStore);
  });

  const metaJobs = () => jobsApi.started.filter((j) => j.spec.kind === 'metadata');
  const groupJobs = () => jobsApi.started.filter((j) => j.spec.kind === 'group');

  function request(names = ['a.jpg', 'b.jpg', 'Ordner/']) {
    return {
      side: 'left' as const,
      sourceDir: '/src',
      otherDir: null,
      entries: names.map((n) =>
        n.endsWith('/')
          ? dir(n.slice(0, -1), { path: `/src/${n.slice(0, -1)}` })
          : entry(n, { path: `/src/${n}` }),
      ),
      searchKey: null,
    };
  }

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

  async function openMeta(patch: object = {}, names?: string[]): Promise<void> {
    gf.request.set(request(names));
    gf.update({ mode: 'metadata', minSize: 0, ...patch });
    await quiet();
  }

  function fail(index: number, code: 'metadata_failed' | 'too_many'): void {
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

  const infos = () => gf.rows().map((r) => [r.name, r.group, r.info]);

  it('does nothing with metadata in the other modes', async () => {
    gf.request.set(request(['a 1.jpg', 'a 2.jpg']));
    await quiet();
    expect(metaApi.statusCalls).toBe(0);
    expect(metaJobs()).toHaveLength(0);
    expect(gf.canRun()).toBe(true);
  });

  it('loads the files after the quiet time and blocks until all rows arrived', async () => {
    gf.request.set(request());
    gf.update({ mode: 'metadata', minSize: 0 });
    await sleep(0);
    TestBed.tick();
    await sleep(0);
    TestBed.tick();
    expect(metaJobs()).toHaveLength(0); // still quiet time
    expect(gf.canRun()).toBe(false);
    await quiet();
    expect(metaApi.statusCalls).toBe(1);
    expect(metaJobs().map((j) => j.spec)).toEqual([
      { kind: 'metadata', paths: ['/src/a.jpg', '/src/b.jpg'], keys: ['@taken'], tests: [] },
    ]);
    expect(gf.progress()).toEqual({ done: 0, total: 2 });

    emit(0, [row('a.jpg', taken(8))], 1, 2);
    expect(gf.progress()).toEqual({ done: 1, total: 2 });
    expect(infos()).toEqual([
      ['a.jpg', '2026-08', 'OK'],
      ['b.jpg', '', 'reading…'],
      ['Ordner', '', 'no group'],
    ]);
    expect(gf.canRun()).toBe(false);
    await gf.run('move');
    expect(groupJobs()).toHaveLength(0);

    emit(0, [row('b.jpg', taken(9))], 2, 2);
    expect(gf.progress()).toBeNull();
    expect(gf.canRun()).toBe(true);
    await gf.run('move');
    expect(groupJobs()[0].spec).toEqual({
      kind: 'group',
      root: '/src',
      transfer: 'move',
      items: [
        { path: '/src/a.jpg', group: '2026-08' },
        { path: '/src/b.jpg', group: '2026-09' },
      ],
    });
  });

  it('says why a file stays: not readable, no value', async () => {
    await openMeta({ metaPattern: '[=Artist]' }, ['a.mp3', 'b.mp3', 'c.mp3']);
    emit(
      0,
      [
        metaRow('/src/a.mp3', { state: 'unreadable', values: [value('Nina')] }),
        row('b.mp3', null),
        row('c.mp3', value('Bo')),
      ],
      3,
      3,
    );
    expect(infos()).toEqual([
      ['a.mp3', '', 'metadata not readable'],
      ['b.mp3', '', 'no value'],
      ['c.mp3', 'Bo', 'OK'],
    ]);
    expect(gf.items()).toEqual([{ path: '/src/c.mp3', group: 'Bo' }]);
    expect(gf.canRetry()).toBe(true);
  });

  it('shows a broken pattern and loads nothing', async () => {
    await openMeta({ metaPattern: '[N]' });
    expect(gf.patternError()).toBe('Unknown placeholder: [N]');
    expect(metaJobs()).toHaveLength(0);
    expect(gf.canRun()).toBe(false);
    gf.update({ metaPattern: 'Photos' });
    expect(gf.patternError()).toContain('needs a placeholder');
    gf.update({ metaPattern: ' ' });
    expect(gf.patternError()).toBe('Enter a pattern');
    gf.update({ metaPattern: '[=Artist]' });
    expect(gf.patternError()).toBeNull();
  });

  it('a change of the text alone does not read again', async () => {
    await openMeta();
    emit(0, [row('a.jpg', taken(8)), row('b.jpg', taken(9))], 2, 2);
    gf.update({ metaPattern: 'Shots [=@taken;Y]' });
    await quiet();
    expect(metaJobs()).toHaveLength(1);
    expect(gf.rows()[0].group).toBe('Shots 2026');
    expect(gf.canRun()).toBe(true);
  });

  it('drops the rows of an older load', async () => {
    await openMeta({ metaPattern: '[=Artist]' });
    gf.update({ metaPattern: '[=Album]' });
    expect(gf.canRun()).toBe(false);
    await quiet();
    expect(jobsApi.cancelled).toContain(metaJobs()[0].id);
    emit(0, [row('a.jpg', value('old')), row('b.jpg', value('old'))], 2, 2);
    expect(gf.rows().map((r) => r.group)).toEqual(['', '', '']);
    expect(gf.canRun()).toBe(false);
    emit(1, [row('a.jpg', value('New')), row('b.jpg', value('New'))], 2, 2);
    expect(gf.rows().map((r) => r.group)).toEqual(['New', 'New', '']);
  });

  it('cancels the load when the mode is left and when the dialog closes', async () => {
    await openMeta();
    gf.update({ mode: 'firstLetter' });
    await quiet();
    expect(jobsApi.cancelled).toEqual([metaJobs()[0].id]);
    expect(gf.progress()).toBeNull();
    expect(gf.canRun()).toBe(true);
    gf.update({ mode: 'metadata' });
    await quiet();
    expect(metaJobs()).toHaveLength(2);
    gf.close();
    await quiet();
    expect(jobsApi.cancelled).toContain(metaJobs()[1].id);
  });

  it('offers "Try again" after a failed load, not for too many files', async () => {
    await openMeta();
    fail(0, 'metadata_failed');
    await quiet();
    expect(gf.metaError()?.code).toBe('metadata_failed');
    expect(gf.canRetry()).toBe(true);
    expect(gf.rows()[0].info).toBe('metadata not read');
    expect(gf.canRun()).toBe(false);
    gf.retry();
    await quiet();
    expect(metaJobs()).toHaveLength(2);
    fail(1, 'too_many');
    await quiet();
    expect(gf.metaError()?.code).toBe('too_many');
    expect(gf.canRetry()).toBe(false);
  });

  it('without ExifTool: asks once per opening, loads after "Search again"', async () => {
    metaApi.statusAnswer = EXIFTOOL_MISSING;
    await openMeta();
    gf.update({ metaPattern: '[=Artist]' });
    await quiet();
    expect(metaApi.statusCalls).toBe(1);
    expect(metaJobs()).toHaveLength(0);
    expect(gf.rows()[0].info).toBe('needs ExifTool');
    expect(gf.canRun()).toBe(false);
    metaApi.statusAnswer = metaTool();
    await gf.rescanTool();
    await quiet();
    expect(metaJobs()).toHaveLength(1);
  });

  describe('dialog', () => {
    let f: ComponentFixture<GroupFilesDialog>;
    const el = () => f.nativeElement as HTMLElement;
    const byId = <T extends HTMLElement>(id: string) =>
      el().querySelector<T>(`[data-testid="${id}"]`)!;

    async function render(): Promise<void> {
      gf.request.set(request());
      f = TestBed.createComponent(GroupFilesDialog);
      f.detectChanges();
      await f.whenStable();
    }

    async function choose(mode: string): Promise<void> {
      const select = el().querySelector<HTMLSelectElement>('select')!;
      select.value = mode;
      select.dispatchEvent(new Event('change'));
      await quiet();
      f.detectChanges();
    }

    it('shows the pattern only in the mode "By metadata"', async () => {
      await render();
      expect(byId('gf-pattern')).toBeNull();
      expect(el().querySelector('app-metadata-missing')).toBeNull();
      await choose('metadata');
      expect(el().textContent).toContain('By metadata');
      expect(byId<HTMLInputElement>('gf-pattern').value).toBe('[=@taken;YM]');
      expect(el().querySelector('app-metadata-missing')).not.toBeNull();
      const live = byId('gf-progress');
      expect(live.getAttribute('aria-live')).toBe('polite');
      expect(live.textContent!.trim()).toBe('Metadata: 0 of 2 read');
    });

    it('errors are the texts of the catalogue, without the message of Rust', async () => {
      await render();
      await choose('metadata');
      fail(0, 'metadata_failed');
      await quiet();
      f.detectChanges();
      expect(el().querySelector('.meta-error')!.textContent!.trim()).toBe(
        FS_ERROR_TEXTS.metadata_failed,
      );
      gf.runError.set({ code: 'invalid_path', message: 'Nothing selected', path: null });
      f.detectChanges();
      expect(el().querySelector('.foot .error')!.textContent!.trim()).toBe(
        FS_ERROR_TEXTS.invalid_path,
      );
    });

    it('inserts a placeholder at the caret and resets the list', async () => {
      await render();
      await choose('metadata');
      const field = byId<HTMLInputElement>('gf-pattern');
      field.value = 'x-y';
      field.dispatchEvent(new Event('input'));
      f.detectChanges();
      field.setSelectionRange(2, 2);
      const insert = byId<HTMLSelectElement>('gf-insert');
      expect(Array.from(insert.options, (o) => o.value)).toEqual([
        '',
        '[=@taken;Y]',
        '[=@taken;YM]',
        '[=@taken;D]',
        '[=Artist]',
        '[=Album]',
        '[=Model]',
      ]);
      insert.value = '[=Artist]';
      insert.dispatchEvent(new Event('change'));
      f.detectChanges();
      expect(gf.options().metaPattern).toBe('x-[=Artist]y');
      expect(field.value).toBe('x-[=Artist]y');
      expect(field.selectionStart).toBe(11);
      expect(insert.value).toBe('');
    });

    it('describes the field with its error', async () => {
      await render();
      await choose('metadata');
      const field = byId<HTMLInputElement>('gf-pattern');
      field.value = '[X]';
      field.dispatchEvent(new Event('input'));
      f.detectChanges();
      const error = el().querySelector(`#${field.getAttribute('aria-describedby')}`)!;
      expect(error.textContent!.trim()).toBe('Unknown placeholder: [X]');
      expect(field.getAttribute('aria-invalid')).toBe('true');
    });

    it('"Try again" reads again and leaves the focus on the pattern field', async () => {
      await render();
      await choose('metadata');
      fail(0, 'metadata_failed');
      await quiet();
      f.detectChanges();
      const button = Array.from(el().querySelectorAll('button')).find(
        (b) => b.textContent!.trim() === 'Try again',
      )!;
      button.focus();
      expect(document.activeElement).toBe(button);
      button.click();
      f.detectChanges();
      expect(button.isConnected).toBe(false);
      expect(document.activeElement).toBe(byId('gf-pattern'));
      await quiet();
      expect(metaJobs()).toHaveLength(2);
    });

    it('ignores an insert that would make the pattern too long', async () => {
      await render();
      await choose('metadata');
      const field = byId<HTMLInputElement>('gf-pattern');
      const insert = byId<HTMLSelectElement>('gf-insert');
      const choosePlaceholder = () => {
        insert.value = '[=Artist]'; // 9 characters
        insert.dispatchEvent(new Event('change'));
        f.detectChanges();
      };
      const long = 'x'.repeat(247);
      field.value = long;
      field.dispatchEvent(new Event('input'));
      f.detectChanges();
      choosePlaceholder();
      expect(gf.options().metaPattern).toBe(long);
      expect(field.value).toBe(long);
      expect(insert.value).toBe('');
      // exactly at the limit it goes in
      field.value = 'x'.repeat(246);
      field.dispatchEvent(new Event('input'));
      f.detectChanges();
      field.setSelectionRange(246, 246);
      choosePlaceholder();
      expect(gf.options().metaPattern).toHaveLength(255);
    });
  });
});
