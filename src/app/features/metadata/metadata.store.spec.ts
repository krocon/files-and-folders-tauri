import { TestBed } from '@angular/core/testing';
import { ActionService } from '../../core/actions/action.service';
import { KeymapApi } from '../../core/actions/keymap-api';
import { Platform } from '../../core/actions/platform';
import { setLanguage } from '../../core/i18n/i18n';
import { JobsApi } from '../../core/jobs/jobs-api';
import { JobState, Summary } from '../../core/jobs/jobs.models';
import { JobsStore } from '../../core/jobs/jobs.store';
import { MetadataApi } from '../../core/metadata/metadata-api';
import { MetaRow, MetaTool } from '../../core/metadata/metadata.models';
import { FakeJobsApi } from '../../../testing/fake-jobs-api';
import { FakeKeymapApi } from '../../../testing/fake-keymap-api';
import {
  EXIFTOOL_MISSING,
  FakeMetadataApi,
  metaRow,
  metaTool,
} from '../../../testing/fake-metadata-api';
import { MetadataMissing } from './metadata-missing';
import { MetadataStore } from './metadata.store';

const flush = () => new Promise((r) => setTimeout(r));

const summary = (patch: Partial<Summary> = {}): Summary => ({
  itemsDone: 0,
  itemsSkipped: 0,
  itemsFailed: 0,
  bytesDone: 0,
  errors: [],
  error: null,
  dirSize: null,
  ...patch,
});

describe('MetadataStore', () => {
  let api: FakeMetadataApi;
  let jobs: FakeJobsApi;
  let store: MetadataStore;
  let got: { paths: string[]; done: number; total: number }[];

  const onRows = (rows: readonly MetaRow[], done: number, total: number) =>
    got.push({ paths: rows.map((r) => r.path), done, total });
  const rows = (id: string, path: string, done: number, total: number) =>
    jobs.emit({ type: 'metadataRows', id, rows: [metaRow(path)], done, total });
  const finish = (id: string, state: JobState = 'done', patch: Partial<Summary> = {}) =>
    jobs.emit({ type: 'finished', id, state, summary: summary(patch) });

  beforeEach(async () => {
    api = new FakeMetadataApi();
    jobs = new FakeJobsApi();
    got = [];
    TestBed.configureTestingModule({
      providers: [
        { provide: MetadataApi, useValue: api },
        { provide: JobsApi, useValue: jobs },
      ],
    });
    await TestBed.inject(JobsStore).init();
    store = TestBed.inject(MetadataStore);
  });

  it('asks for the program only on rescan and keeps the answer', async () => {
    expect(store.tool()).toBeNull();
    expect(api.statusCalls).toBe(0);
    await store.rescan();
    expect(store.tool()).toEqual(metaTool());
    api.statusAnswer = EXIFTOOL_MISSING;
    const again = store.rescan();
    expect(store.searching()).toBe(true);
    expect(store.tool()).toEqual(metaTool()); // the last answer stays while looking again
    await again;
    expect(store.searching()).toBe(false);
    expect(store.tool()?.tool.state).toBe('missing');
  });

  it('drops a stale answer of an earlier rescan', async () => {
    let release!: () => void;
    api.gate = new Promise((r) => (release = r));
    api.statusAnswer = EXIFTOOL_MISSING;
    const old = store.rescan();
    api.gate = null;
    api.statusAnswer = metaTool();
    await store.rescan();
    release();
    await old;
    expect(store.tool()?.tool.state).toBe('ok');
    expect(store.searching()).toBe(false);
  });

  it('shows a failing status request as a program that does not start', async () => {
    api.statusAnswer = { error: { code: 'metadata_failed', message: 'x', path: null } };
    await store.rescan();
    expect(store.tool()?.tool.state).toBe('failed');
  });

  it('starts the job, hands over its rows and resolves when it has finished', async () => {
    const tests = [{ key: 'Model', op: 'exists' as const, value: '' }];
    const load = store.load(['/a.jpg', '/b.jpg'], ['@taken'], tests, onRows);
    let finished = false;
    void load.done.then(() => (finished = true));
    await flush();
    const { id, spec } = jobs.started[0];
    expect(spec).toEqual({
      kind: 'metadata',
      paths: ['/a.jpg', '/b.jpg'],
      keys: ['@taken'],
      tests,
    });
    rows(id, '/a.jpg', 1, 2);
    await flush();
    expect(finished).toBe(false);
    rows(id, '/b.jpg', 2, 2);
    finish(id);
    await load.done;
    expect(got).toEqual([
      { paths: ['/a.jpg'], done: 1, total: 2 },
      { paths: ['/b.jpg'], done: 2, total: 2 },
    ]);
  });

  it('delivers rows that overtake the job id', async () => {
    jobs.beforeResolve = (id) => {
      rows(id, '/a.jpg', 1, 1);
      finish(id);
    };
    await store.load(['/a.jpg'], [], [], onRows).done;
    expect(got).toEqual([{ paths: ['/a.jpg'], done: 1, total: 1 }]);
  });

  it('rejects with the error of a failed job', async () => {
    const load = store.load(['/a.jpg'], [], [], onRows);
    await flush();
    const error = { code: 'metadata_tool_missing' as const, message: 'no', path: null };
    finish(jobs.started[0].id, 'failed', { error });
    await expect(load.done).rejects.toEqual(error);
  });

  it('rejects when Rust refuses the job', async () => {
    jobs.refuse = { code: 'too_many', message: 'too many', path: null };
    const load = store.load(['/a.jpg'], [], [], onRows);
    await expect(load.done).rejects.toMatchObject({ code: 'too_many' });
  });

  it('cancels a running job and hands over nothing any more', async () => {
    const load = store.load(['/a.jpg'], [], [], onRows);
    await flush();
    const { id } = jobs.started[0];
    load.cancel();
    load.cancel();
    expect(jobs.cancelled).toEqual([id]);
    rows(id, '/a.jpg', 1, 1);
    finish(id, 'cancelled');
    await load.done;
    expect(got).toEqual([]);
  });

  it('cancels the job also when it has not started yet', async () => {
    jobs.beforeResolve = (id) => rows(id, '/a.jpg', 1, 1);
    const load = store.load(['/a.jpg'], [], [], onRows);
    load.cancel();
    await flush();
    const { id } = jobs.started[0];
    expect(jobs.cancelled).toEqual([id]);
    finish(id, 'cancelled');
    await load.done;
    expect(got).toEqual([]);
  });

  it('does not cancel a job that has finished', async () => {
    const load = store.load(['/a.jpg'], [], [], onRows);
    await flush();
    finish(jobs.started[0].id);
    await load.done;
    load.cancel();
    expect(jobs.cancelled).toEqual([]);
  });

  it('reads a single file directly', async () => {
    api.records['/a.jpg'] = { state: 'ok', tags: [] };
    expect(await store.readOne('/a.jpg')).toEqual({ state: 'ok', tags: [] });
    expect(api.reads).toEqual(['/a.jpg']);
    expect(jobs.started).toEqual([]);
  });
});

