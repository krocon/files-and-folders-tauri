import { computed, effect, inject, Signal, signal, untracked } from '@angular/core';
import { toFsError } from '../../core/fs/fs-error';
import { FsError } from '../../core/fs/fs.models';
import { MetaRow, MetaTest, MetaValue } from '../../core/metadata/metadata.models';
import { MetaLoad, MetadataStore } from './metadata.store';

/** Metadata is read this long after the last change of what is asked for (design 083). */
export const META_DEBOUNCE_MS = 250;

const NO_META: ReadonlyMap<string, MetaValue | null> = new Map();
const NO_TESTS: readonly MetaTest[] = [];

/**
 * The metadata of one entry; `undefined`: its row has not arrived. A folder has none.
 * `rows` holds the answers for exactly `keys`.
 */
export function metaFor(
  source: { readonly path: string; readonly isDir: boolean },
  keys: readonly string[],
  rows: ReadonlyMap<string, MetaRow>,
): ReadonlyMap<string, MetaValue | null> | undefined {
  if (source.isDir) {
    return NO_META;
  }
  const row = rows.get(source.path);
  return row && new Map(keys.map((key, i) => [key, row.values[i] ?? null]));
}

/** Its row says that it was not read: a value may exist, so no rule for a missing one applies. */
export function notReadable(
  source: { readonly path: string; readonly isDir: boolean },
  rows: ReadonlyMap<string, MetaRow>,
): boolean {
  return !source.isDir && (rows.get(source.path)?.state ?? 'ok') !== 'ok';
}

/** What differs from dialog to dialog. The functions read signals. */
export interface MetadataLoaderOptions<R extends object> {
  /** The opening of the dialog, by identity; `null` while it is closed. */
  readonly request: () => R | null;
  /** Whether metadata is needed at all right now; `false`: nothing runs. */
  readonly needed: () => boolean;
  /** The files to read (no folders); called only when a load is due. */
  readonly paths: (request: R) => readonly string[];
  /** The values of a row, in this order. */
  readonly keys: () => readonly string[];
  /** The `matches` of a row, in this order; default none. */
  readonly tests?: () => readonly MetaTest[];
}

/** The rows of one load: for exactly this request, these keys and these tests (`id`). */
interface MetaData<R> {
  readonly req: R;
  readonly id: string;
  readonly byPath: ReadonlyMap<string, MetaRow>;
}

function sameList(a: readonly string[], b: readonly string[]): boolean {
  return a.length === b.length && a.every((v, i) => v === b[i]);
}

/**
 * Reads the metadata a dialog needs (design 083): after a quiet time, only for what is
 * asked now (stale rows are dropped), looking for ExifTool once per opening when it was
 * not found last time. Create it in an injection context (a store's field): it owns an
 * effect.
 */
export class MetadataLoader<R extends object> {
  private readonly metadata = inject(MetadataStore);

  private readonly keys: Signal<readonly string[]>;
  private readonly tests: Signal<readonly MetaTest[]>;
  /** What the rows answer: keys and tests. */
  private readonly id = computed(() => JSON.stringify([this.keys(), this.tests()]));
  private readonly needed: Signal<boolean>;

  readonly toolOk = computed(() => this.metadata.tool()?.tool.state === 'ok');
  /** Metadata is needed, but ExifTool cannot be used. */
  readonly needsTool: Signal<boolean>;

  private readonly data = signal<MetaData<R> | null>(null);
  private readonly currentData = computed<MetaData<R> | null>(() => {
    const data = this.data();
    const id = this.id();
    return this.toolOk() && data && data.req === this.options.request() && data.id === id
      ? data
      : null;
  });
  /**
   * The rows by path for what is asked right now, while ExifTool can be used; `null`:
   * nothing for it. The map grows while files are read: every batch notifies.
   */
  readonly rows: Signal<ReadonlyMap<string, MetaRow> | null> = computed(
    () => this.currentData()?.byPath ?? null,
    { equal: () => false },
  );

  private readonly progressState = signal<{
    readonly done: number;
    readonly total: number;
  } | null>(null);
  /** Set while files are being read. */
  readonly progress = this.progressState.asReadonly();
  private readonly errorState = signal<FsError | null>(null);
  readonly error = this.errorState.asReadonly();
  /**
   * "Try again" can help: the load failed or a file could not be read. Not for too many
   * files or an invalid pattern (refused again) and not for a skipped one (its name is
   * the reason).
   */
  readonly canRetry: Signal<boolean>;

  /** The opening that looked for ExifTool already. */
  private toolAsked: R | null = null;
  private timer: ReturnType<typeof setTimeout> | null = null;
  private running: MetaLoad | null = null;
  private seq = 0;

