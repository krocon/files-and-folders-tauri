import { computed, effect, inject, Injectable, signal, untracked } from '@angular/core';
import { errorText, toFsError } from '../../core/fs/fs-error';
import { FsError, isNavigableDir } from '../../core/fs/fs.models';
import { JobInfo } from '../../core/jobs/jobs.models';
import { JobsStore } from '../../core/jobs/jobs.store';
import { MetaRow, MetaTag } from '../../core/metadata/metadata.models';
import { RenameApi } from '../../core/rename/rename-api';
import {
  EMPTY_PRESETS,
  RenameItem,
  RenamePlan,
  RenamePresets,
} from '../../core/rename/rename.models';
import { Side } from '../../core/session/session.models';
import { DialogService } from '../../shared/dialog/dialog.service';
import { recordPerf, since } from '../../shared/perf';
import { SearchHit } from '../../core/search/search.models';
import { MetaLoad, MetadataStore } from '../metadata/metadata.store';
import { SearchStore } from '../search/search.store';
import { WorkspaceStore } from '../workspace/workspace.store';
import {
  counterOrder,
  loadKeys,
  notReadable,
  metaFor,
  parentNames,
  PreviewFilter,
  previewRows,
  RowNote,
  selectionInDisplayOrder,
  summarize,
} from './multirename-logic';
import { MR_TEXTS } from './multirename-texts';
import { ProposalService } from '../../core/mcp/proposal.service';
import {
  compileRules,
  DEFAULT_RULES,
  isLeftOut,
  isRuleErrors,
  nameResult,
  patternMetaKeys,
  RenameRules,
  RenameSource,
  RuleError,
  sanitizeRules,
} from './rename-engine';

/** Rust checks the names this long after the last change (design 007 E5). */
export const PLAN_DEBOUNCE_MS = 120;
export const MAX_PRESETS = 100;
/** From this many entries the names are computed 80 ms after the last change (design 007 E10). */
export const LARGE_SELECTION = 1000;
export const ENGINE_DEBOUNCE_MS = 80;
/** Metadata is read this long after the last change of the placeholders (design 083). */
export const META_DEBOUNCE_MS = 250;

export interface MrSource extends RenameSource {
  readonly path: string;
}

export interface MrRequest {
  readonly side: Side;
  readonly folder: string;
  readonly sources: readonly MrSource[];
  /** Set when the entries come from a result tab (design 009 E4). */
  readonly searchKey?: string | null;
  /**
   * Mode "list" (design 071 E7): the new name of every source, in the same order – the
   * rules do not apply. Same preview, same check in Rust, same job, same undo.
   */
  readonly fixed?: readonly string[];
  /** An MCP client proposed this: its name, shown in the dialog. */
  readonly proposedBy?: string;
}

/** One pair of the mode "list". */
export interface FixedRename {
  readonly source: MrSource;
  readonly newName: string;
}

/** The rows of one load: for exactly this request and these keys (`id`). */
interface MetaData {
  readonly req: MrRequest;
  readonly id: string;
  readonly byPath: ReadonlyMap<string, MetaRow>;
}

function sameList(a: readonly string[], b: readonly string[]): boolean {
  return a.length === b.length && a.every((v, i) => v === b[i]);
}

function err(message: string): FsError {
  return { code: 'unknown', message, path: null };
}

/**
 * Multi-rename (design 007): the selection in display order, the rules, the
 * preview (names from the TS engine at once, Rust's check debounced and
 * matched to the names it belongs to), presets, the rename job and its undo.
 */
@Injectable({ providedIn: 'root' })
export class MultiRenameStore {
  private readonly ws = inject(WorkspaceStore);
  private readonly jobs = inject(JobsStore);
  private readonly api = inject(RenameApi);
  private readonly dialogs = inject(DialogService);
  private readonly search = inject(SearchStore);
  private readonly proposals = inject(ProposalService);
  private readonly metadata = inject(MetadataStore);

  readonly request = signal<MrRequest | null>(null);
  /** What the form shows (changes at once). */
  readonly rules = signal<RenameRules>(DEFAULT_RULES);
  /** What the preview is computed from: `rules`, debounced for large selections. */
  readonly applied = signal<RenameRules>(DEFAULT_RULES);
  readonly presets = signal<RenamePresets>(EMPTY_PRESETS);
  readonly filter = signal<PreviewFilter>('all');
  readonly busy = signal(false);
  /** The job could not be started (shown in the dialog). */
  readonly runError = signal<FsError | null>(null);
  /** The check itself failed (no backend …). */
  readonly planError = signal<FsError | null>(null);
  private readonly planned = signal<{
    readonly items: readonly RenameItem[];
    readonly plan: RenamePlan;
  } | null>(null);
  private presetsLoaded = false;
  private timer: ReturnType<typeof setTimeout> | null = null;
  private applyTimer: ReturnType<typeof setTimeout> | null = null;
  private seq = 0;

