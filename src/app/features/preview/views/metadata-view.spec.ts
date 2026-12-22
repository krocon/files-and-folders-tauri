import { Component, input, output } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { JobsApi } from '../../../core/jobs/jobs-api';
import { KeymapApi } from '../../../core/actions/keymap-api';
import { MetadataApi } from '../../../core/metadata/metadata-api';
import { MetaRecord, MetaTag } from '../../../core/metadata/metadata.models';
import { ClipboardApi } from '../../../core/os/clipboard';
import { PreviewGrid } from '../../../shared/preview-grid/preview-grid';
import { FakeJobsApi } from '../../../../testing/fake-jobs-api';
import { FakeKeymapApi } from '../../../../testing/fake-keymap-api';
import { EXIFTOOL_MISSING, FakeMetadataApi, metaTool } from '../../../../testing/fake-metadata-api';
import { MetadataView } from './metadata-view';

/** The GuiExpert Table needs a layout (ResizeObserver) – jsdom has none. */
@Component({ selector: 'app-preview-grid', template: '{{ rows().length }} rows' })
class StubGrid {
  readonly rows = input.required<readonly { tag: string; value: string }[]>();
  readonly columns = input<unknown>();
  readonly activeIndex = input(-1);
  readonly labelledBy = input<string | null>(null);
  readonly rowClick = output<{ index: number }>();
}

const flush = () => new Promise((r) => setTimeout(r));
/** Longer than the quiet the view waits after a new path (300 ms). */
const rest = () => new Promise((r) => setTimeout(r, 350));
const tag = (name: string, text: string, patch: Partial<MetaTag> = {}): MetaTag => ({
  group0: 'EXIF',
  group1: 'IFD0',
  name,
  text,
  raw: null,
  binary: false,
  truncated: false,
  ...patch,
});
const RECORD: MetaRecord = {
  state: 'ok',
  tags: [
    tag('Model', 'X-T5'),
    tag('Artist', '<img src=x onerror="alert(1)">'),
    tag('FileName', 'a.jpg', { group1: 'System' }),
  ],
};

