import { DEFAULT_DOWNLOAD_OPTIONS } from '../urldownload/url-download.models';
import { TestBed } from '@angular/core/testing';
import { FakeJobsApi, job } from '../../../testing/fake-jobs-api';
import { JobsApi } from './jobs-api';
import { HIT_BUFFER_GRACE_MS, JobsStore } from './jobs.store';
import { EMPTY_STATS } from '../search/search.models';
import { entry } from '../../../testing/fs-fixtures';
import { EMPTY_PROGRESS, Summary } from './jobs.models';
import { ArchivePasswordPrompt, PasswordNeeded } from '../archive/archive-password-prompt';

const copy = { kind: 'copy' as const, sources: ['/a'], targetDir: '/b' };
const summary = (patch: Partial<Summary> = {}): Summary => ({
  itemsDone: 1,
  itemsSkipped: 0,
  itemsFailed: 0,
  bytesDone: 10,
  errors: [],
  error: null,
  dirSize: null,
  ...patch,
});
const conflict = (id: number) => ({
  conflictId: id,
  kind: 'exists' as const,
  source: '/a/x',
  target: '/b/x',
  sourceMeta: { size: 1, modifiedMs: 1, isDir: false },
  targetMeta: { size: 2, modifiedMs: 2, isDir: false },
  suggestedName: 'x (1)',
});

