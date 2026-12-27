import { computed, inject, Injectable, signal } from '@angular/core';
import { toFsError } from '../../core/fs/fs-error';
import { FsError } from '../../core/fs/fs.models';
import { isFinished } from '../../core/jobs/jobs.models';
import { JobsStore } from '../../core/jobs/jobs.store';
import { MetadataApi } from '../../core/metadata/metadata-api';
import {
  MetaRecord,
  MetaRow,
  MetaTest,
  MetaTool,
  ReadSlot,
} from '../../core/metadata/metadata.models';
import { HOST } from '../../core/host/host';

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
  canInstall: false,
};

/** What the hint shows of Homebrew's output. */
const INSTALL_LINES = 20;

/**
 * Reading metadata (design 083): the state of ExifTool, the job `metadata` and the
 * installation through Homebrew. The store sends paths, keys and tests – never a program,
 * an argument or an address.
 */
@Injectable({ providedIn: 'root' })
export class MetadataStore {
  private readonly api = inject(MetadataApi);
  private readonly jobs = inject(JobsStore);
  private readonly host = inject(HOST);
  private toolSeq = 0;

  /** The last answer; `null` only until the first one. A rescan keeps it. */
  readonly tool = signal<MetaTool | null>(null);
  /** A `rescan` is on its way. */
  readonly searching = signal(false);
  readonly canInstall = computed(() => this.tool()?.canInstall ?? false);

  /** `metadataInstall` runs; it goes on when the dialog with the hint closes. */
  readonly installing = signal(false);
  /** The last lines of Homebrew: text only. */
  readonly installLines = signal<readonly string[]>([]);
  readonly installError = signal<FsError | null>(null);
  private installId: string | null = null;
  /** Lines that came before the job id was known. */
  private early: { id: string; lines: readonly string[] }[] = [];

  constructor() {
    this.jobs.onMetadataInstallOutput((id, lines) => {
      if (id === this.installId) {
        this.addLines(lines);
      } else if (this.installing() && this.installId === null) {
        this.early.push({ id, lines });
      }
    });
  }

  async rescan(): Promise<void> {
    if (!this.host.metadata) {
      this.tool.set(UNAVAILABLE);
      return;
    }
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
      if (tool.tool.state === 'ok') {
        this.installError.set(null);
      }
    }
  }

  /** `brew install exiftool`, only after a click; then ExifTool is looked for again. */
  async install(): Promise<void> {
    if (this.installing()) {
      return;
    }
    this.installing.set(true);
    this.installLines.set([]);
    this.installError.set(null);
    try {
      const id = await this.jobs.start({ kind: 'metadataInstall' });
      this.installId = id;
      this.early.filter((e) => e.id === id).forEach((e) => this.addLines(e.lines));
      this.early = [];
      const job = await this.jobs.whenFinished(id);
      if (job.state === 'failed') {
        this.installError.set(
          job.summary?.error ?? { code: 'brew_failed', message: '', path: null },
        );
      }
      await this.rescan();
    } catch (err) {
      this.installError.set(toFsError(err));
    } finally {
      this.installId = null;
      this.early = [];
      this.installing.set(false);
    }
  }

  async openHomepage(): Promise<void> {
    try {
      await this.api.openHomepage();
    } catch (err) {
      this.installError.set(toFsError(err));
    }
  }

  private addLines(lines: readonly string[]): void {
    this.installLines.update((old) => [...old, ...lines].slice(-INSTALL_LINES));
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

  readOne(path: string, slot: ReadSlot): Promise<MetaRecord> {
    return this.api.read(path, slot);
  }
}