  readonly compiled = computed(() => compileRules(this.applied()));
  readonly ruleErrors = computed<readonly RuleError[]>(() => {
    if (this.request()?.fixed) {
      return []; // the rules are not used
    }
    const c = this.compiled();
    return isRuleErrors(c) ? c : [];
  });
  readonly unknownTokens = computed(() => {
    const c = this.compiled();
    return isRuleErrors(c) ? [] : c.unknown;
  });

  // ---- metadata (design 083) ----

  /** The metadata placeholders of the pattern; empty: nothing below does anything. */
  readonly metaKeys = computed<readonly string[]>(
    () => (this.request()?.fixed ? [] : patternMetaKeys(this.applied().pattern)),
    { equal: sameList },
  );
  private readonly toolOk = computed(() => this.metadata.tool()?.tool.state === 'ok');
  /** The pattern needs metadata, but ExifTool cannot be used. */
  readonly metaUnavailable = computed(
    () => this.metaKeys().length > 0 && this.metadata.tool() !== null && !this.toolOk(),
  );
  private readonly wantedKeys = computed(
    () => loadKeys(this.metaKeys(), this.applied().counterBy),
    { equal: sameList },
  );
  private readonly metaData = signal<MetaData | null>(null);
  /** Set while files are being read. */
  readonly metaProgress = signal<{ readonly done: number; readonly total: number } | null>(null);
  readonly metaError = signal<FsError | null>(null);
  /**
   * "Try again" can help: the load failed or a file could not be read. Not for too many
   * files (refused again) and not for a skipped one (its name is the reason).
   */
  readonly canRetryMetadata = computed(() => {
    const error = this.metaError();
    if (error) {
      return error.code !== 'too_many';
    }
    const rows = this.metaProgress() === null ? this.currentData()?.byPath : null;
    return [...(rows?.values() ?? [])].some((r) => r.state === 'unreadable');
  });
  /** Tags of the first file of the selection (the "Metadata" menu). */
  readonly fileTags = signal<{
    readonly req: MrRequest;
    readonly tags: readonly MetaTag[];
  } | null>(null);
  private tagsAsked: MrRequest | null = null;
  /** The dialog that looked for ExifTool already. */
  private toolAsked: MrRequest | null = null;
  private metaTimer: ReturnType<typeof setTimeout> | null = null;
  private metaLoad: MetaLoad | null = null;
  private metaSeq = 0;

  /** What was read for exactly this request and these keys, while ExifTool can be used. */
  private readonly currentData = computed<MetaData | null>(() => {
    const data = this.metaData();
    const id = this.wantedKeys().join('\n');
    return this.toolOk() && data && data.req === this.request() && data.id === id ? data : null;
  });

  /** The sources as the engine sees them, in counter order. */
  private readonly ordered = computed<readonly MrSource[]>(() => {
    const req = this.request();
    if (!req) {
      return [];
    }
    const keys = this.wantedKeys();
    if (keys.length === 0) {
      return req.sources;
    }
    const rows = this.currentData()?.byPath ?? new Map<string, MetaRow>();
    const ok = this.toolOk();
    const sources = req.sources.map((s) => ({
      ...s,
      meta: ok ? metaFor(s, keys, rows) : undefined,
      unreadable: notReadable(s, rows),
    }));
    // the order is only known when every date is: until then the rows do not jump
    if (this.applied().counterBy !== 'taken' || sources.some((s) => !s.meta)) {
      return sources;
    }
    return counterOrder(sources.map((s) => s.meta?.get('@taken')?.date ?? null)).map(
      (i) => sources[i],
    );
  });

  /** The engine's answer per ordered source – `null` in mode "list" or for a broken rule. */
  private readonly results = computed(() => {
    const c = this.compiled();
    const req = this.request();
    if (!req || req.fixed || isRuleErrors(c)) {
      return null;
    }
    const start = performance.now();
    // a file that is left out takes no number: whether it is does not depend on it
    let counter = 0;
    const results = this.ordered().map((s) => {
      const result = nameResult(c, s, counter);
      counter += isLeftOut(result) ? 0 : 1;
      return result;
    });
    if (results.length >= 1000) {
      recordPerf('multi-rename names', since(start), `${results.length} entries`);
    }
    return results;
  });

