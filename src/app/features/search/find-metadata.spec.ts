import { ComponentFixture, TestBed } from '@angular/core/testing';
import { KeymapApi } from '../../core/actions/keymap-api';
import { FsApi } from '../../core/fs/fs-api';
import { JobsApi } from '../../core/jobs/jobs-api';
import { JobsStore } from '../../core/jobs/jobs.store';
import { MetadataApi } from '../../core/metadata/metadata-api';
import { SessionApi } from '../../core/session/session-api';
import { SettingsApi } from '../../core/settings/settings-api';
import { FakeJobsApi } from '../../../testing/fake-jobs-api';
import { FakeKeymapApi } from '../../../testing/fake-keymap-api';
import { EXIFTOOL_MISSING, FakeMetadataApi, metaTool } from '../../../testing/fake-metadata-api';
import { FakeSessionApi } from '../../../testing/fake-session-api';
import { FakeSettingsApi } from '../../../testing/fake-settings-api';
import { FakeFsApi } from '../../../testing/fs-fixtures';
import { FileBrowserStore } from '../browser/file-browser.store';
import { WorkspaceStore } from '../workspace/workspace.store';
import { FindDialog } from './find-dialog';
import { DEFAULT_FORM } from './find-form';
import { FindStore } from './find.store';
import { SEARCH_TEXTS } from './search-texts';

const wait = () => new Promise((r) => setTimeout(r, 0));

