import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ClipboardApi } from '../../core/os/clipboard';
import { describeFsError } from '../../core/fs/fs-error';
import { Properties } from '../../core/preview/preview.models';
import { Modal } from '../../shared/dialog/modal';
import { DialogKey } from '../../shared/dialog/dialog-key';
import { formatSize } from '../../shared/format';
import { modeOctal, modeString } from './permissions';
import { PV_TEXTS } from './preview-texts';
import { PropertiesStore, PropertiesTab } from './properties.store';
import { isViewableFile } from './viewer.store';
import { MetadataView } from './views/metadata-view';
import { ActionService } from '../../core/actions/action.service';
import { AttributesStore } from '../attributes/attributes.store';
import { HOST } from '../../core/host/host';

const TABS: readonly PropertiesTab[] = ['general', 'metadata'];

const dateTime = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'medium' });

export interface PropertyRow {
  readonly label: string;
  readonly value: string;
}

/** Plain text for the Copy button: the name, then `label: value` per row (pure; tested). */
export function propertiesText(
  name: string,
  rows: readonly PropertyRow[],
  folderSize: string | null,
): string {
  const lines = [name, ...rows.map((r) => `${r.label}: ${r.value}`)];
  if (folderSize) {
    // two lines in the dialog, one in the clipboard
    lines.push(`${PV_TEXTS.size}: ${folderSize.replace(/\n/g, ' ')}`);
  }
  return lines.join('\n');
}

/** Rows of the properties dialog (pure; tested). */
export function propertyRows(p: Properties): PropertyRow[] {
  const t = PV_TEXTS;
  const date = (ms: number | null) => (ms === null ? t.unknown : dateTime.format(new Date(ms)));
  const rows: PropertyRow[] = [
    { label: t.name, value: p.name },
    { label: t.path, value: p.path },
    {
      label: t.type,
      value:
        t.kinds[p.kind] +
        (p.targetKind ? ` → ${t.kinds[p.targetKind]}` : '') +
        (p.format ? ` · ${p.format.label}${p.format.mime ? ` (${p.format.mime})` : ''}` : ''),
    },
  ];
  if (p.linkTarget !== null) {
    rows.push({
      label: t.linkTarget,
      value: p.linkTarget + (p.targetKind === null ? ` ${t.dangling}` : ''),
    });
  }
  if (p.size !== null) {
    rows.push({ label: t.size, value: `${formatSize(p.size)} (${t.bytes(p.size)})` });
  }
  rows.push(
    { label: t.created, value: date(p.createdMs) },
    { label: t.modified, value: date(p.modifiedMs) },
    { label: t.accessed, value: date(p.accessedMs) },
  );
  if (p.unix) {
    const u = p.unix;
    rows.push(
      { label: t.permissions, value: `${modeString(u.mode)} (${modeOctal(u.mode)})` },
      { label: t.owner, value: `${u.owner ?? u.uid} : ${u.group ?? u.gid}` },
    );
  }
  if (p.windows) {
    const w = p.windows;
    const flags = [
      [w.readonly, t.readonly],
      [w.hidden, t.hidden],
      [w.system, t.system],
      [w.archive, t.archive],
    ] as const;
    rows.push({
      label: t.attributes,
      value:
        flags
          .filter(([on]) => on)
          .map(([, l]) => l)
          .join(', ') || t.unknown,
    });
  } else if (!p.unix) {
    rows.push({ label: t.readonly, value: p.readonly ? t.yes : t.no });
  }
  return rows;
}