describe('app-metadata-missing', () => {
  afterEach(() => setLanguage('en'));

  function render(tool: MetaTool | null, platform: Platform = 'macos', canInstall = false) {
    TestBed.configureTestingModule({
      providers: [{ provide: KeymapApi, useValue: new FakeKeymapApi() }],
    });
    TestBed.inject(ActionService).platform.set(platform);
    const fixture = TestBed.createComponent(MetadataMissing);
    fixture.componentRef.setInput('tool', tool);
    fixture.componentRef.setInput('canInstall', canInstall);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    const buttons = () => Array.from(el.querySelectorAll('button'));
    const codes = () => Array.from(el.querySelectorAll('code'), (c) => c.textContent?.trim());
    return { fixture, el, buttons, codes };
  }

  it('shows nothing when ExifTool is there', () => {
    expect(render(metaTool()).el.textContent?.trim()).toBe('');
  });

  it('says that it is looking while the state is unknown', () => {
    const { el, buttons } = render(null);
    expect(el.querySelector('[role="status"]')?.textContent).toContain('Looking for ExifTool');
    expect(buttons()).toEqual([]);
  });

  it('gives the macOS help as text, with "Search again"', () => {
    const { fixture, el, buttons, codes } = render(EXIFTOOL_MISSING);
    expect(el.textContent).toContain('ExifTool is not installed.');
    expect(el.textContent).toContain('exiftool.org');
    expect(el.textContent).toContain('Settings');
    expect(codes()).toEqual(['brew install exiftool']);
    expect(el.querySelector('a')).toBeNull();
    let rescans = 0;
    fixture.componentInstance.rescan.subscribe(() => rescans++);
    expect(buttons().map((b) => b.textContent?.trim())).toEqual(['Search again']);
    buttons()[0].click();
    expect(rescans).toBe(1);
  });

  it('gives only the Windows help, with the rename note', () => {
    const { el, codes } = render(EXIFTOOL_MISSING, 'windows');
    expect(codes()).toEqual(['exiftool(-k).exe', 'exiftool.exe']);
    expect(el.textContent).not.toContain('brew');
    expect(el.textContent).not.toContain('apt');
  });

  it('gives only the Linux commands', () => {
    const { el, codes } = render(EXIFTOOL_MISSING, 'linux');
    expect(codes()).toEqual([
      'sudo apt install libimage-exiftool-perl',
      'sudo dnf install perl-Image-ExifTool',
    ]);
    expect(el.textContent).not.toContain('brew');
  });

  it('offers the installation only when the host can, as the rightmost button', () => {
    const { fixture, buttons } = render(EXIFTOOL_MISSING, 'macos', true);
    let installs = 0;
    fixture.componentInstance.install.subscribe(() => installs++);
    expect(buttons().map((b) => b.textContent?.trim())).toEqual([
      'Search again',
      'Install with Homebrew',
    ]);
    buttons()[1].click();
    expect(installs).toBe(1);
  });

  it('names the found and the needed version when it is too old', () => {
    const old = metaTool({ state: 'tooOld', version: '12.30' });
    const { el, codes, buttons } = render(old, 'macos', true);
    expect(el.textContent).toContain('ExifTool is too old (found 12.30, needed 12.38).');
    expect(codes()).toEqual(['brew upgrade exiftool']);
    expect(buttons()).toHaveLength(1); // the app updates nothing
  });

  it('says that it could not be started, with the configured path', () => {
    const failed = metaTool({ state: 'failed', path: '/x/<b>exiftool', configured: true });
    const { el, codes } = render(failed, 'macos', true);
    expect(el.textContent).toContain('ExifTool could not be started.');
    expect(codes()).toEqual(['/x/<b>exiftool']);
    expect(el.querySelector('b')).toBeNull();
  });

  it('shows the path of a program that does not start, also a found one', () => {
    const failed = metaTool({ state: 'failed', path: '/usr/bin/exiftool', configured: false });
    expect(render(failed).codes()).toEqual(['/usr/bin/exiftool']);
  });

  it('keeps the focused button and one status element while it searches again', async () => {
    const { fixture, el, buttons } = render(EXIFTOOL_MISSING, 'macos', true);
    document.body.appendChild(el);
    const status = el.querySelector('[role="status"]');
    expect(status?.textContent).toContain('ExifTool is not installed.');
    let rescans = 0;
    let installs = 0;
    fixture.componentInstance.rescan.subscribe(() => rescans++);
    fixture.componentInstance.install.subscribe(() => installs++);
    const [again, install] = buttons();
    again.focus();
    again.click();
    fixture.componentRef.setInput('searching', true);
    await fixture.whenStable();
    expect(document.activeElement).toBe(again);
    expect(again.getAttribute('aria-disabled')).toBe('true');
    expect(again.disabled).toBe(false);
    expect(el.querySelector('[role="status"]')).toBe(status);
    expect(status?.textContent).toContain('Looking for ExifTool');
    again.click();
    install.click();
    expect([rescans, installs]).toEqual([1, 0]);

    fixture.componentRef.setInput('tool', metaTool({ state: 'missing', path: null }));
    fixture.componentRef.setInput('searching', false);
    await fixture.whenStable();
    expect(document.activeElement).toBe(again);
    expect(again.hasAttribute('aria-disabled')).toBe(false);
    expect(status?.textContent).toContain('ExifTool is not installed.');
    el.remove();
  });

  it('keeps the focus inside and says so when the new search finds ExifTool', async () => {
    const { fixture, el, buttons } = render(EXIFTOOL_MISSING);
    document.body.appendChild(el);
    const status = el.querySelector<HTMLElement>('[role="status"]');
    buttons()[0].focus();
    buttons()[0].click();
    fixture.componentRef.setInput('searching', true);
    await fixture.whenStable();
    fixture.componentRef.setInput('tool', metaTool());
    fixture.componentRef.setInput('searching', false);
    await fixture.whenStable();
    expect(buttons()).toEqual([]);
    expect(el.querySelector('[role="status"]')).toBe(status);
    expect(status?.textContent).toContain('ExifTool found.');
    expect(document.activeElement).toBe(status);
    el.remove();
  });

  it('follows the language', () => {
    setLanguage('de');
    expect(render(EXIFTOOL_MISSING).el.textContent).toContain('ExifTool ist nicht installiert.');
  });
});