  private readonly anyPending = computed(() => this.results()?.some((r) => r.pending) ?? false);

  private readonly notes = computed<readonly (RowNote | undefined)[]>(() => {
    const unavailable = this.metaUnavailable();
    // nothing is running any more: do not say "checking…"
    const failed = this.metaError() !== null && this.anyPending();
    return (this.results() ?? []).map((r) => {
      if (r.pending) {
        return unavailable
          ? { pending: MR_TEXTS.metaNeedsTool }
          : failed
            ? { pending: MR_TEXTS.metaNotRead }
            : undefined;
      }
      if (r.unreadable) {
        return { skipped: MR_TEXTS.metaUnreadable };
      }
      if (r.missing.length > 0) {
        return { skipped: MR_TEXTS.noValue(r.missing.join(' ')) };
      }
      const pending = failed ? MR_TEXTS.notChecked : undefined;
      return r.fileDate ? { info: MR_TEXTS.fileDateUsed, pending } : { pending };
    });
  });

  /** The pairs for Rust (skipped files left out) – `null` while a rule is broken. */
  readonly items = computed<readonly RenameItem[] | null>(() => {
    const req = this.request();
    if (req?.fixed) {
      const fixed = req.fixed;
      return req.sources.map((s, i) => ({ path: s.path, newName: fixed[i] ?? s.name }));
    }
    const results = this.results();
    if (!results) {
      return null;
    }
    const sources = this.ordered();
    return results.flatMap((r, i) =>
      isLeftOut(r) ? [] : [{ path: sources[i].path, newName: r.name }],
    );
  });

  readonly rows = computed(() => {
    const req = this.request();
    if (!req) {
      return [];
    }
    const errors = this.ruleErrors();
    return previewRows(
      this.ordered(),
      this.items(),
      errors.length > 0 ? errors.map((e) => e.message).join(' · ') : null,
      this.planned(),
      this.notes(),
    );
  });
  readonly summary = computed(() => summarize(this.rows()));
  /** Rust checked exactly these names. */
  readonly checked = computed(() => {
    const items = this.items();
    return items !== null && this.planned()?.items === items;
  });
  readonly canRun = computed(() => {
    const s = this.summary();
    return (
      !this.busy() &&
      this.applied() === this.rules() &&
      this.checked() &&
      s.pending === 0 &&
      s.ok > 0
    );
  });

  constructor() {
    // load what the pattern needs, whenever the entries, the keys or ExifTool change
    effect(() => {
      const req = this.request();
      const keys = this.wantedKeys();
      const ok = this.toolOk();
      untracked(() => this.syncMetadata(req, keys, ok));
    });
    // names that arrive with the metadata are checked like typed ones
    effect(() => {
      if (this.metaKeys().length > 0 && this.items() !== null && !this.anyPending()) {
        untracked(() => this.schedulePlan());
      }
    });
  }

  private stopMetadata(): void {
    if (this.metaTimer !== null) {
      clearTimeout(this.metaTimer);
      this.metaTimer = null;
    }
    this.metaSeq++; // rows still on their way are stale now
    this.metaLoad?.cancel();
    this.metaLoad = null;
    this.metaProgress.set(null);
  }

  private syncMetadata(req: MrRequest | null, keys: readonly string[], ok: boolean): void {
    this.stopMetadata();
    this.metaError.set(null);
    if (!req || keys.length === 0) {
      return;
    }
    // once per dialog, not on every keystroke: the path may have been set since
    if (!ok && this.toolAsked !== req && !this.metadata.searching()) {
      this.toolAsked = req;
      void this.metadata.rescan();
    }
    if (!ok) {
      this.metaData.set(null); // another program may answer differently
      return;
    }
    const id = keys.join('\n');
    const paths = req.sources.filter((s) => !s.isDir).map((s) => s.path);
    const data = this.metaData();
    const complete = data?.req === req && data.id === id && paths.every((p) => data.byPath.has(p));
    if (paths.length === 0 || complete) {
      return;
    }
    this.metaTimer = setTimeout(() => {
      this.metaTimer = null;
      this.readMetadata(req, id, paths, keys);
    }, META_DEBOUNCE_MS);
  }