/** Properties (Alt+Enter, design 010 E5) – read only. */
@Component({
  selector: 'app-properties-dialog',
  imports: [Modal, DialogKey, MetadataView],
  template: `
    @if (s.entry(); as entry) {
      <app-modal
        [heading]="t.propertiesTitle(entry.name)"
        width="min(40rem, 92vw)"
        (closed)="s.close()"
      >
        <div
          class="tabs"
          role="tablist"
          [attr.aria-label]="t.propertiesTitle(entry.name)"
          [hidden]="tabs.length < 2"
        >
          @for (tab of tabs; track tab) {
            <button
              type="button"
              role="tab"
              class="tab"
              [id]="'fnf-prop-tab-' + tab"
              [attr.aria-controls]="'fnf-prop-panel-' + tab"
              [attr.aria-selected]="s.tab() === tab"
              [attr.tabindex]="s.tab() === tab ? 0 : -1"
              (click)="s.tab.set(tab)"
              (keydown)="onTabKey($event)"
            >
              {{ tab === 'general' ? t.tabGeneral : t.tabMetadata }}
            </button>
          }
        </div>
        <div
          class="panel"
          role="tabpanel"
          id="fnf-prop-panel-general"
          aria-labelledby="fnf-prop-tab-general"
          [hidden]="s.tab() !== 'general'"
        >
          @if (s.props(); as p) {
            <dl class="props">
              @for (r of rows(); track r.label) {
                <dt>{{ r.label }}</dt>
                <dd>{{ r.value }}</dd>
              }
              @if (p.kind === 'directory') {
                <dt>{{ t.size }}</dt>
                <dd class="size">
                  @switch (s.size().state) {
                    @case ('running') {
                      <span class="counting">{{ countingText() }}</span>
                      <button
                        appDialogKey="secondary:S"
                        type="button"
                        class="btn"
                        (click)="s.cancelSize()"
                      >
                        {{ t.cancel }}
                      </button>
                    }
                    @case ('done') {
                      <span aria-live="polite">{{ sizeText() }}</span>
                    }
                    @default {
                      <button
                        appDialogKey="secondary:S"
                        type="button"
                        class="btn"
                        (click)="s.calcSize()"
                      >
                        {{ t.calcSize }}
                      </button>
                      @if (sizeError(); as e) {
                        <span class="error">{{ e }}</span>
                      }
                    }
                  }
                </dd>
              }
            </dl>
          } @else if (s.error(); as e) {
            <p class="error" role="alert">{{ describe(e) }} – {{ e.message }}</p>
          } @else {
            <p class="hint">{{ t.loading }}</p>
          }
        </div>
        <div
          class="panel"
          role="tabpanel"
          id="fnf-prop-panel-metadata"
          aria-labelledby="fnf-prop-tab-metadata"
          [hidden]="s.tab() !== 'metadata'"
        >
          @if (s.tab() === 'metadata') {
            <app-metadata-view [path]="metaPath()" slot="properties" />
          }
        </div>
        <div class="buttons">
          <span class="status" role="status">{{ copied() ? t.copied : '' }}</span>
          <button
            appDialogKey="secondary:O"
            type="button"
            class="btn"
            [disabled]="!s.props() || s.tab() !== 'general'"
            (click)="copy()"
          >
            {{ t.copy }}
          </button>
          @if (canChange()) {
            <button
              appDialogKey="secondary:N"
              type="button"
              class="btn"
              [title]="t.changeAttributesHint"
              (click)="change()"
            >
              {{ t.changeAttributes }}
            </button>
          }
          <button
            appDialogKey="primary"
            type="button"
            class="btn primary"
            data-autofocus
            (click)="s.close()"
          >
            {{ t.close }}
          </button>
        </div>
      </app-modal>
    }
  `,
  styles: `
    .tabs {
      display: flex;
      gap: var(--spacing-1);
      border-bottom: var(--border-width) solid var(--color-border);
    }
    .tab {
      padding: var(--spacing-1) var(--spacing-3);
      font: inherit;
      color: var(--color-muted);
      background: none;
      border: 0;
      border-bottom: 2px solid transparent;
      cursor: pointer;
    }
    .tab[aria-selected='true'] {
      color: inherit;
      border-bottom-color: var(--color-accent);
    }
    .tab:focus-visible {
      outline: var(--focus-ring-width) solid var(--color-focus);
    }
    /* one size for both tabs; each scrolls inside */
    .panel {
      height: min(26rem, 50vh);
      overflow: auto;
    }
    .panel[hidden] {
      display: none;
    }
    .props {
      display: grid;
      grid-template-columns: max-content 1fr;
      gap: var(--spacing-2) var(--spacing-3);
      align-items: baseline;
      margin: 0;
      font-size: var(--font-size-sm);
    }
    dt {
      color: var(--color-muted);
    }
    dd {
      margin: 0;
      overflow-wrap: anywhere;
      user-select: text;
    }
    /* two lines of text or one button: the row keeps its height in every state */
    .size {
      display: flex;
      align-items: center;
      gap: var(--spacing-2);
      min-height: max(var(--control-height), 2lh);
      white-space: pre-line;
    }
    .counting {
      font-variant-numeric: tabular-nums;
    }
    .hint {
      margin: 0;
      font-size: var(--font-size-xs);
      color: var(--color-muted);
    }
    .error {
      color: var(--color-danger);
      margin: 0;
    }
    .buttons {
      display: flex;
      justify-content: flex-end;
      align-items: center;
      gap: var(--spacing-2);
      margin-top: var(--spacing-4);
    }
    .status {
      margin-right: auto;
      font-size: var(--font-size-sm);
      color: var(--color-muted);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PropertiesDialog {
  protected readonly s = inject(PropertiesStore);
  private readonly attrs = inject(AttributesStore);
  private readonly actions = inject(ActionService);
  private readonly clipboard = inject(ClipboardApi);
  protected readonly copied = signal(false);
  /** "Change…" (design 024 E1): not for links, not where the action is off (archive, unchecked). */
  protected readonly canChange = computed(() => {
    const e = this.s.entry();
    return (
      !!e && e.kind !== 'symlink' && this.actions.state('OPEN_CHANGE_ATTRIBUTES_DLG') === 'ready'
    );
  });

  protected readonly tabs = inject(HOST).metadata ? TABS : TABS.filter((t) => t !== 'metadata');
  /** Only files have metadata; a folder shows "not available". */
  protected readonly metaPath = computed(() => {
    const e = this.s.entry();
    return e && isViewableFile(e) ? e.path : null;
  });

  /** ←/→, Home and End between the tabs, selecting at once (APG tabs). */
  protected onTabKey(evt: KeyboardEvent): void {
    const at = TABS.indexOf(this.s.tab());
    const to: Readonly<Record<string, number>> = {
      ArrowLeft: at - 1,
      ArrowRight: at + 1,
      Home: 0,
      End: TABS.length - 1,
    };
    const next = to[evt.key];
    if (next === undefined || evt.altKey || evt.ctrlKey || evt.metaKey) {
      return;
    }
    evt.preventDefault();
    const tab = TABS[(next + TABS.length) % TABS.length];
    this.s.tab.set(tab);
    const list = (evt.target as HTMLElement).parentElement;
    list?.querySelector<HTMLElement>(`#fnf-prop-tab-${tab}`)?.focus();
  }

  /** Hands the entry over to the change-attributes dialog (the focus returns to the list). */
  protected change(): void {
    const entry = this.s.entry();
    if (entry) {
      this.s.release();
      void this.attrs.openFor([entry]);
    }
  }
  /** Copy: the shown properties as text (like About). */
  protected async copy(): Promise<void> {
    const entry = this.s.entry();
    if (!entry || !this.s.props()) {
      return;
    }
    try {
      await this.clipboard.writeText(
        propertiesText(entry.name, this.rows(), this.sizeText() || null),
      );
      this.copied.set(true);
    } catch {
      // clipboard not available – the text stays visible in the dialog
    }
  }

  protected readonly t = PV_TEXTS;
  protected readonly describe = describeFsError;
  protected readonly rows = computed(() => {
    const p = this.s.props();
    return p ? propertyRows(p) : [];
  });
  protected readonly sizeText = computed(() => {
    const st = this.s.size();
    return st.state === 'done'
      ? this.t.dirSize(st.size.bytes, st.size.files, st.size.dirs, st.size.unreadable)
      : '';
  });
  /** While the job runs: the totals so far, growing about every 100 ms. */
  protected readonly countingText = computed(() => {
    const c = this.s.counted();
    return c ? this.t.dirSizeSoFar(c.bytes, c.files, c.dirs) : this.t.calculating;
  });
  protected readonly sizeError = computed(() => {
    const st = this.s.size();
    return st.state === 'failed' && st.error ? describeFsError(st.error) : null;
  });
}