describe('JobsStore', () => {
  let api: FakeJobsApi;
  let store: JobsStore;

  beforeEach(async () => {
    api = new FakeJobsApi();
    api.snapshot = [job('j0', copy, { state: 'paused' })];
    TestBed.configureTestingModule({ providers: [{ provide: JobsApi, useValue: api }] });
    store = TestBed.inject(JobsStore);
    await store.init();
  });

  it('starts from the snapshot (state after a reload) and applies events', async () => {
    expect(store.jobs().map((j) => [j.id, j.state])).toEqual([['j0', 'paused']]);
    const id = await store.start(copy);
    api.emit({ type: 'state', id, state: 'running' });
    api.emit({
      type: 'progress',
      id,
      progress: {
        bytesDone: 5,
        bytesTotal: 20,
        itemsDone: 1,
        itemsTotal: 4,
        current: '/a/x',
        rateBps: 0,
      },
    });
    expect(store.find(id)?.state).toBe('running');
    expect(store.overallProgress()).toBe(0.25);
    expect(store.active().map((j) => j.id)).toEqual(['j0', id]);
  });

  it('resolves waiters when a job finishes and keeps the summary', async () => {
    const id = await store.start(copy);
    const done = store.whenFinished(id);
    api.emit({
      type: 'finished',
      id,
      state: 'doneWithErrors',
      summary: summary({ itemsFailed: 2 }),
    });
    const info = await done;
    expect(info.state).toBe('doneWithErrors');
    expect(info.summary?.itemsFailed).toBe(2);
    expect(await store.whenFinished(id)).toBe(info);
  });

  it('shows conflicts in order, answers once and can postpone a question', async () => {
    const id = await store.start(copy);
    api.emit({ type: 'conflict', id, conflict: conflict(1) });
    api.emit({ type: 'state', id, state: 'waitingForDecision' });
    expect(store.conflictToShow()?.id).toBe(id);
    store.postpone(id);
    expect(store.conflictToShow()).toBeNull();
    expect(store.pendingConflict()?.id).toBe(id);
    store.reopenConflict(id);
    await store.resolveConflict(id, 1, { type: 'skip' }, true);
    expect(api.answers).toEqual([
      { id, conflictId: 1, decision: { type: 'skip' }, applyToAll: true },
    ]);
    expect(store.pendingConflict()).toBeNull(); // hidden at once
    api.emit({ type: 'state', id, state: 'running' });
    expect(store.find(id)?.conflict).toBeNull();
  });

  // server version: the network was gone for a moment (review 089 B #4)
  it('asks again when the answer to a conflict did not arrive', async () => {
    const id = await store.start(copy);
    api.emit({ type: 'conflict', id, conflict: conflict(1) });
    api.emit({ type: 'state', id, state: 'waitingForDecision' });
    api.failResolve = { code: 'server_unreachable', message: 'gone', path: null };
    const answer = store.resolveConflict(id, 1, { type: 'skip' }, false);
    expect(store.conflictToShow()).toBeNull();
    await expect(answer).rejects.toMatchObject({ code: 'server_unreachable' });
    expect(store.conflictToShow()?.conflict?.conflictId).toBe(1);
    // it did arrive, only the reply was lost: the job goes on, no question comes back
    const second = store.resolveConflict(id, 1, { type: 'skip' }, false);
    api.emit({ type: 'state', id, state: 'running' });
    await expect(second).rejects.toBeDefined();
    expect(store.conflictToShow()).toBeNull();
  });

  it('publishes changed folders and quit requests, removes cleared jobs', async () => {
    api.emit({ type: 'dirsChanged', dirs: ['/b'] });
    expect(store.changedDirs()?.dirs).toEqual(['/b']);
    api.emit({ type: 'quitRequested', running: 2 });
    expect(store.quitRequest()?.running).toBe(2);
    api.emit({ type: 'removed', ids: ['j0'] });
    expect(store.jobs()).toEqual([]);
  });

  it('knows the entries running jobs take away, with their progress (design 033 follow-up)', () => {
    const del = { kind: 'delete' as const, paths: ['/r/a', '/r/b'], mode: 'trash' as const };
    const mv = { kind: 'move' as const, sources: ['/r/m'], targetDir: '/t' };
    store.apply({ type: 'added', job: job('j1', del, { state: 'planning' }) });
    store.apply({ type: 'added', job: job('j2', mv, { state: 'running' }) });
    store.apply({ type: 'added', job: job('j3', copy, { state: 'running' }) });
    expect([...store.removing()]).toEqual([
      ['/r/a', null],
      ['/r/b', null],
      ['/r/m', null],
    ]);
    store.apply({ type: 'state', id: 'j1', state: 'running' });
    store.apply({
      type: 'progress',
      id: 'j1',
      progress: { ...EMPTY_PROGRESS, itemsDone: 250, itemsTotal: 1000 },
    });
    expect(store.removing().get('/r/a')).toBe(0.25);
    store.apply({ type: 'finished', id: 'j1', state: 'done', summary: summary() });
    expect(store.removing().has('/r/a')).toBe(false);
    expect(store.removing().has('/r/m')).toBe(true);
  });

  it('knows the file a running download writes, until it is there or the job ends', () => {
    const dl = {
      kind: 'download' as const,
      urls: ['https://example.org/a'],
      targetDir: '/dl',
      options: DEFAULT_DOWNLOAD_OPTIONS,
    };
    const pending = { dir: '/dl', name: 'a.mp4', parts: ['a.mp4', 'a.temp.mp4'] };
    store.apply({ type: 'added', job: job('d1', dl, { state: 'running' }) });
    expect(store.arriving()).toEqual([]);
    store.apply({
      type: 'progress',
      id: 'd1',
      progress: { ...EMPTY_PROGRESS, bytesDone: 5, bytesTotal: 20, phase: 'downloading', pending },
    });
    expect(store.arriving()).toEqual([
      { ...pending, jobId: 'd1', bytesDone: 5, bytesTotal: 20, processing: false },
    ]);
    store.apply({
      type: 'progress',
      id: 'd1',
      progress: { ...EMPTY_PROGRESS, phase: 'processing', pending },
    });
    expect(store.arriving()[0].processing).toBe(true);
    // the file is at its place: Rust sends the progress without it
    store.apply({ type: 'progress', id: 'd1', progress: EMPTY_PROGRESS });
    expect(store.arriving()).toEqual([]);
    // a job that ended with a file half written shows nothing either
    store.apply({
      type: 'progress',
      id: 'd1',
      progress: { ...EMPTY_PROGRESS, pending },
    });
    store.apply({ type: 'finished', id: 'd1', state: 'cancelled', summary: summary() });
    expect(store.arriving()).toEqual([]);
  });

  it('does not count folder sizes as tasks', async () => {
    await store.start({ kind: 'dirSize', path: '/x' });
    expect(store.visible().map((j) => j.spec.kind)).toEqual(['copy']);
  });

  it('asks the next job when one question was postponed', async () => {
    const a = await store.start(copy);
    const b = await store.start(copy);
    for (const [id, cid] of [
      [a, 1],
      [b, 2],
    ] as const) {
      api.emit({ type: 'conflict', id, conflict: conflict(cid) });
      api.emit({ type: 'state', id, state: 'waitingForDecision' });
    }
    expect(store.conflictToShow()?.id).toBe(a);
    store.postpone(a);
    expect(store.conflictToShow()?.id).toBe(b);
    store.postpone(b);
    expect(store.conflictToShow()).toBeNull();
    store.reopenConflict(b);
    expect(store.conflictToShow()?.id).toBe(b);
  });

  it('review 009 #1: search hits that arrive before the listener are buffered and replayed', async () => {
    const criteria = {
      roots: ['/r'],
      name: '',
      nameMode: 'glob' as const,
      caseSensitive: false,
      wholeName: true,
      kinds: { files: true, dirs: true, links: true },
      includeHidden: false,
      followLinks: false,
      excludes: [],
    };
    const stats = (hits: number) => ({ ...EMPTY_STATS, hits });
    const h = (name: string) => ({
      ...entry(name, { path: `/r/${name}` }),
      dir: '/r',
      relDir: '',
      parentNames: ['r', '', ''] as const,
    });
    // the hits overtake the id: Rust streams them before `start` resolved
    api.beforeResolve = (id) =>
      api.emit({ type: 'searchHits', id, hits: [h('early')], stats: stats(1) });
    const id = await store.start({ kind: 'search', criteria });
    api.beforeResolve = null;
    api.emit({ type: 'searchHits', id, hits: [h('second')], stats: stats(2) });
    const got: string[] = [];
    let last = 0;
    const off = store.onSearchHits(id, (hits, s) => {
      got.push(...hits.map((x) => x.name));
      last = s.hits;
    });
    expect(got).toEqual(['early', 'second']);
    expect(last).toBe(2);
    api.emit({ type: 'searchHits', id, hits: [h('live')], stats: stats(3) });
    expect(got).toEqual(['early', 'second', 'live']);
    off();
    // after unsubscribing nothing is kept
    api.emit({ type: 'searchHits', id, hits: [h('late')], stats: stats(4) });
    const again: string[] = [];
    store.onSearchHits(id, (hits) => again.push(...hits.map((x) => x.name)));
    expect(again).toEqual([]);
  });

  it('review 009 #1: the buffer of a job nobody listens to is dropped after its end', async () => {
    vi.useFakeTimers();
    try {
      api.emit({ type: 'searchHits', id: 'j9', hits: [], stats: { ...EMPTY_STATS, hits: 0 } });
      api.emit({ type: 'finished', id: 'j9', state: 'done', summary: summary() });
      vi.advanceTimersByTime(HIT_BUFFER_GRACE_MS + 1);
      const got: number[] = [];
      store.onSearchHits('j9', (_, s) => got.push(s.hits));
      expect(got).toEqual([]);
    } finally {
      vi.useRealTimers();
    }
  });

  it('review 009 #10: a finished helper job removed by Rust still answers whenFinished and find', async () => {
    const id = await store.start({ kind: 'count', paths: ['/x'] });
    api.emit({ type: 'finished', id, state: 'done', summary: summary() });
    api.emit({ type: 'removed', ids: [id] });
    expect(store.jobs().some((j) => j.id === id)).toBe(false);
    expect(store.find(id)?.state).toBe('done');
    expect((await store.whenFinished(id)).summary?.itemsDone).toBe(1);
  });

  it('keeps the rows of a metadata job until someone subscribes, then drops late ones', async () => {
    const id = await store.start({ kind: 'metadata', paths: ['/a', '/b'] });
    const row = (path: string) => ({ path, state: 'ok' as const, values: [], matches: [] });
    api.emit({ type: 'metadataRows', id, rows: [row('/a')], done: 1, total: 2 });
    const got: [string[], number, number][] = [];
    const off = store.onMetadataRows(id, (rows, done, total) =>
      got.push([rows.map((r) => r.path), done, total]),
    );
    api.emit({ type: 'metadataRows', id, rows: [row('/b')], done: 2, total: 2 });
    expect(got).toEqual([
      [['/a'], 1, 2],
      [['/b'], 2, 2],
    ]);
    off();
    api.emit({ type: 'metadataRows', id, rows: [row('/late')], done: 2, total: 2 });
    store.onMetadataRows(id, () => got.push([[], 0, 0]));
    expect(got).toHaveLength(2);
  });

  it('a metadata job is a helper job, not a task', async () => {
    await store.start({ kind: 'metadata', paths: ['/a'] });
    expect(store.visible().map((j) => j.spec.kind)).toEqual(['copy']);
    expect(store.active().map((j) => j.spec.kind)).toEqual(['copy']);
  });

  it('shows why a job paused itself (disk full) until it runs again', async () => {
    const id = await store.start(copy);
    const error = { code: 'disk_full' as const, message: 'No space left on device', path: '/b/x' };
    api.emit({ type: 'itemFailed', id, error: { path: '/b/x', error } });
    api.emit({ type: 'state', id, state: 'paused' });
    expect(store.find(id)?.pauseReason).toEqual(error);
    api.emit({ type: 'state', id, state: 'running' });
    expect(store.find(id)?.pauseReason).toBeNull();
  });

  it('hands Mole reports to their listeners until they unsubscribe (design 082)', async () => {
    const got: string[] = [];
    const off = store.onMoleReport((e) =>
      got.push(`${e.id}:${e.op}:${e.partial}:${e.lines.length}`),
    );
    api.emit({
      type: 'moleReport',
      id: 'j1',
      op: 'clean',
      partial: true,
      report: null,
      lines: ['a'],
      sections: [],
    });
    api.emit({
      type: 'moleReport',
      id: 'j1',
      op: 'clean',
      partial: false,
      report: null,
      lines: ['a', 'b'],
      sections: [],
    });
    off();
    api.emit({
      type: 'moleReport',
      id: 'j2',
      op: 'preview',
      partial: false,
      report: null,
      lines: [],
      sections: [],
    });
    expect(got).toEqual(['j1:clean:true:1', 'j1:clean:false:2']);
  });
});