  private readMetadata(
    req: MrRequest,
    id: string,
    paths: readonly string[],
    keys: readonly string[],
  ): void {
    const seq = ++this.metaSeq;
    const byPath = new Map<string, MetaRow>();
    this.metaData.set({ req, id, byPath });
    this.metaProgress.set({ done: 0, total: paths.length });
    const load = this.metadata.load(paths, keys, [], (rows, done, total) => {
      if (seq !== this.metaSeq) {
        return;
      }
      for (const row of rows) {
        byPath.set(row.path, row);
      }
      this.metaData.set({ req, id, byPath }); // a new object: the preview follows
      this.metaProgress.set(done < total ? { done, total } : null);
    });
    this.metaLoad = load;
    load.done.then(
      () => {
        if (seq !== this.metaSeq) {
          return;
        }
        // e.g. cancelled by someone else: rows that never arrive must not look busy
        if (paths.every((p) => byPath.has(p))) {
          this.metaProgress.set(null);
        } else {
          this.loadFailed({
            code: 'metadata_failed',
            message: 'metadata job ended without all rows',
            path: null,
          });
        }
      },
      (e: unknown) => {
        if (seq === this.metaSeq) {
          this.loadFailed(toFsError(e));
        }
      },
    );
  }

  private loadFailed(error: FsError): void {
    this.metaError.set(error);
    this.metaProgress.set(null);
    // ExifTool may be gone: then the state flips and the hint explains
    void this.metadata.rescan();
  }

  /** Reads again what failed; the cache of Rust answers for the files that were read. */
  retryMetadata(): void {
    this.metaData.set(null);
    this.syncMetadata(this.request(), this.wantedKeys(), this.toolOk());
  }

  /** "Search again" of the missing-tool hint. */
  rescanTool(): Promise<void> {
    return this.metadata.rescan();
  }

  /** Reads the tags of the first file of the selection, once per dialog. */
  async loadFileTags(): Promise<void> {
    const req = this.request();
    const first = req?.sources.find((s) => !s.isDir);
    if (!req || !first || req.fixed || this.tagsAsked === req) {
      return;
    }
    this.tagsAsked = req;
    if (!this.toolOk() && (this.metadata.tool() === null || this.toolAsked !== req)) {
      this.toolAsked = req;
      await this.metadata.rescan();
    }
    if (this.toolOk()) {
      try {
        const record = await this.metadata.readOne(first.path, 'rename');
        if (this.request() === req) {
          this.fileTags.set({ req, tags: record.tags });
        }
        return;
      } catch {
        // not readable now
      }
    }
    if (this.tagsAsked === req) {
      this.tagsAsked = null; // ask again on the next focus
    }
  }

  /** Enabled rule of the action: a folder (or a result tab) and at least one entry. */
  hasSelection(): boolean {
    const panel = this.ws.panel();
    if (!panel || this.ws.actionDir() === null) {
      return false;
    }
    return (
      selectionInDisplayOrder(panel.store.markedEntries(), panel.store.cursorEntry(), null).length >
      0
    );
  }

  async open(): Promise<void> {
    const side = this.ws.source();
    const panel = this.ws.panel(side);
    const folder = this.ws.actionDir(side);
    if (!panel || folder === null) {
      throw err(MR_TEXTS.noFolder);
    }
    const entries = selectionInDisplayOrder(
      panel.store.markedEntries(),
      panel.store.cursorEntry(),
      panel.controller()?.displayedEntries() ?? null,
    );
    if (entries.length === 0) {
      throw err(MR_TEXTS.nothingSelected);
    }
    const searchKey = panel.store.searchKey();
    // a result tab mixes folders: every hit brings its parent names from Rust
    const parents = parentNames(panel.store.listing()?.segments ?? []);
    const sources: MrSource[] = entries.map((e) => ({
      path: e.path,
      name: e.name,
      isDir: isNavigableDir(e),
      modifiedMs: e.modifiedMs,
      parents: searchKey !== null ? (e as SearchHit).parentNames : parents,
    }));
    await this.loadPresets();
    const last = this.presets().last;
    const rules = last ? sanitizeRules(last) : DEFAULT_RULES;
    this.rules.set(rules);
    this.applied.set(rules);
    this.planned.set(null);
    this.planError.set(null);
    this.runError.set(null);
    this.filter.set('all');
    this.busy.set(false);
    this.request.set({ side, folder, sources, searchKey });
    this.dialogs.show('multi-rename');
    this.schedulePlan(0);
  }