describe('metadata view (design 083 E-m)', () => {
  let api: FakeMetadataApi;
  let copied: string[];
  let jobsApi: FakeJobsApi;
  let fixture: ComponentFixture<MetadataView>;
  let el: HTMLElement;

  beforeEach(() => {
    api = new FakeMetadataApi();
    api.records['/a.jpg'] = RECORD;
    copied = [];
    jobsApi = new FakeJobsApi();
    TestBed.configureTestingModule({
      providers: [
        { provide: MetadataApi, useValue: api },
        { provide: JobsApi, useValue: jobsApi },
        { provide: KeymapApi, useValue: new FakeKeymapApi() },
        {
          provide: ClipboardApi,
          useValue: { writeText: async (text: string) => void copied.push(text) },
        },
      ],
    });
    TestBed.overrideComponent(MetadataView, {
      remove: { imports: [PreviewGrid] },
      add: { imports: [StubGrid] },
    });
  });

  async function settle(): Promise<void> {
    for (let i = 0; i < 3; i++) {
      fixture.detectChanges();
      await flush();
    }
    fixture.detectChanges();
  }

  async function show(path: string | null): Promise<void> {
    fixture = TestBed.createComponent(MetadataView);
    el = fixture.nativeElement as HTMLElement;
    document.body.appendChild(el);
    fixture.componentRef.setInput('path', path);
    fixture.componentRef.setInput('slot', 'quick');
    await settle();
  }

  afterEach(() => el.remove());

  /** A new path, after the quiet the view waits for. */
  async function change(path: string | null): Promise<void> {
    fixture.componentRef.setInput('path', path);
    fixture.detectChanges();
    await rest();
    await settle();
  }

  const grid = () => el.querySelector<HTMLElement>('.grid')!;
  const stub = () => fixture.debugElement.query((d) => d.componentInstance instanceof StubGrid);
  const rows = () => (stub().componentInstance as StubGrid).rows();
  const active = () => (stub().componentInstance as StubGrid).activeIndex();
  const button = (cls: string) => el.querySelector<HTMLButtonElement>(`button.${cls}`)!;
  const key = async (k: string) => {
    const evt = new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true });
    grid().dispatchEvent(evt);
    await settle();
    return evt;
  };

  it('asks for the tool once and reads the file', async () => {
    await show('/a.jpg');
    expect(api.statusCalls).toBe(1);
    expect(api.reads).toEqual(['/a.jpg']);
    expect(api.slots).toEqual(['quick']);
    expect(rows().map((r) => r.tag)).toEqual(['Model', 'Artist', 'FileName']);
    expect(el.querySelector('img')).toBeNull();
  });

  it('shows the hint instead of the table without ExifTool and loads after "Search again"', async () => {
    api.statusAnswer = EXIFTOOL_MISSING;
    await show('/a.jpg');
    expect(el.querySelector('app-metadata-missing .missing')).not.toBeNull();
    expect(el.querySelector('.grid')).toBeNull();
    expect(api.reads).toEqual([]);
    api.statusAnswer = metaTool();
    button('rescan').click();
    await settle();
    expect(el.querySelector('app-metadata-missing')).not.toBeNull();
    expect(el.querySelector('app-metadata-missing .missing')).toBeNull();
    expect(api.reads).toEqual(['/a.jpg']);
  });

  it('looks for ExifTool again when it is created and it was not usable', async () => {
    api.statusAnswer = EXIFTOOL_MISSING;
    await show('/a.jpg');
    await change('/b.jpg');
    expect(api.statusCalls).toBe(1);
    fixture.destroy();
    // the path was set in the settings meanwhile
    api.statusAnswer = metaTool();
    await show('/a.jpg');
    expect(api.statusCalls).toBe(2);
    expect(api.reads).toEqual(['/a.jpg']);
    fixture.destroy();
    await show('/a.jpg');
    expect(api.statusCalls).toBe(2);
  });

  it('installs ExifTool from the hint', async () => {
    api.statusAnswer = { ...EXIFTOOL_MISSING, canInstall: true };
    await show('/a.jpg');
    button('install').click();
    await settle();
    expect(jobsApi.started.map((j) => j.spec)).toEqual([{ kind: 'metadataInstall' }]);
    expect(el.textContent).toContain('Installing ExifTool…');
  });

  it('says when there is nothing, it cannot be read or it is not available', async () => {
    api.records['/none'] = { state: 'ok', tags: [] };
    await show('/none');
    expect(grid().textContent).toContain('This file has no metadata.');
    await change('/broken');
    expect(grid().textContent).toContain('The metadata of this file could not be read.');
    for (const code of ['metadata_unsupported', 'remote_unsupported']) {
      api.read = () => Promise.reject({ code, message: 'x', path: null });
      await change(`/${code}`);
      expect(grid().textContent).toContain('Metadata is not available here.');
    }
    api.read = () => Promise.reject({ code: 'permission_denied', message: 'x', path: null });
    await change('/locked');
    expect(grid().textContent).toContain('Access denied');
    await change(null);
    expect(el.textContent).toContain('Metadata is not available here.');
  });

  it('drops a stale answer', async () => {
    const answers = new Map<string, (r: MetaRecord) => void>();
    api.read = (path) => new Promise((resolve) => answers.set(path, resolve));
    await show('/a.jpg');
    await change('/b.jpg');
    answers.get('/b.jpg')!({ state: 'ok', tags: [tag('Title', 'new')] });
    await settle();
    answers.get('/a.jpg')!(RECORD);
    await settle();
    expect(rows().map((r) => r.value)).toEqual(['new']);
  });

  it('reads the first path at once, a later one only after 300 ms of quiet', async () => {
    api.records['/c'] = { state: 'ok', tags: [tag('Title', 'c')] };
    await show('/a.jpg');
    expect(api.reads).toEqual(['/a.jpg']);
    for (const path of ['/b', '/c']) {
      fixture.componentRef.setInput('path', path);
      await settle();
    }
    expect(api.reads).toEqual(['/a.jpg']);
    await rest();
    await settle();
    expect(api.reads).toEqual(['/a.jpg', '/c']);
    expect(rows().map((r) => r.value)).toEqual(['c']);
  });

  it('shows nothing of the old file once the path changed, and copies nothing', async () => {
    await show('/a.jpg');
    fixture.componentRef.setInput('path', '/b.jpg');
    fixture.detectChanges();
    expect(el.querySelector('app-preview-grid')).toBeNull();
    expect(grid().textContent).toContain('Loading');
    for (const cls of ['copy-value', 'copy-placeholder']) {
      expect(button(cls).getAttribute('aria-disabled')).toBe('true');
      button(cls).click();
    }
    await settle();
    expect(copied).toEqual([]);
  });

  it('cancels a waiting read when it goes away', async () => {
    await show('/a.jpg');
    fixture.componentRef.setInput('path', '/b.jpg');
    await settle();
    fixture.destroy();
    await rest();
    expect(api.reads).toEqual(['/a.jpg']);
  });

  it('moves the active row with the arrows, Home and End; a click selects', async () => {
    await show('/a.jpg');
    expect(active()).toBe(0);
    expect((await key('ArrowDown')).defaultPrevented).toBe(true);
    expect(active()).toBe(1);
    await key('End');
    await key('ArrowDown');
    expect(active()).toBe(2);
    await key('Home');
    await key('ArrowUp');
    expect(active()).toBe(0);
    (stub().componentInstance as StubGrid).rowClick.emit({ index: 2 });
    await settle();
    expect(active()).toBe(2);
    expect(document.activeElement).toBe(grid());
  });

  it('filters, sorts and copies the active row', async () => {
    await show('/a.jpg');
    button('copy-value').click();
    button('copy-placeholder').click();
    await settle();
    expect(copied).toEqual(['X-T5', '[=Model]']);

    button('order').click();
    await settle();
    expect(rows().map((r) => r.tag)).toEqual(['Artist', 'FileName', 'Model']);
    expect(active()).toBe(2); // the selected row stays selected

    const filter = el.querySelector<HTMLInputElement>('input[type="search"]')!;
    filter.value = 'filename';
    filter.dispatchEvent(new Event('input'));
    await settle();
    expect(rows().map((r) => r.tag)).toEqual(['FileName']);
    // a barred group has no placeholder
    expect(button('copy-placeholder').getAttribute('aria-disabled')).toBe('true');
    button('copy-placeholder').click();
    button('copy-value').click();
    await settle();
    expect(copied).toEqual(['X-T5', '[=Model]', 'a.jpg']);
  });
});
