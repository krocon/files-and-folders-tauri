import { Component, input } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { KeymapApi } from '../../core/actions/keymap-api';
import { FsApi } from '../../core/fs/fs-api';
import { FS_ERROR_TEXTS } from '../../core/fs/fs-error-texts';
import { JobsApi } from '../../core/jobs/jobs-api';
import { JobsStore } from '../../core/jobs/jobs.store';
import { RenameApi } from '../../core/rename/rename-api';
import { SessionApi } from '../../core/session/session-api';
import { DialogService } from '../../shared/dialog/dialog.service';
import { FakeJobsApi } from '../../../testing/fake-jobs-api';
import { FakeKeymapApi } from '../../../testing/fake-keymap-api';
import { FakeRenameApi } from '../../../testing/fake-rename-api';
import { FakeSessionApi } from '../../../testing/fake-session-api';
import { FakeFsApi } from '../../../testing/fs-fixtures';
import { MultiRenameDialog } from './multirename-dialog';
import { MultiRenameStore } from './multirename.store';
import { PreviewRow } from './multirename-logic';
import { PreviewTable } from './preview-table';
import { MetadataApi } from '../../core/metadata/metadata-api';
import { MetaTag } from '../../core/metadata/metadata.models';
import { EXIFTOOL_MISSING, FakeMetadataApi, metaTool } from '../../../testing/fake-metadata-api';

/** The GuiExpert Table needs a layout (ResizeObserver) – jsdom has none. */
@Component({ selector: 'app-mr-preview-table', template: '{{ rows().length }} rows' })
class StubPreviewTable {
  readonly rows = input.required<readonly PreviewRow[]>();
  readonly filter = input<string>('all');
}

const flush = () => new Promise((r) => setTimeout(r));