  /**
   * Mode "list" (design 071 E7): the dialog for given pairs – the preview shows exactly
   * them, Rust checks them like any names (`plan_rename`), the job and its undo are the
   * usual ones. `folder` '' if the entries come from several folders.
   */
  openFixed(args: {
    side: Side;
    folder: string;
    pairs: readonly FixedRename[];
    proposedBy?: string;
  }): void {
    if (args.pairs.length === 0) {
      throw err(MR_TEXTS.nothingSelected);
    }
    this.rules.set(DEFAULT_RULES);
    this.applied.set(DEFAULT_RULES);
    this.planned.set(null);
    this.planError.set(null);
    this.runError.set(null);
    this.filter.set('all');
    this.busy.set(false);
    this.request.set({
      side: args.side,
      folder: args.folder,
      sources: args.pairs.map((p) => p.source),
      fixed: args.pairs.map((p) => p.newName),
      ...(args.proposedBy !== undefined ? { proposedBy: args.proposedBy } : {}),
    });
    this.dialogs.show('multi-rename');
    this.schedulePlan(0);
  }

  close(): void {
    this.cancelTimer();
    if (this.applyTimer !== null) {
      clearTimeout(this.applyTimer);
      this.applyTimer = null;
    }
    this.seq++; // answers still on their way are stale now
    this.stopMetadata();
    this.metaData.set(null);
    this.fileTags.set(null);
    this.tagsAsked = null;
    this.toolAsked = null;
    this.request.set(null);
    this.planned.set(null);
    this.dialogs.close();
    // a proposal that was not confirmed ends here (no-op after `confirmed`)
    this.proposals.cancelled('multi-rename');
  }

  setRules(rules: RenameRules): void {
    this.rules.set(rules);
    this.runError.set(null);
    if (this.applyTimer !== null) {
      clearTimeout(this.applyTimer);
      this.applyTimer = null;
    }
    const large = (this.request()?.sources.length ?? 0) >= LARGE_SELECTION;
    if (!large) {
      this.applied.set(rules);
      this.schedulePlan();
      return;
    }
    // typing stays fluid: the 10 000 names follow when the input pauses
    this.applyTimer = setTimeout(() => {
      this.applyTimer = null;
      this.applied.set(this.rules());
      this.schedulePlan();
    }, ENGINE_DEBOUNCE_MS);
  }

  update(patch: Partial<RenameRules>): void {
    this.setRules({ ...this.rules(), ...patch });
  }

  // ---- Rust check ----

  private cancelTimer(): void {
    if (this.timer !== null) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }

  private schedulePlan(delay = PLAN_DEBOUNCE_MS): void {
    this.cancelTimer();
    this.timer = setTimeout(() => {
      this.timer = null;
      void this.checkNow();
    }, delay);
  }

  /** Asks Rust about the current names; an older answer never replaces a newer one. */
  async checkNow(): Promise<void> {
    const items = this.items();
    // a partial list would report names that are only taken until their file moves
    if (items === null || this.request() === null || this.anyPending()) {
      return;
    }
    const seq = ++this.seq;
    if (items.length === 0) {
      // every file is left out: nothing to ask Rust
      this.planError.set(null);
      this.planned.set({ items, plan: { rows: [], ok: 0, unchanged: 0, errors: 0 } });
      return;
    }
    const start = performance.now();
    try {
      const plan = await this.api.plan(items);
      if (seq !== this.seq) {
        return;
      }
      if (items.length >= 1000) {
        recordPerf('multi-rename plan_rename', since(start), `${items.length} entries`);
      }
      this.planError.set(null);
      this.planned.set({ items, plan });
    } catch (e) {
      if (seq === this.seq) {
        this.planError.set(toFsError(e));
      }
    }
  }

  // ---- run and undo ----

  /** Starts the rename job; the dialog closes. Errors stay in the dialog. */
  async run(): Promise<void> {
    const req = this.request();
    const items = this.items();
    if (!req || !items || !this.canRun() || this.applied() !== this.rules()) {
      return;
    }
    if (this.proposals.locked(req.proposedBy)) {
      return; // a proposal's dialog just appeared: its button is still locked
    }
    this.busy.set(true);
    const renamed = new Map<string, string>();
    const validItems: RenameItem[] = [];
    this.rows().forEach((r) => {
      if (r.status === 'ok') {
        renamed.set(r.path, r.newName);
        validItems.push({ path: r.path, newName: r.newName });
      }
    });
    if (validItems.length === 0) {
      this.busy.set(false);
      return;
    }
    let id: string;
    try {
      id = await this.jobs.start({ kind: 'rename', items: validItems });
    } catch (e) {
      this.runError.set(toFsError(e));
      this.busy.set(false);
      return;
    }
    if (!req.fixed) {
      void this.saveLast(this.applied()); // a list has no rules to remember
    }
    this.proposals.confirmed('multi-rename', id);
    this.close();
    this.busy.set(false);
    void this.jobs.whenFinished(id).then((job) => this.afterJob(job, req, renamed));
  }

