import { computed, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { JobsApi } from '../../core/jobs/jobs-api';
import { JobState } from '../../core/jobs/jobs.models';
import { JobsStore } from '../../core/jobs/jobs.store';
import { MetadataApi } from '../../core/metadata/metadata-api';
import { MetaRow, MetaTest } from '../../core/metadata/metadata.models';
import { FakeJobsApi } from '../../../testing/fake-jobs-api';
import {
  EXIFTOOL_MISSING,
  FakeMetadataApi,
  metaRow,
  metaTool,
} from '../../../testing/fake-metadata-api';
import { META_DEBOUNCE_MS, MetadataLoader } from './metadata-loader';

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

interface Request {
  readonly paths: readonly string[];
}

describe('MetadataLoader (design 083)', () => {
  let jobsApi: FakeJobsApi;
  let metaApi: FakeMetadataApi;
  let loader: MetadataLoader<Request>;
  const request = signal<Request | null>(null);
  const needed = signal(true);
  const keys = signal<readonly string[]>([]);
  const tests = signal<readonly MetaTest[]>([]);

  beforeEach(async () => {
    jobsApi = new FakeJobsApi();
    metaApi = new FakeMetadataApi();
    request.set(null);
    needed.set(true);
    keys.set(['Artist']);
    tests.set([]);
    TestBed.configureTestingModule({
      providers: [
        { provide: JobsApi, useValue: jobsApi },
        { provide: MetadataApi, useValue: metaApi },
      ],
    });
    await TestBed.inject(JobsStore).init();
    loader = TestBed.runInInjectionContext(
      () =>
        new MetadataLoader<Request>({
          request,
          needed,
          keys,
          tests,
          paths: (r) => r.paths,
        }),
    );
  });

  const jobs = () => jobsApi.started.filter((j) => j.spec.kind === 'metadata');
  const open = () => request.set({ paths: ['/a', '/b'] });

  async function quiet(): Promise<void> {
    await sleep(0);
    TestBed.tick();
    await sleep(META_DEBOUNCE_MS + 30);
    TestBed.tick();
  }

  function emit(index: number, rows: MetaRow[], done: number, total = 2): void {
    jobsApi.emit({ type: 'metadataRows', id: jobs()[index].id, rows, done, total });
    TestBed.tick();
  }

  function finish(
    index: number,
    state: JobState,
    code?: 'metadata_failed' | 'too_many' | 'invalid_pattern',
  ): void {
    jobsApi.emit({
      type: 'finished',
      id: jobs()[index].id,
      state,
      summary: {
        itemsDone: 0,
        itemsSkipped: 0,
        itemsFailed: 0,
        bytesDone: 0,
        errors: [],
        error: code ? { code, message: 'boom', path: null } : null,
        dirSize: null,
      },
    });
  }

  const all = () => [metaRow('/a'), metaRow('/b')];

  it('does nothing while it is not needed or nothing is asked for', async () => {
    needed.set(false);
    open();
    await quiet();
    expect(metaApi.statusCalls).toBe(0);
    needed.set(true);
    keys.set([]);
    await quiet();
    expect(jobs()).toHaveLength(0);
    expect(loader.rows()).toBeNull();
  });

  it('hands out whole rows, and notifies on every batch', async () => {
    tests.set([{ key: 'Artist', op: 'exists', value: '' }]);
    open();
    await quiet();
    expect(jobs()[0].spec).toMatchObject({ keys: ['Artist'], tests: tests() });
    const size = computed(() => loader.rows()?.size);
    expect(size()).toBe(0);
    emit(0, [metaRow('/a', { matches: [true] })], 1);
    expect(size()).toBe(1);
    expect(loader.rows()!.get('/a')!.matches).toEqual([true]);
    expect(loader.progress()).toEqual({ done: 1, total: 2 });
    emit(0, [metaRow('/b')], 2);
    expect(size()).toBe(2);
    expect(loader.progress()).toBeNull();
  });

  it('cancels the load for a newer one and drops its rows; tests count as well', async () => {
    open();
    await quiet();
    tests.set([{ key: 'Artist', op: 'missing', value: '' }]);
    expect(loader.rows()).toBeNull();
    await quiet();
    expect(jobsApi.cancelled).toContain(jobs()[0].id);
    emit(0, all(), 2);
    expect(loader.rows()!.size).toBe(0);
    emit(1, all(), 2);
    expect(loader.rows()!.size).toBe(2);
  });

  it('stop() cancels and leaves nothing behind', async () => {
    open();
    await quiet();
    loader.stop();
    expect(jobsApi.cancelled).toEqual([jobs()[0].id]);
    expect(loader.rows()).toBeNull();
    expect(loader.progress()).toBeNull();
    emit(0, all(), 2);
    expect(loader.rows()).toBeNull();
  });

  it('a failed load looks for ExifTool again; retry reads again', async () => {
    open();
    await quiet();
    expect(metaApi.statusCalls).toBe(1);
    finish(0, 'failed', 'metadata_failed');
    await quiet();
    expect(loader.error()?.code).toBe('metadata_failed');
    expect(loader.canRetry()).toBe(true);
    expect(metaApi.statusCalls).toBe(2);
    loader.retry();
    expect(loader.error()).toBeNull();
    await quiet();
    expect(jobs()).toHaveLength(2);
  });

  it('a job that finishes without all rows is a failed load', async () => {
    open();
    await quiet();
    emit(0, [metaRow('/a')], 1);
    finish(0, 'done');
    await quiet();
    expect(loader.error()?.code).toBe('metadata_failed');
    expect(loader.progress()).toBeNull();
    expect(loader.canRetry()).toBe(true);
  });

  // refused again every time
  for (const code of ['too_many', 'invalid_pattern'] as const) {
    it(`${code}: no retry`, async () => {
      open();
      await quiet();
      finish(0, 'failed', code);
      await quiet();
      expect(loader.error()?.code).toBe(code);
      expect(loader.canRetry()).toBe(false);
    });
  }

  it('ExifTool gone after a failed load, then back', async () => {
    open();
    await quiet();
    expect(loader.needsTool()).toBe(false);
    metaApi.statusAnswer = EXIFTOOL_MISSING;
    finish(0, 'failed', 'metadata_failed');
    await quiet();
    expect(loader.needsTool()).toBe(true);
    expect(loader.rows()).toBeNull();
    expect(jobs()).toHaveLength(1);
    metaApi.statusAnswer = metaTool();
    await loader.rescanTool();
    await quiet();
    expect(loader.needsTool()).toBe(false);
    expect(jobs()).toHaveLength(2);
  });
});
