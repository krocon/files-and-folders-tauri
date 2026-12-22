import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  input,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { describeFsError, toFsError } from '../../../core/fs/fs-error';
import { FsError } from '../../../core/fs/fs.models';
import { MetaRecord, ReadSlot } from '../../../core/metadata/metadata.models';
import { ClipboardApi } from '../../../core/os/clipboard';
import { GridColumn, PreviewGrid } from '../../../shared/preview-grid/preview-grid';
import { Tips } from '../../../shared/tooltip/tips';
import { MetadataMissing } from '../../metadata/metadata-missing';
import { MetadataStore } from '../../metadata/metadata.store';
import { filterRows, metaRows, MetaOrder, orderRows } from '../metadata-rows';
import { PV_TEXTS } from '../preview-texts';

/** Quiet after a new path before it is read – stepping through files reads none in passing. */
const METADATA_DEBOUNCE_MS = 300;

type State =
  | { readonly kind: 'loading' | 'unreadable' | 'unavailable' }
  | { readonly kind: 'record'; readonly record: MetaRecord }
  | { readonly kind: 'error'; readonly error: FsError };

function columns(): readonly GridColumn[] {
  const t = PV_TEXTS;
  return [
    { property: 'group', label: t.metaGroup, width: 110 },
    { property: 'tag', label: t.metaTag, width: 180 },
    { property: 'value', label: t.metaValue, width: null, tooltip: true },
  ];
}

/**
 * All metadata of one file as a table (design 083 E-m): viewer, quick view and properties.
 * It reads only while it exists – the hosts create it only where it is visible.
 * `path` `null`: nothing to read here (a folder).
 */