  /** Unmarks the renamed entries, the cursor follows its entry, reports the result. */
  private async afterJob(
    job: JobInfo,
    req: MrRequest,
    renamed: Map<string, string>,
  ): Promise<void> {
    const store = this.ws.panel(req.side)?.store;
    const summary = job.summary;
    if (job.state === 'failed') {
      this.jobs.report(MR_TEXTS.failed(summary?.error?.message ?? ''));
    } else if (job.state === 'doneWithErrors' && summary) {
      this.jobs.report(MR_TEXTS.withErrors(summary.itemsFailed));
    } else if (job.state === 'done' && summary) {
      this.jobs.report(MR_TEXTS.done(summary.itemsDone));
    }
    if (!store || job.state === 'failed') {
      return;
    }
    if (req.searchKey) {
      // the hits carry the old names: search again (renamed entries may no longer match)
      let focus: { dir: string; name: string } | undefined;
      if (store.searchKey() === req.searchKey) {
        store.setMarked([...renamed.keys()], false);
        // a flat view keeps the cursor on the renamed entry (review 038 B7): its folder
        // and new name – the new path comes from the listing, never from joining strings
        const hit = store.cursorEntry() as SearchHit | null;
        const name = hit ? renamed.get(hit.path) : undefined;
        focus = hit && name !== undefined && hit.dir ? { dir: hit.dir, name } : undefined;
      }
      void this.search.rerun(req.searchKey, focus);
      return;
    }
    if (store.path() !== req.folder) {
      return;
    }
    const cursor = store.cursorPath();
    const follow = cursor !== null ? renamed.get(cursor) : undefined;
    store.setMarked([...renamed.keys()], false);
    if (store.navigationLocked()) {
      return;
    }
    await store.refresh();
    if (follow !== undefined && store.path() === req.folder) {
      // the new path comes from the listing (Rust), never from joining strings
      const entry = store.entries().find((e) => e.name === follow);
      if (entry) {
        store.setCursor(entry.path);
      }
    }
  }

  /** Undoes a rename job (`null` = the last one). */
  async undo(jobId: string | null): Promise<void> {
    try {
      await this.api.undo(jobId);
    } catch (e) {
      this.jobs.report(MR_TEXTS.undoFailed(errorText(toFsError(e))));
    }
  }

  // ---- presets (design 007 E9) ----

  /** The presets file changed (settings import, design 015): read it on next use. */
  invalidatePresets(): void {
    this.presetsLoaded = false;
  }

  private async loadPresets(): Promise<void> {
    if (this.presetsLoaded) {
      return;
    }
    this.presetsLoaded = true;
    try {
      const loaded = await this.api.loadPresets();
      this.presets.set(loaded.presets);
      if (loaded.warning) {
        this.jobs.report(loaded.warning);
      }
    } catch {
      // no presets (browser without backend): defaults
    }
  }

  private async store(presets: RenamePresets): Promise<void> {
    this.presets.set(presets);
    try {
      await this.api.savePresets(presets);
    } catch (e) {
      this.jobs.report(errorText(toFsError(e)));
    }
  }

  private saveLast(rules: RenameRules): Promise<void> {
    return this.store({ ...this.presets(), last: rules });
  }

  savePreset(name: string): Promise<void> {
    const n = name.trim();
    if (n === '') {
      return Promise.resolve();
    }
    const rest = this.presets().presets.filter((p) => p.name !== n);
    const presets = [...rest, { name: n, rules: this.rules() }].slice(-MAX_PRESETS);
    return this.store({ ...this.presets(), presets });
  }

  deletePreset(name: string): Promise<void> {
    const presets = this.presets().presets.filter((p) => p.name !== name);
    return this.store({ ...this.presets(), presets });
  }

  applyPreset(name: string | null): void {
    if (name === null) {
      const last = this.presets().last;
      this.setRules(last ? sanitizeRules(last) : DEFAULT_RULES);
      return;
    }
    const preset = this.presets().presets.find((p) => p.name === name);
    if (preset) {
      this.setRules(sanitizeRules(preset.rules));
    }
  }

  reset(): void {
    this.setRules(DEFAULT_RULES);
  }
}