describe('find dialog – metadata section (design 083)', () => {
  let jobsApi: FakeJobsApi;
  let metaApi: FakeMetadataApi;
  let find: FindStore;
  let fixture: ComponentFixture<FindDialog>;
  let el: HTMLElement;

  beforeEach(async () => {
    jobsApi = new FakeJobsApi();
    metaApi = new FakeMetadataApi();
    const fsApi = new FakeFsApi();
    fsApi.handler = (path?: string) =>
      Promise.resolve({
        path: path ?? '/r',
        parent: '/',
        segments: [{ name: 'r', path: path ?? '/r' }],
        entries: [],
        unreadableEntries: 0,
      });
    TestBed.configureTestingModule({
      providers: [
        { provide: JobsApi, useValue: jobsApi },
        { provide: FsApi, useValue: fsApi },
        { provide: SessionApi, useValue: new FakeSessionApi() },
        { provide: SettingsApi, useValue: new FakeSettingsApi() },
        { provide: KeymapApi, useValue: new FakeKeymapApi() },
        { provide: MetadataApi, useValue: metaApi },
      ],
    });
    await TestBed.inject(JobsStore).init();
    const left = TestBed.runInInjectionContext(() => new FileBrowserStore());
    TestBed.inject(WorkspaceStore).registerPanel('left', {
      store: left,
      controller: () => undefined,
    });
    await left.load('/r');
    find = TestBed.inject(FindStore);
    fixture = TestBed.createComponent(FindDialog);
    el = fixture.nativeElement as HTMLElement;
  });

  async function settle(): Promise<void> {
    for (let i = 0; i < 3; i++) {
      fixture.detectChanges();
      await wait();
    }
    fixture.detectChanges();
  }

  async function open(): Promise<void> {
    find.open();
    await settle();
  }

  const section = () => el.querySelector<HTMLDetailsElement>('details.meta')!;
  const inputs = () => [...section().querySelectorAll<HTMLInputElement>('input.meta-key')];
  const searches = () => jobsApi.started.filter((j) => j.spec.kind === 'search');
  const sectionError = () => section().querySelector('.meta-blocked')?.textContent?.trim() ?? '';

  async function toggle(): Promise<void> {
    section().querySelector('summary')!.click();
    await settle();
  }

  it('is closed and asks for ExifTool only when opened, once per dialog', async () => {
    await open();
    expect(section().open).toBe(false);
    expect(metaApi.statusCalls).toBe(0);
    await toggle();
    expect(section().open).toBe(true);
    expect(metaApi.statusCalls).toBe(1);
    await toggle();
    await toggle();
    expect(metaApi.statusCalls).toBe(1);
    find.close();
    await open();
    expect(section().open).toBe(false);
    await toggle();
    expect(metaApi.statusCalls).toBe(2);
  });

  it('has three rows with the common tags; no value field for exists and missing', async () => {
    await open();
    await toggle();
    expect(inputs()).toHaveLength(3);
    const list = el.querySelector(`datalist#${inputs()[0].getAttribute('list')}`)!;
    expect([...list.querySelectorAll('option')].map((o) => o.value)).toContain('@taken');
    expect(section().querySelector('input.meta-value')).toBeNull();
    find.update({ meta2Op: 'equals' });
    await settle();
    expect(section().querySelectorAll('input.meta-value')).toHaveLength(1);
  });

  it('opens with a restored condition, asks at once and searches with it', async () => {
    find.form.set({ ...DEFAULT_FORM, meta1Key: 'Model' });
    await open();
    expect(section().open).toBe(true);
    expect(metaApi.statusCalls).toBe(1);
    await find.run();
    expect(searches()[0].spec).toMatchObject({
      criteria: { metadata: [{ key: 'Model', op: 'exists', value: '' }] },
    });
  });

  it('without ExifTool the rows are off, the hint explains and a condition blocks the search', async () => {
    metaApi.statusAnswer = EXIFTOOL_MISSING;
    find.form.set({ ...DEFAULT_FORM, meta1Key: 'Model' });
    await open();
    expect(inputs().every((i) => i.disabled)).toBe(true);
    expect([...section().querySelectorAll('select')].every((s) => s.disabled)).toBe(true);
    expect(section().querySelector('app-metadata-missing .missing')).not.toBeNull();
    await find.run();
    await settle();
    expect(searches()).toHaveLength(0);
    expect(find.request()).not.toBeNull();
    expect(sectionError()).toBe(SEARCH_TEXTS.metaBlocked);
    // found after all: the hint asks again, the search runs
    metaApi.statusAnswer = metaTool();
    section().querySelector<HTMLButtonElement>('app-metadata-missing .rescan')!.click();
    await settle();
    expect(inputs().every((i) => !i.disabled)).toBe(true);
    expect(sectionError()).toBe('');
    await find.run();
    expect(searches()).toHaveLength(1);
  });

  it('the disabled conditions can be removed, then the search runs', async () => {
    metaApi.statusAnswer = EXIFTOOL_MISSING;
    find.form.set({ ...DEFAULT_FORM, meta1Key: 'Model' });
    await open();
    section().querySelector<HTMLButtonElement>('button.meta-clear')!.click();
    await settle();
    expect(find.form()).toEqual(DEFAULT_FORM);
    await find.run();
    expect(searches()).toHaveLength(1);
  });

  it('waits for the answer before it starts, and not at all without conditions', async () => {
    let answer!: () => void;
    metaApi.gate = new Promise<void>((r) => (answer = r));
    metaApi.statusAnswer = EXIFTOOL_MISSING;
    find.form.set({ ...DEFAULT_FORM, meta1Key: 'Model' });
    find.open();
    const running = find.run();
    await wait();
    expect(searches()).toHaveLength(0);
    answer();
    await running;
    expect(searches()).toHaveLength(0);
    expect(find.error()?.field).toBe('metadata');
    find.form.set(DEFAULT_FORM);
    await find.run();
    expect(searches()).toHaveLength(1);
    expect(metaApi.statusCalls).toBe(1);
  });

  it('marks an invalid row at its field and opens the section', async () => {
    await open();
    find.update({ meta2Key: 'bad key' });
    await find.run();
    await settle();
    expect(section().open).toBe(true);
    expect(inputs()[1].getAttribute('aria-invalid')).toBe('true');
    expect(searches()).toHaveLength(0);
  });
});