@Component({
  selector: 'app-metadata-view',
  imports: [MetadataMissing, PreviewGrid, Tips],
  template: `
    <app-metadata-missing
      [tool]="metadata.tool()"
      [searching]="metadata.searching()"
      [canInstall]="metadata.canInstall()"
      [installing]="metadata.installing()"
      [installLines]="metadata.installLines()"
      [installError]="metadata.installError()"
      (rescan)="metadata.rescan()"
      (install)="metadata.install()"
      (homepage)="metadata.openHomepage()"
    />
    @if (path() === null) {
      <p class="note">{{ t.metaUnavailable }}</p>
    } @else if (ready()) {
      <div class="bar">
        <input
          type="search"
          class="filter"
          data-own-enter
          spellcheck="false"
          autocomplete="off"
          [attr.aria-label]="t.metaFilter"
          [placeholder]="t.metaFilter"
          [value]="query()"
          (input)="setQuery($event)"
        />
        <button data-no-dialog-key type="button" class="btn order" (click)="toggleOrder()">
          {{ order() === 'file' ? t.metaOrderFile : t.metaOrderName }}
        </button>
      </div>
      <!-- stays in every state: the focus survives the next file -->
      <div
        #grid
        class="grid"
        tabindex="0"
        role="group"
        appTips
        [attr.aria-label]="t.metaTable"
        [attr.aria-busy]="state().kind === 'loading'"
        (keydown)="onKeydown($event)"
      >
        @if (message(); as text) {
          <p class="note" role="status">{{ text }}</p>
        } @else {
          <app-preview-grid
            [columns]="columns"
            [rows]="rows()"
            [activeIndex]="activeIndex()"
            (rowClick)="select($event.index)"
          />
        }
      </div>
      <div class="foot">
        <span class="status" role="status">{{ status() }}</span>
        <button
          data-no-dialog-key
          type="button"
          class="btn copy-value"
          [attr.aria-disabled]="copyable() === null ? 'true' : null"
          (click)="copyValue()"
        >
          {{ t.metaCopyValue }}
        </button>
        <button
          data-no-dialog-key
          type="button"
          class="btn copy-placeholder"
          [attr.aria-disabled]="placeholder() === null ? 'true' : null"
          (click)="copyPlaceholder()"
        >
          {{ t.metaCopyPlaceholder(placeholder()) }}
        </button>
      </div>
    }
  `,
  styleUrl: './metadata-view.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MetadataView {
  readonly path = input.required<string | null>();
  /** The host: its next read ends the one still running for it. */
  readonly slot = input.required<ReadSlot>();

  protected readonly metadata = inject(MetadataStore);
  private readonly clipboard = inject(ClipboardApi);
  protected readonly t = PV_TEXTS;
  protected readonly columns = columns();
  private readonly grid = viewChild<ElementRef<HTMLElement>>('grid');

  protected readonly ready = computed(() => this.metadata.tool()?.tool.state === 'ok');
  /** The answer and the path it is about. */
  private readonly answer = signal<{ path: string; state: State } | null>(null);
  /** Loading from the moment the path changes: never the rows of another file. */
  protected readonly state = computed<State>(() => {
    const a = this.answer();
    return a && a.path === this.path() ? a.state : { kind: 'loading' };
  });
  protected readonly query = signal('');
  protected readonly order = signal<MetaOrder>('file');
  /** Position in the record of the chosen tag – it survives sorting and filtering. */
  private readonly chosen = signal(0);
  protected readonly status = signal('');
  private seq = 0;
  private timer: ReturnType<typeof setTimeout> | undefined;
  private lastPath: string | null | undefined;

  private readonly all = computed(() => {
    const s = this.state();
    return s.kind === 'record'
      ? metaRows(s.record.tags, { binary: this.t.metaBinary, cut: this.t.metaCut })
      : [];
  });
  protected readonly rows = computed(() =>
    orderRows(filterRows(this.all(), this.query()), this.order()),
  );
  protected readonly activeIndex = computed(() => {
    const rows = this.rows();
    const at = rows.findIndex((r) => r.index === this.chosen());
    return at >= 0 ? at : rows.length > 0 ? 0 : -1;
  });
  private readonly active = computed(() => this.rows()[this.activeIndex()] ?? null);
  protected readonly placeholder = computed(() => this.active()?.placeholder ?? null);
  /** The value of the active row as ExifTool gave it; `null`: nothing to copy. */
  protected readonly copyable = computed(() => {
    const s = this.state();
    const row = this.active();
    return s.kind === 'record' && row && !row.binary ? s.record.tags[row.index].text : null;
  });
  protected readonly message = computed(() => {
    const s = this.state();
    switch (s.kind) {
      case 'loading':
        return this.t.loading;
      case 'unreadable':
        return this.t.metaUnreadable;
      case 'unavailable':
        return this.t.metaUnavailable;
      case 'error':
        return describeFsError(s.error);
      case 'record':
        return s.record.tags.length === 0 ? this.t.metaNone : null;
    }
  });

  constructor() {
    // also after "missing": it may have been installed or configured since
    if (!this.ready() && !this.metadata.searching()) {
      void this.metadata.rescan();
    }
    effect(() => {
      const path = this.path();
      const ready = this.ready();
      untracked(() => this.follow(path, ready));
    });
    inject(DestroyRef).onDestroy(() => {
      this.seq++;
      clearTimeout(this.timer);
    });
  }

  /** The first path is read at once, every later one after a quiet. */
  private follow(path: string | null, ready: boolean): void {
    const moved = this.lastPath !== undefined && path !== this.lastPath;
    this.lastPath = path;
    clearTimeout(this.timer);
    const seq = ++this.seq;
    this.answer.set(null);
    this.chosen.set(0);
    this.status.set('');
    if (path === null || !ready) {
      return;
    }
    if (moved) {
      this.timer = setTimeout(() => void this.load(path, seq), METADATA_DEBOUNCE_MS);
    } else {
      void this.load(path, seq);
    }
  }

  private async load(path: string, seq: number): Promise<void> {
    let next: State;
    try {
      const record = await this.metadata.readOne(path, this.slot());
      next = record.state === 'ok' ? { kind: 'record', record } : { kind: 'unreadable' };
    } catch (err) {
      const error = toFsError(err);
      next =
        error.code === 'metadata_unsupported' || error.code === 'remote_unsupported'
          ? { kind: 'unavailable' }
          : { kind: 'error', error };
      // ExifTool went away since the last search: ask again, the hint offers the way out
      if (error.code === 'metadata_tool_missing' || error.code === 'metadata_tool_too_old') {
        void this.metadata.rescan();
      }
    }
    if (seq === this.seq) {
      this.answer.set({ path, state: next });
    }
  }

  protected setQuery(evt: Event): void {
    this.query.set((evt.target as HTMLInputElement).value);
    this.status.set('');
  }

  protected toggleOrder(): void {
    this.order.update((o) => (o === 'file' ? 'name' : 'file'));
  }

  /** A click in the table: the focus goes to the area that hears the arrows. */
  protected select(index: number): void {
    const row = this.rows()[index];
    if (row) {
      this.chosen.set(row.index);
      this.status.set('');
    }
    this.grid()?.nativeElement.focus();
  }

  /**
   * Arrows, Home and End move the active row (a widget of its own, CLAUDE.md §4).
   * Public: the viewer hands on the keys of its content area.
   */
  onKeydown(evt: KeyboardEvent): void {
    if (this.rows().length === 0 || evt.altKey || evt.ctrlKey || evt.metaKey || evt.shiftKey) {
      return;
    }
    const last = this.rows().length - 1;
    const at = this.activeIndex();
    let next: number;
    switch (evt.key) {
      case 'ArrowUp':
        next = at - 1;
        break;
      case 'ArrowDown':
        next = at + 1;
        break;
      case 'Home':
        next = 0;
        break;
      case 'End':
        next = last;
        break;
      default:
        return;
    }
    evt.preventDefault();
    evt.stopPropagation();
    const row = this.rows()[Math.max(0, Math.min(last, next))];
    if (row) {
      this.chosen.set(row.index);
      this.status.set('');
    }
  }

  protected copyValue(): void {
    void this.copy(this.copyable());
  }

  protected copyPlaceholder(): void {
    void this.copy(this.placeholder());
  }

  private async copy(text: string | null): Promise<void> {
    if (text === null) {
      return;
    }
    try {
      await this.clipboard.writeText(text);
      this.status.set(this.t.copied);
    } catch {
      // clipboard not available – the value stays visible in the table
    }
  }
}
