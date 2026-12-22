import { computed, inject, Injectable, signal } from '@angular/core';
import { isNavigableDir } from '../../core/fs/fs.models';
import { Side } from '../../core/session/session.models';
import { DialogService } from '../../shared/dialog/dialog.service';
import { WorkspaceStore } from '../workspace/workspace.store';
import { MetadataStore } from '../metadata/metadata.store';
import {
  DEFAULT_FORM,
  errorField,
  FindForm,
  FormError,
  formToCriteria,
  hasMetaRows,
  META_ROWS,
} from './find-form';
import { SEARCH_TEXTS } from './search-texts';
import { MAX_TEMPLATES, SearchStore } from './search.store';
import { errorText } from '../../core/fs/fs-error';

/** What the find dialog works on. */
export interface FindRequest {
  readonly side: Side;
  /** The panel's folder, or the folders of the result tab it was opened from. */
  readonly folder: readonly string[];
  /** Marked folders of the panel (search in them instead). */
  readonly marked: readonly string[];
  /** Opened from a result tab: run again in that tab unless "new tab" is chosen. */
  readonly reuse: { readonly tabId: string; readonly key: string } | null;
}

/**
 * The find dialog (OPEN_FIND_DLG, Alt+F7, design 009 E5): builds the request
 * from the active panel, keeps the fields for the session and starts the search.
 */
@Injectable({ providedIn: 'root' })
export class FindStore {
  private readonly ws = inject(WorkspaceStore);
  private readonly search = inject(SearchStore);
  private readonly dialogs = inject(DialogService);

  readonly request = signal<FindRequest | null>(null);
  readonly form = signal<FindForm>(DEFAULT_FORM);
  readonly where = signal<'folder' | 'marked'>('folder');
  readonly newTab = signal(true);
  readonly error = signal<FormError | null>(null);
  readonly busy = signal(false);

  private readonly metadata = inject(MetadataStore);
  /** The metadata section of the dialog (design 083). */
  readonly metaOpen = signal(false);
  /** ExifTool was looked for and cannot be used: the conditions are off. */
  readonly metaOff = computed(() => {
    const tool = this.metadata.tool();
    return tool !== null && tool.tool.state !== 'ok';
  });
  /** The question of this dialog opening; `null` = not asked yet. */
  private toolAnswer: Promise<void> | null = null;

  /** A folder or a result tab is shown on the active side. */
  canOpen(): boolean {
    const side = this.ws.activeSide();
    return this.ws.panel(side)?.store.path() != null || !!this.ws.activeTab(side).search;
  }

  open(): void {
    const side = this.ws.activeSide();
    const store = this.ws.panel(side)?.store;
    const tab = this.ws.activeTab(side);
    const result = tab.search ? this.search.result(tab.search.key) : undefined;
    let folder: readonly string[];
    let reuse: FindRequest['reuse'] = null;
    if (tab.search && result) {
      folder = result.criteria.roots;
      reuse = { tabId: tab.id, key: tab.search.key };
      if (result.form) {
        this.form.set(result.form);
      }
    } else {
      const path = store?.path() ?? null;
      if (path === null) {
        return;
      }
      folder = [path];
    }
    const marked = (store?.markedEntries() ?? [])
      .filter((e) => isNavigableDir(e) && !e.lossyName)
      .map((e) => e.path);
    this.where.set(marked.length > 0 && !reuse ? 'marked' : 'folder');
    this.newTab.set(reuse === null);
    this.error.set(null);
    this.toolAnswer = null;
    this.metaOpen.set(false);
    this.request.set({ side, folder, marked, reuse });
    this.dialogs.show('find');
    if (hasMetaRows(this.form())) {
      this.showMeta();
    }
  }

  /** Opens the metadata section; ExifTool is asked for once per dialog opening. */
  showMeta(): void {
    this.metaOpen.set(true);
    void this.askTool();
  }

  rescanTool(): void {
    this.toolAnswer = this.metadata.rescan();
  }

  private askTool(): Promise<void> {
    return (this.toolAnswer ??= this.metadata.rescan());
  }

  /** The conditions cannot be edited without ExifTool – but removed. */
  clearMeta(): void {
    this.update(
      Object.fromEntries(
        META_ROWS.flatMap((r) => [r.key, r.op, r.value]).map((k) => [k, DEFAULT_FORM[k]]),
      ),
    );
  }

  update(patch: Partial<FindForm>): void {
    this.form.update((f) => ({ ...f, ...patch }));
    this.error.set(null);
  }

  /** A recent search or template: its fields (the folders stay). */
  apply(form: FindForm): void {
    this.form.set(form);
    this.error.set(null);
    if (hasMetaRows(form)) {
      this.showMeta();
    }
  }

  /** Saves the fields as an own template (kept in the settings, design 022 E8). */
  saveTemplate(label: string): boolean {
    const ok = this.search.saveTemplate(label, this.form());
    if (!ok && label.trim()) {
      this.error.set({ field: 'name', message: SEARCH_TEXTS.templatesFull(MAX_TEMPLATES) });
    }
    return ok;
  }

  async run(): Promise<void> {
    const req = this.request();
    if (!req || this.busy()) {
      return;
    }
    const roots = this.where() === 'marked' && req.marked.length > 0 ? req.marked : req.folder;
    if (roots.length === 0) {
      this.error.set({ field: 'name', message: SEARCH_TEXTS.noFolder });
      return;
    }
    this.busy.set(true);
    try {
      if (hasMetaRows(this.form())) {
        await this.askTool();
        // closed meanwhile (or opened anew): this run is not wanted any more
        if (this.request() !== req) {
          return;
        }
        if (this.metadata.tool()?.tool.state !== 'ok') {
          this.showMeta();
          this.error.set({ field: 'metadata', message: SEARCH_TEXTS.metaBlocked });
          return;
        }
      }
      const built = formToCriteria(this.form(), roots);
      if ('error' in built) {
        if (built.error.field.startsWith('meta')) {
          this.showMeta();
        }
        this.error.set(built.error);
        return;
      }
      const reuse = this.newTab() ? null : req.reuse;
      const error = await this.search.search(built.criteria, req.side, reuse, this.form());
      if (error) {
        // without a regular expression for the name, a refused pattern is a condition's
        const ofMeta =
          error.code === 'invalid_pattern' &&
          built.criteria.metadata !== undefined &&
          built.criteria.nameMode !== 'regex';
        const field = ofMeta ? 'metadata' : (errorField(error) ?? 'name');
        this.error.set({ field, message: errorText(error) });
        return;
      }
      this.close();
    } finally {
      this.busy.set(false);
    }
  }

  close(): void {
    if (this.request()) {
      this.request.set(null);
      this.dialogs.close();
    }
  }
}