describe('JobsStore retry (design 048)', () => {
  it('takes retryAvailable from the snapshot and the event, and retries through the API', async () => {
    const api = new FakeJobsApi();
    api.snapshot = [job('j7', copy, { state: 'doneWithErrors', retryAvailable: true })];
    TestBed.configureTestingModule({ providers: [{ provide: JobsApi, useValue: api }] });
    const store = TestBed.inject(JobsStore);
    await store.init();
    expect(store.find('j7')?.retryAvailable).toBe(true);
    api.retrySpec['j7'] = { ...copy, sources: ['/a/deep/x'] };
    const id = await store.retry('j7');
    expect(api.retried).toEqual(['j7']);
    expect(store.find(id)?.spec).toEqual({ ...copy, sources: ['/a/deep/x'] });
    expect(store.find('j7')?.retryAvailable).toBe(false);
  });

  it('asks for the password before retrying an extract that failed for it', async () => {
    const api = new FakeJobsApi();
    const extract = {
      kind: 'extract' as const,
      archive: '/a/secret.zip',
      entries: [],
      targetDir: '/b',
    };
    api.snapshot = [
      job('j8', extract, {
        state: 'failed',
        retryAvailable: true,
        summary: summary({
          itemsDone: 0,
          error: { code: 'archive_password_required', message: 'pw', path: '/a/secret.zip' },
        }),
      }),
    ];
    TestBed.configureTestingModule({ providers: [{ provide: JobsApi, useValue: api }] });
    const store = TestBed.inject(JobsStore);
    await store.init();
    const asked: PasswordNeeded[] = [];
    TestBed.inject(ArchivePasswordPrompt).setHandler((req) => asked.push(req));
    api.retrySpec['j8'] = extract;
    const pending = store.retry('j8');
    expect(api.retried).toEqual([]);
    expect(asked.map((a) => a.archive)).toEqual(['/a/secret.zip']);
    asked[0].retry();
    expect(store.find(await pending)?.spec).toEqual(extract);
    expect(api.retried).toEqual(['j8']);
  });
});

describe('JobsStore after a reload', () => {
  it('replays events that arrive while the snapshot is on its way', async () => {
    const api = new FakeJobsApi();
    api.snapshot = [job('j7', copy, { state: 'running' })];
    let release!: () => void;
    const gate = new Promise<void>((r) => (release = r));
    const subscribe = api.subscribe.bind(api);
    api.subscribe = async (onEvent) => {
      const snapshot = await subscribe(onEvent);
      // the job finishes before the snapshot reaches the store
      onEvent({ type: 'finished', id: 'j7', state: 'done', summary: summary() });
      await gate;
      return snapshot;
    };
    TestBed.configureTestingModule({ providers: [{ provide: JobsApi, useValue: api }] });
    const store = TestBed.inject(JobsStore);
    const init = store.init();
    const waiter = store.whenFinished('j7');
    release();
    await init;
    expect(store.find('j7')?.state).toBe('done');
    expect((await waiter).state).toBe('done');
  });
});
