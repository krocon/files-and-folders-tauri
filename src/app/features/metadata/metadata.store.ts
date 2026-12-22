import { inject, Injectable, signal } from '@angular/core';
import { toFsError } from '../../core/fs/fs-error';
import { FsError } from '../../core/fs/fs.models';
import { isFinished } from '../../core/jobs/jobs.models';
import { JobsStore } from '../../core/jobs/jobs.store';
import { MetadataApi } from '../../core/metadata/metadata-api';
import { MetaRecord, MetaRow, MetaTest, MetaTool } from '../../core/metadata/metadata.models';

export interface MetaLoad {
  /** No rows are handed over after this; the job is cancelled. */
  cancel(): void;
  /** Settles when the job has finished; rejects with its `FsError` if it failed. */
  readonly done: Promise<void>;
}

/** The status request itself failed: nothing is known but that ExifTool cannot be run. */
const UNAVAILABLE: MetaTool = {
  tool: { state: 'failed', version: null, path: null, name: null, configured: false },
  securityHint: false,
};

/**
 * Reading metadata (design 083): the state of ExifTool and the job `metadata`. The
 * store sends paths, keys and tests – never a program or an argument.
 */
@Injectable({ providedIn: 'root' })
export class MetadataStore {
  private readonly api = inject(MetadataApi);
  private readonly jobs = inject(JobsStore);
  private toolSeq = 0;

  /** The last answer; `null` only until the first one. A rescan keeps it. */
  readonly tool = signal<MetaTool | null>(null);
  /** A `rescan` is on its way. */
  readonly searching = signal(false);

  async rescan(): Promise<void> {
    const seq = ++this.toolSeq;
    this.searching.set(true);
    let tool: MetaTool;
    try {
      tool = await this.api.status();
    } catch {
      tool = UNAVAILABLE;
    }
    if (seq === this.toolSeq) {
      this.tool.set(tool);
      this.searching.set(false);
    }
  }

  load(
    paths: readonly string[],
    keys: readonly string[],
    tests: readonly MetaTest[],
    onRows: (rows: readonly MetaRow[], done: number, total: number) => void,
  ): MetaLoad {
    let cancelled = false;
    let jobId: string | null = null;
    let unsubscribe: () => void = () => undefined;

    const stop = (id: string) => {
      unsubscribe();
      const job = this.jobs.find(id);
      if (!job || !isFinished(job.state)) {
        void this.jobs.cancel(id);
      }
    };

    const run = async (): Promise<void> => {
      let id: string;
      try {
        id = await this.jobs.start({ kind: 'metadata', paths, keys, tests });
      } catch (err) {
        if (cancelled) {
          return;
        }
        throw toFsError(err);
      }
      jobId = id;
      // also when cancelled already: subscribing and leaving drops the buffered rows
      unsubscribe = this.jobs.onMetadataRows(id, (rows, done, total) => {
        if (!cancelled) {
          onRows(rows, done, total);
        }
      });
      if (cancelled) {
        stop(id);
      }
      const job = await this.jobs.whenFinished(id);
      unsubscribe();
      if (job.state === 'failed' && !cancelled) {
        const error: FsError = job.summary?.error ?? {
          code: 'metadata_failed',
          message: 'metadata job failed',
          path: null,
        };
        throw error;
      }
    };

    const done = run();
    // a caller that only cancels must not leave an unhandled rejection
    done.catch(() => undefined);
    return {
      done,
      cancel: () => {
        if (cancelled) {
          return;
        }
        cancelled = true;
        if (jobId !== null) {
          stop(jobId);
        }
      },
    };
  }

  readOne(path: string): Promise<MetaRecord> {
    return this.api.read(path);
  }
}