describe('multi-rename dialog', () => {
  let jobsApi: FakeJobsApi;
  let mr: MultiRenameStore;
  let metaApi: FakeMetadataApi;

  beforeEach(async () => {
    jobsApi = new FakeJobsApi();
    metaApi = new FakeMetadataApi();
    TestBed.configureTestingModule({
      providers: [
        { provide: FsApi, useValue: new FakeFsApi() },
        { provide: JobsApi, useValue: jobsApi },
        { provide: RenameApi, useValue: new FakeRenameApi() },
        { provide: MetadataApi, useValue: metaApi },
        { provide: SessionApi, useValue: new FakeSessionApi() },
        { provide: KeymapApi, useValue: new FakeKeymapApi() },
      ],
    });
    TestBed.overrideComponent(MultiRenameDialog, {
      remove: { imports: [PreviewTable] },
      add: { imports: [StubPreviewTable] },
    });
    mr = TestBed.inject(MultiRenameStore);
    await TestBed.inject(JobsStore).init();
    const parents: [string, string, string] = ['src', '', ''];
    mr.request.set({
      side: 'left',
      folder: '/src',
      sources: [
        {
          path: '/src/Sebastian Fitzek - Das Joshua-Profil.epub',
          name: 'Sebastian Fitzek - Das Joshua-Profil.epub',
          isDir: false,
          modifiedMs: null,
          parents,
        },
        { path: '/src/b.txt', name: 'b.txt', isDir: false, modifiedMs: null, parents },
      ],
    });
    TestBed.inject(DialogService).show('multi-rename');
  });

  afterEach(() => mr.close());

  async function render() {
    const fixture = TestBed.createComponent(MultiRenameDialog);
    document.body.appendChild(fixture.nativeElement); // focus needs a connected element
    fixture.detectChanges();
    await fixture.whenStable();
    return { fixture, el: fixture.nativeElement as HTMLElement };
  }

  function type(input: HTMLInputElement, value: string) {
    input.value = value;
    input.dispatchEvent(new Event('input'));
  }

  it('shows an invalid range at the pattern field and blocks renaming', async () => {
    const { fixture, el } = await render();
    const pattern = el.querySelector<HTMLInputElement>('input[data-autofocus]')!;
    type(pattern, '[N5-2]');
    fixture.detectChanges();
    expect(pattern.getAttribute('aria-invalid')).toBe('true');
    expect(el.querySelector('#fnf-mr-pattern-error')?.textContent).toContain('range');
    expect(el.querySelector<HTMLButtonElement>('.btn.primary')!.disabled).toBe(true);
  });

  it('an error is the text of the catalogue, without the message of Rust', async () => {
    const { fixture, el } = await render();
    mr.runError.set({ code: 'invalid_path', message: 'Nothing selected', path: null });
    fixture.detectChanges();
    const alerts = [...el.querySelectorAll('[role="alert"]')].map((e) => e.textContent!.trim());
    expect(alerts).toContain(FS_ERROR_TEXTS.invalid_path);
  });

  it('inserts a token at the caret', async () => {
    const { el } = await render();
    const pattern = el.querySelector<HTMLInputElement>('input[data-autofocus]')!;
    pattern.setSelectionRange(3, 3);
    const counter = [...el.querySelectorAll<HTMLButtonElement>('.token')].find(
      (b) => b.textContent?.trim() === '[C]',
    )!;
    counter.click();
    expect(mr.rules().pattern).toBe('[N][C].[E]');
  });

  it('a macro fills its row and switches replacing on; Ctrl+Enter renames', async () => {
    const { fixture, el } = await render();
    const select = el.querySelectorAll<HTMLSelectElement>('select.macros')[0];
    select.value = '2'; // first last - title
    select.dispatchEvent(new Event('change'));
    fixture.detectChanges();
    expect(mr.rules().replaceEnabled).toBe(true);
    expect(mr.rules().replacements[0].regex).toBe(true);
    expect(mr.items()![0].newName).toBe('Fitzek, Sebastian - Das Joshua-Profil.epub');
    await mr.checkNow();
    fixture.detectChanges();
    expect(el.querySelector('.summary')?.textContent).toContain(
      '1 to rename · 1 unchanged · 0 errors',
    );
    const confirm = el.querySelector<HTMLButtonElement>('[data-testid="mr-confirm"]')!;
    expect(confirm.textContent?.trim()).toBe('Rename (1)');
    expect(confirm.disabled).toBe(false);
    el.querySelector('.mr')!.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Enter', ctrlKey: true, bubbles: true }),
    );
    await flush();
    expect(jobsApi.started[0].spec.kind).toBe('rename');
  });

  it('enables Rename (N) with the count of valid files when some rows have errors', async () => {
    const renameApi = TestBed.inject(RenameApi) as FakeRenameApi;
    renameApi.existing = new Set(['b-x.txt']);
    const parents: [string, string, string] = ['src', '', ''];
    mr.request.set({
      side: 'left',
      folder: '/src',
      sources: [
        { path: '/src/a.txt', name: 'a.txt', isDir: false, modifiedMs: null, parents },
        { path: '/src/b.txt', name: 'b.txt', isDir: false, modifiedMs: null, parents },
        { path: '/src/c.txt', name: 'c.txt', isDir: false, modifiedMs: null, parents },
      ],
    });
    const { fixture, el } = await render();
    const confirm = el.querySelector<HTMLButtonElement>('[data-testid="mr-confirm"]')!;
    expect(confirm.textContent?.trim()).toBe('Rename');
    expect(confirm.disabled).toBe(true);

    mr.update({ pattern: '[N]-x.[E]' });
    await mr.checkNow();
    fixture.detectChanges();
    expect(el.querySelector('.summary')?.textContent).toContain(
      '2 to rename · 0 unchanged · 1 errors',
    );
    expect(confirm.textContent?.trim()).toBe('Rename (2)');
    expect(confirm.disabled).toBe(false);
    confirm.click();
    await flush();
    expect(jobsApi.started[0].spec).toEqual({
      kind: 'rename',
      items: [
        { path: '/src/a.txt', newName: 'a-x.txt' },
        { path: '/src/c.txt', newName: 'c-x.txt' },
      ],
    });
  });

  describe('metadata (design 083)', () => {
    const tag = (group1: string, name: string, text: string, binary = false): MetaTag => ({
      group0: group1,
      group1,
      name,
      text,
      raw: null,
      binary,
      truncated: false,
    });

    async function settle(fixture: { detectChanges(): void; whenStable(): Promise<unknown> }) {
      await flush();
      fixture.detectChanges();
      await fixture.whenStable();
    }

    const metaSelect = (el: HTMLElement) =>
      el.querySelector<HTMLSelectElement>('select[data-testid="mr-meta"]')!;

    function choose(select: HTMLSelectElement, value: string) {
      select.value = value;
      select.dispatchEvent(new Event('change'));
    }

    it('shows the rows for missing values and the counter only with a placeholder', async () => {
      const { fixture, el } = await render();
      expect(el.querySelector('.meta')).toBeNull();
      expect(metaApi.statusCalls).toBe(0);

      choose(metaSelect(el), '[=Artist]');
      await settle(fixture);
      expect(mr.rules().pattern).toContain('[=Artist]');
      expect(metaSelect(el).value).toBe('');
      expect(el.querySelectorAll('.meta input[type="radio"]')).toHaveLength(3);
      expect(el.querySelector('.meta select[data-testid="mr-counter-by"]')).not.toBeNull();
      expect(el.querySelector('app-metadata-missing')).not.toBeNull();
      expect(el.querySelector('.meta [aria-live="polite"]')).not.toBeNull();

      const text = el.querySelector<HTMLInputElement>('.meta input[type="text"]')!;
      expect(text.disabled).toBe(true);
      el.querySelectorAll<HTMLInputElement>('.meta input[type="radio"]')[2].click();
      await settle(fixture);
      expect(mr.rules().missing).toBe('text');
      expect(text.disabled).toBe(false);
      type(text, 'unknown');
      expect(mr.rules().missingText).toBe('unknown');
      choose(el.querySelector<HTMLSelectElement>('[data-testid="mr-counter-by"]')!, 'taken');
      expect(mr.rules().counterBy).toBe('taken');
    });

    it('keeps the hint in the dialog when ExifTool is there', async () => {
      metaApi.statusAnswer = EXIFTOOL_MISSING;
      mr.update({ pattern: '[=Artist].[E]' });
      const { fixture, el } = await render();
      await settle(fixture);
      expect(el.querySelector('app-metadata-missing .missing')).not.toBeNull();
      expect(el.querySelector('.install')).toBeNull();
      metaApi.statusAnswer = metaTool();
      el.querySelector<HTMLButtonElement>('app-metadata-missing .rescan')!.click();
      await settle(fixture);
      expect(el.querySelector('app-metadata-missing')).not.toBeNull();
      expect(el.querySelector('app-metadata-missing .missing')).toBeNull();
    });

    it('installs ExifTool from the hint', async () => {
      metaApi.statusAnswer = { ...EXIFTOOL_MISSING, canInstall: true };
      mr.update({ pattern: '[=Artist].[E]' });
      const { fixture, el } = await render();
      await settle(fixture);
      el.querySelector<HTMLButtonElement>('app-metadata-missing .install')!.click();
      await settle(fixture);
      expect(jobsApi.started.map((j) => j.spec)).toEqual([{ kind: 'metadataInstall' }]);
      expect(el.textContent).toContain('Installing ExifTool…');
    });

    it('a template sets the pattern and the counter order', async () => {
      const { fixture, el } = await render();
      choose(metaSelect(el), 'preset:photos');
      await settle(fixture);
      expect(mr.rules()).toMatchObject({ pattern: '[=@taken]_[C].[E]', counterBy: 'taken' });
      choose(metaSelect(el), 'preset:trackTitle');
      expect(mr.rules()).toMatchObject({ pattern: '[=@track] - [=Title].[E]', counterBy: 'list' });
    });

    it('offers the tags of the first file, read on the first focus of the menu', async () => {
      metaApi.records = {
        '/src/Sebastian Fitzek - Das Joshua-Profil.epub': {
          state: 'ok',
          tags: [
            tag('System', 'FileName', 'x'),
            tag('PDF', 'Title', 'A very long title that goes on and on and on'),
            tag('XMP-dc', 'Title', 'Other'),
            tag('PDF', 'Thumb', '', true),
          ],
        },
      };
      const { fixture, el } = await render();
      expect(metaApi.reads).toHaveLength(0);
      metaSelect(el).dispatchEvent(new Event('focus'));
      await settle(fixture);
      metaSelect(el).dispatchEvent(new Event('focus'));
      await settle(fixture);
      expect(metaApi.reads).toHaveLength(1);
      const group = el.querySelector('optgroup[data-testid="mr-meta-file"]')!;
      expect(
        [...group.querySelectorAll('option')].map((o) => [o.value, o.textContent?.trim()]),
      ).toEqual([
        ['[=Title]', 'PDF:Title — A very long title that goes o…'],
        ['[=XMP-dc:Title]', 'XMP-dc:Title — Other'],
      ]);
    });

    it('reads no file when ExifTool is missing', async () => {
      metaApi.statusAnswer = EXIFTOOL_MISSING;
      const { fixture, el } = await render();
      metaSelect(el).dispatchEvent(new Event('focus'));
      await settle(fixture);
      expect(metaApi.reads).toHaveLength(0);
    });

    it('a failed load offers "try again" and keeps the focus in the dialog', async () => {
      mr.update({ pattern: '[=Artist].[E]' });
      const { fixture, el } = await render();
      const wait = async () => {
        await new Promise((r) => setTimeout(r, 300));
        await settle(fixture);
      };
      await wait();
      expect(el.querySelector('.meta .retry')).toBeNull();
      jobsApi.emit({
        type: 'finished',
        id: jobsApi.started[0].id,
        state: 'failed',
        summary: {
          itemsDone: 0,
          itemsSkipped: 0,
          itemsFailed: 0,
          bytesDone: 0,
          errors: [],
          error: { code: 'metadata_failed', message: 'boom', path: null },
          dirSize: null,
        },
      });
      await settle(fixture);
      expect(el.querySelector('.summary')?.textContent).not.toContain('checking');
      const retry = el.querySelector<HTMLButtonElement>('.meta .retry')!;
      retry.focus();
      retry.click();
      await wait();
      expect(jobsApi.started).toHaveLength(2);
      expect(el.querySelector('.meta .retry')).toBeNull();
      expect(document.activeElement).not.toBe(document.body);
    });

    it('offers "try again" for an unreadable file, not for too many files', async () => {
      mr.update({ pattern: '[=Artist].[E]' });
      const { fixture, el } = await render();
      const wait = async () => {
        await new Promise((r) => setTimeout(r, 300));
        await settle(fixture);
      };
      await wait();
      const rows = mr
        .request()!
        .sources.map((s) => ({ path: s.path, state: 'unreadable' as const }))
        .map((r) => ({ ...r, values: [null], matches: [] }));
      const id = jobsApi.started[0].id;
      jobsApi.emit({ type: 'metadataRows', id, rows, done: rows.length, total: rows.length });
      await settle(fixture);
      jobsApi.refuse = { code: 'too_many', message: 'Too many files', path: null };
      el.querySelector<HTMLButtonElement>('.meta .retry')!.click();
      await wait();
      expect(el.querySelector('.meta .meta-error')?.textContent?.trim()).toBe(
        FS_ERROR_TEXTS.too_many,
      );
      expect(el.querySelector('.meta .retry')).toBeNull();
    });

    it('shows the progress', async () => {
      mr.update({ pattern: '[=Artist].[E]' });
      const { fixture, el } = await render();
      await new Promise((r) => setTimeout(r, 300));
      await settle(fixture);
      expect(el.querySelector('.meta [aria-live="polite"]')?.textContent).toContain(
        'Metadata: 0 of 2 read',
      );
    });
  });
});
