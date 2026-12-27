import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { describeFsError } from '../../core/fs/fs-error';
import { formatSize } from '../../shared/format';
import { PreviewContent } from './preview-content';
import { previewNotes } from './preview-notes';
import { PV_TEXTS } from './preview-texts';
import { QuickViewStore } from './quick-view.store';
import { WorkspaceStore } from '../workspace/workspace.store';
import { isViewableFile } from './viewer.store';
import { MetadataView } from './views/metadata-view';
import { HOST } from '../../core/host/host';

/** Quick view in the target panel (design 010 E4); shown by `FilePanel`. */
@Component({
  selector: 'app-quick-view',
  imports: [PreviewContent, MetadataView],
  template: `
    <div class="head">
      <strong>{{ t.quickViewLabel }}</strong>
      @if (q.entry(); as e) {
        <span class="name" [attr.title]="e.path">{{ e.name }}</span>
        <span class="meta">{{ meta() }}</span>
      }
      @if (hasMetadata) {
        <button
          type="button"
          class="pane-toggle"
          [attr.aria-pressed]="q.pane() === 'metadata'"
          (click)="q.togglePane()"
        >
          {{ t.metaPane }}
        </button>
      }
      <button
        type="button"
        class="close"
        [attr.aria-label]="t.quickViewClose"
        [title]="t.quickViewClose"
        (click)="q.toggle()"
      >
        &times;
      </button>
    </div>
    @if (q.pane() === 'content') {
      @for (n of notes(); track n) {
        <p class="note">{{ n }}</p>
      }
    }
    <div class="body" [attr.aria-busy]="q.pane() === 'content' && q.loading()">
      @if (q.pane() === 'metadata') {
        @if (q.metaEntry()) {
          <app-metadata-view [path]="metaPath()" slot="quick" />
        } @else {
          <p class="note">{{ t.quickViewEmpty }}</p>
        }
      } @else if (q.error(); as e) {
        <p class="note error">{{ describe(e) }}</p>
      } @else if (q.preview(); as p) {
        <app-preview-content [preview]="p" [context]="q.context" />
      } @else if (!q.loading()) {
        <p class="note">{{ t.quickViewEmpty }}</p>
      }
    </div>
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      height: 100%;
      min-height: 0;
      background: var(--color-list-bg);
    }
    .head {
      display: flex;
      gap: var(--spacing-2);
      align-items: baseline;
      padding: var(--spacing-1) var(--spacing-2);
      font-size: var(--font-size-sm);
      border-bottom: var(--border-width) solid var(--color-border);
    }
    .name {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .pane-toggle {
      align-self: center;
      margin-left: auto;
      padding: 0 var(--spacing-1);
      font: inherit;
      color: var(--color-muted);
      background: none;
      border: var(--border-width) solid var(--color-border);
      border-radius: var(--radius-sm);
      cursor: pointer;
    }
    .pane-toggle[aria-pressed='true'] {
      color: var(--color-selection-text);
      background: var(--color-selection);
    }
    .meta + .pane-toggle {
      margin-left: 0;
    }
    .close {
      align-self: center;
      padding: 0 var(--spacing-1);
      font: inherit;
      font-size: 1.25rem;
      line-height: 1;
      color: var(--color-muted);
      background: none;
      border: 0;
      border-radius: var(--radius-sm);
      cursor: pointer;
    }
    .close:hover,
    .close:focus-visible {
      color: inherit;
      background: color-mix(in srgb, currentColor 15%, transparent);
    }
    .meta {
      margin-left: auto;
      color: var(--color-muted);
      white-space: nowrap;
    }
    .note {
      margin: var(--spacing-1) var(--spacing-2);
      font-size: var(--font-size-xs);
      color: var(--color-muted);
    }
    .error {
      color: var(--color-danger);
    }
    .body {
      flex: 1;
      min-height: 0;
      overflow: auto;
      padding: var(--spacing-1);
    }
    app-preview-content {
      height: 100%;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    role: 'region',
    '[attr.aria-label]': 't.quickViewLabel',
    '(click)': 'returnFocus($event)',
  },
})
export class QuickView {
  protected readonly q = inject(QuickViewStore);
  protected readonly hasMetadata = inject(HOST).metadata;
  private readonly ws = inject(WorkspaceStore);
  protected readonly t = PV_TEXTS;
  protected readonly describe = describeFsError;
  /**
   * A button here takes the focus from the file list (or destroys itself): the arrows
   * would stop moving the cursor. Table and filter keep it – the user works there.
   */
  protected returnFocus(evt: Event): void {
    if ((evt.target as Element).closest('button')) {
      this.ws.requestFocus(this.ws.activeSide());
    }
  }

  /** Only files have metadata here; a folder shows "not available". */
  protected readonly metaPath = computed(() => {
    const e = this.q.metaEntry();
    return e && isViewableFile(e) ? e.path : null;
  });
  protected readonly notes = computed(() =>
    previewNotes(this.q.preview(), this.q.entry()?.name ?? ''),
  );
  protected readonly meta = computed(() => {
    const p = this.q.preview();
    return p && p.kind !== 'directory' && p.kind !== 'other'
      ? `${p.format.label} · ${formatSize(p.size)}`
      : p?.kind === 'directory'
        ? this.t.folder
        : '';
  });
}