  constructor(private readonly options: MetadataLoaderOptions<R>) {
    this.keys = computed(() => options.keys(), { equal: sameList });
    this.tests = computed(() => options.tests?.() ?? NO_TESTS, {
      equal: (a, b) => JSON.stringify(a) === JSON.stringify(b),
    });
    this.needed = computed(() => options.needed());
    this.needsTool = computed(
      () => this.needed() && this.metadata.tool() !== null && !this.toolOk(),
    );
    this.canRetry = computed(() => {
      if (!this.needed()) {
        return false;
      }
      const error = this.errorState();
      if (error) {
        return error.code !== 'too_many' && error.code !== 'invalid_pattern';
      }
      const rows = this.progressState() === null ? this.rows() : null;
      return [...(rows?.values() ?? [])].some((r) => r.state === 'unreadable');
    });
    // load, whenever the opening, what is asked or ExifTool change
    effect(() => {
      options.request();
      this.needed();
      this.id();
      this.toolOk();
      untracked(() => this.sync());
    });
  }

  /** Reads again what failed; the cache of Rust answers for the files that were read. */
  retry(): void {
    this.data.set(null);
    this.sync();
  }

  /** "Search again" of the missing-tool hint. */
  rescanTool(): Promise<void> {
    return this.metadata.rescan();
  }

  /**
   * For a single read beside the load: looks for ExifTool if it was never looked for, or
   * once per opening when it was not found. Returns whether it can be used.
   */
  async checkTool(): Promise<boolean> {
    const req = this.options.request();
    if (!this.toolOk() && (this.metadata.tool() === null || this.toolAsked !== req)) {
      this.toolAsked = req;
      await this.metadata.rescan();
    }
    return this.toolOk();
  }

  /** The dialog closes: nothing of it stays. */
  stop(): void {
    this.cancel();
    this.data.set(null);
    this.errorState.set(null);
    this.toolAsked = null;
  }

  private cancel(): void {
    if (this.timer !== null) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    this.seq++; // rows still on their way are stale now
    this.running?.cancel();
    this.running = null;
    this.progressState.set(null);
  }

  private sync(): void {
    this.cancel();
    this.errorState.set(null);
    const req = this.options.request();
    if (!req || !this.needed()) {
      return;
    }
    const ok = this.toolOk();
    // once per opening, not on every keystroke: the path may have been set since
    if (!ok && this.toolAsked !== req && !this.metadata.searching()) {
      this.toolAsked = req;
      void this.metadata.rescan();
    }
    if (!ok) {
      this.data.set(null); // another program may answer differently
      return;
    }
    const keys = this.keys();
    const tests = this.tests();
    if (keys.length === 0 && tests.length === 0) {
      return;
    }
    const id = this.id();
    const paths = this.options.paths(req);
    const data = this.data();
    const complete = data?.req === req && data.id === id && paths.every((p) => data.byPath.has(p));
    if (paths.length === 0 || complete) {
      return;
    }
    this.timer = setTimeout(() => {
      this.timer = null;
      this.read(req, id, paths, keys, tests);
    }, META_DEBOUNCE_MS);
  }

  private read(
    req: R,
    id: string,
    paths: readonly string[],
    keys: readonly string[],
    tests: readonly MetaTest[],
  ): void {
    const seq = ++this.seq;
    const byPath = new Map<string, MetaRow>();
    this.data.set({ req, id, byPath });
    this.progressState.set({ done: 0, total: paths.length });
    const load = this.metadata.load(paths, keys, tests, (rows, done, total) => {
      if (seq !== this.seq) {
        return;
      }
      for (const row of rows) {
        byPath.set(row.path, row);
      }
      this.data.set({ req, id, byPath }); // a new object: the preview follows
      this.progressState.set(done < total ? { done, total } : null);
    });
    this.running = load;
    load.done.then(
      () => {
        if (seq !== this.seq) {
          return;
        }
        // e.g. cancelled by someone else: rows that never arrive must not look busy
        if (paths.every((p) => byPath.has(p))) {
          this.progressState.set(null);
        } else {
          this.failed({
            code: 'metadata_failed',
            message: 'metadata job ended without all rows',
            path: null,
          });
        }
      },
      (e: unknown) => {
        if (seq === this.seq) {
          this.failed(toFsError(e));
        }
      },
    );
  }

  private failed(error: FsError): void {
    this.errorState.set(error);
    this.progressState.set(null);
    // ExifTool may be gone: then the state flips and the hint explains
    void this.metadata.rescan();
  }
}
