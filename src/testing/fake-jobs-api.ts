import type { FsError } from '../app/core/fs/fs.models';
import { JobsApi } from '../app/core/jobs/jobs-api';
import {
  Decision,
  EMPTY_PROGRESS,
  JobEvent,
  JobInfo,
  JobSpec,
  StartNowResult,
} from '../app/core/jobs/jobs.models';

/**
 * In-memory JobsApi: records calls; tests drive the job through `emit`.
 * `autoFinishDirSize` finishes folder-size jobs at once with `sizes[path]`.
 */
export class FakeJobsApi extends JobsApi {
  private listener: (e: JobEvent) => void = () => undefined;
  private seq = 0;
  snapshot: JobInfo[] = [];
  readonly started: { id: string; spec: JobSpec }[] = [];
  readonly cancelled: string[] = [];
  readonly paused: string[] = [];
  readonly resumed: string[] = [];
  readonly startedNow: { id: string; force: boolean }[] = [];
  /** Jobs `startNow` reports as overlapping (unless `force`). */
  overlapWith: string[] = [];
  readonly answers: { id: string; conflictId: number; decision: Decision; applyToAll: boolean }[] =
    [];
  quitCalls = 0;
  clearCalls = 0;
  /** Ids `retry` was called with; the retry starts a job with `retrySpec[id]` (or the old spec). */
  readonly retried: string[] = [];
  retrySpec: Record<string, JobSpec> = {};
  /** `retry` rejects with this (e.g. `retry_unavailable`). */
  refuseRetry: unknown = null;
  refuse: unknown = null;
  autoFinishDirSize = false;
  /** Runs after `added`, before `start` resolves (events that overtake the id). */
  beforeResolve: ((id: string, spec: JobSpec) => void) | null = null;
  sizes: Record<string, number> = {};

  subscribe(onEvent: (event: JobEvent) => void): Promise<JobInfo[]> {
    this.listener = onEvent;
    return Promise.resolve(this.snapshot);
  }

  emit(event: JobEvent): void {
    this.listener(event);
  }

  start(spec: JobSpec): Promise<string> {
    if (this.refuse) {
      return Promise.reject(this.refuse);
    }
    const id = `j${++this.seq}`;
    this.started.push({ id, spec });
    this.emit({ type: 'added', job: job(id, spec) });
    this.beforeResolve?.(id, spec);
    if (this.autoFinishDirSize && spec.kind === 'dirSize') {
      const bytes = this.sizes[spec.path] ?? 0;
      queueMicrotask(() =>
        this.emit({
          type: 'finished',
          id,
          state: 'done',
          summary: {
            itemsDone: 1,
            itemsSkipped: 0,
            itemsFailed: 0,
            bytesDone: bytes,
            errors: [],
            error: null,
            dirSize: { files: 1, dirs: 0, bytes, unreadable: 0, cancelled: false },
          },
        }),
      );
    }
    return Promise.resolve(id);
  }

  cancel(id: string): Promise<void> {
    this.cancelled.push(id);
    return Promise.resolve();
  }

  pause(id: string): Promise<void> {
    this.paused.push(id);
    return Promise.resolve();
  }

  resume(id: string): Promise<void> {
    this.resumed.push(id);
    return Promise.resolve();
  }

  /** `resolveConflict` fails with this. */
  failResolve: FsError | null = null;

  startNow(id: string, force: boolean): Promise<StartNowResult> {
    this.startedNow.push({ id, force });
    if (!force && this.overlapWith.length > 0) {
      return Promise.resolve({ result: 'overlap', with: this.overlapWith });
    }
    return Promise.resolve({ result: 'started' });
  }

  resolveConflict(
    id: string,
    conflictId: number,
    decision: Decision,
    applyToAll: boolean,
  ): Promise<void> {
    this.answers.push({ id, conflictId, decision, applyToAll });
    return this.failResolve ? Promise.reject(this.failResolve) : Promise.resolve();
  }

  clearFinished(): Promise<void> {
    this.clearCalls++;
    return Promise.resolve();
  }

  async retry(id: string): Promise<string> {
    this.retried.push(id);
    if (this.refuseRetry) {
      throw this.refuseRetry;
    }
    const spec = this.retrySpec[id] ?? this.started.find((s) => s.id === id)?.spec;
    const newId = await this.start(spec ?? { kind: 'simulate', items: 0, itemMs: 0 });
    this.emit({ type: 'retryAvailable', id, available: false });
    return newId;
  }

  cancelAllAndQuit(): Promise<void> {
    this.quitCalls++;
    return Promise.resolve();
  }
}

export function job(id: string, spec: JobSpec, patch: Partial<JobInfo> = {}): JobInfo {
  return {
    id,
    spec,
    state: 'queued',
    progress: EMPTY_PROGRESS,
    conflict: null,
    summary: null,
    pauseReason: null,
    undoAvailable: false,
    retryAvailable: false,
    ...patch,
  };
}
