import {
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  inject,
  viewChild,
} from '@angular/core';
import { describeFsError } from '../../core/fs/fs-error';
import { FsError } from '../../core/fs/fs.models';
import { Modal } from '../../shared/dialog/modal';
import { DialogKey } from '../../shared/dialog/dialog-key';
import { GridColumn, PreviewGrid } from '../../shared/preview-grid/preview-grid';
import { MetadataMissing } from '../metadata/metadata-missing';
import { MetadataStore } from '../metadata/metadata.store';
import { insertAt } from '../multirename/multirename-logic';
import { GROUP_MODES, GroupMode, META_PATTERN_MAX, MIN_SIZES } from './group-engine';
import { GF_TEXTS } from './groupfiles-texts';
import { GroupFilesStore, GroupRow } from './groupfiles.store';
import { HOST } from '../../core/host/host';

const LABEL_ID = 'fnf-gf-preview-label';
const PATTERN_ERROR_ID = 'fnf-gf-pattern-error';
/** Offered by "Insert…"; the labelled ones are date parts. */
const DATE_TOKENS = [
  { token: '[=@taken;Y]', label: 'year' },
  { token: '[=@taken;YM]', label: 'yearMonth' },
  { token: '[=@taken;D]', label: 'day' },
] as const;
const TAG_TOKENS = ['[=Artist]', '[=Album]', '[=Model]'] as const;

const COLUMNS: readonly GridColumn[] = [
  { property: 'nr', label: GF_TEXTS.colNr, width: 56, align: 'end' },
  { property: 'name', label: GF_TEXTS.colName, width: null },
  { property: 'group', label: GF_TEXTS.colGroup, width: 260 },
  { property: 'info', label: GF_TEXTS.colInfo, width: 240 },
];

function rowClass(r: GroupRow): string | null {
  return r.status === 'error' ? 'fnf-mr-error' : r.status === 'ok' ? null : 'fnf-mr-unchanged';
}

/**
 * Group files (OPEN_GROUPFILES_DLG, design 008 §4): mode, options, root,
 * preview grid; Copy or Move start one `group` job (conflicts via 005).
 * Strg/⌘+Enter = Move (legacy default action).
 */
@Component({
  selector: 'app-group-files-dialog',
  imports: [Modal, DialogKey, PreviewGrid, MetadataMissing],
  template: `
    @if (gf.request(); as req) {
      <app-modal [heading]="heading()" width="min(64rem, 92vw)" height="86vh" (closed)="gf.close()">
        <div class="tool">
          <div class="row">
            <label class="field">
              <span>{{ t.mode }}</span>
              <select data-autofocus [value]="o().mode" (change)="setMode($event)">
                @for (m of modes; track m) {
                  <option [value]="m" [selected]="m === o().mode">{{ t.modes[m] }}</option>
                }
              </select>
            </label>
            @if (o().mode === 'newFolder') {
              <label class="field grow">
                <span>{{ t.newFolder }}</span>
                <input
                  type="text"
                  spellcheck="false"
                  autocomplete="off"
                  [value]="o().newFolder"
                  (input)="gf.update({ newFolder: text($event) })"
                />
              </label>
            } @else {
              <label class="field">
                <span>{{ t.minSize }}</span>
                <select (change)="gf.update({ minSize: +text($event) })">
                  @for (n of minSizes; track n) {
                    <option [value]="n" [selected]="n === o().minSize">
                      {{ n === 0 ? t.minSizeNone : n }}
                    </option>
                  }
                </select>
              </label>
            }
          </div>
          @if (o().mode === 'metadata') {
            <!-- takes its room from the preview: the window keeps its size -->
            <div class="meta">
              <div class="row">
                <label class="field grow">
                  <span>{{ t.pattern }}</span>
                  <input
                    #pattern
                    data-testid="gf-pattern"
                    type="text"
                    [attr.maxlength]="patternMax"
                    spellcheck="false"
                    autocomplete="off"
                    [value]="o().metaPattern"
                    [attr.aria-invalid]="gf.patternError() !== null"
                    [attr.aria-describedby]="patternErrorId"
                    (input)="gf.update({ metaPattern: text($event) })"
                  />
                </label>
                <select
                  data-testid="gf-insert"
                  [attr.aria-label]="t.insertLabel"
                  (change)="insert($event)"
                >
                  <option value="">{{ t.insert }}</option>
                  @for (d of dateTokens; track d.token) {
                    <option [value]="d.token">{{ d.token }} – {{ t[d.label] }}</option>
                  }
                  @for (tok of tagTokens; track tok) {
                    <option [value]="tok">{{ tok }}</option>
                  }
                </select>
              </div>
              <p class="error" [id]="patternErrorId">{{ gf.patternError() }}</p>
              <p class="help progress" data-testid="gf-progress" aria-live="polite">
                @if (gf.progress(); as p) {
                  {{ t.progress(p.done, p.total) }}
                }
              </p>
              <div class="row">
                <p class="error meta-error" role="alert">{{ metaErrorText() }}</p>
                @if (gf.canRetry()) {
                  <button data-no-dialog-key type="button" class="btn" (click)="retry()">
                    {{ t.retry }}
                  </button>
                }
              </div>
              <app-metadata-missing
                [tool]="metadata.tool()"
                [searching]="metadata.searching()"
                [canInstall]="metadata.canInstall()"
                [installing]="metadata.installing()"
                [installLines]="metadata.installLines()"
                [installError]="metadata.installError()"
                (rescan)="gf.rescanTool()"
                (install)="metadata.install()"
                (homepage)="metadata.openHomepage()"
              />
            </div>
          }
          <div class="row options">
            <label class="check">
              <input
                type="checkbox"
                [checked]="o().ignoreBrackets"
                (change)="gf.update({ ignoreBrackets: checked($event) })"
              />
              {{ t.ignoreBrackets }}
            </label>
            <label class="check">
              <input
                type="checkbox"
                [checked]="o().useSourceDir || req.otherDir === null"
                [disabled]="req.otherDir === null"
                (change)="gf.update({ useSourceDir: checked($event) })"
              />
              {{ t.useSourceDir }}
            </label>
            <span class="help">
              {{ t.root }}: <span class="path">{{ gf.root() }}</span>
              @if (req.otherDir === null) {
                {{ t.noOtherPanel }}
              }
            </span>
          </div>
          <span [id]="labelId" class="preview-label">{{ t.preview }}</span>
          <app-preview-grid
            class="preview"
            [columns]="columns"
            [rows]="gf.rows()"
            [rowClass]="rowClass"
            [labelledBy]="labelId"
          />
          <div class="foot">
            <p class="summary" aria-live="polite">{{ summary() }}</p>
            <p class="error" role="alert">{{ errorText() }}</p>
            <div class="buttons">
              <button appDialogKey="cancel" type="button" class="btn" (click)="gf.close()">
                {{ t.cancel }}
              </button>
              <button
                appDialogKey="secondary:O"
                type="button"
                class="btn"
                [disabled]="!gf.canRun()"
                (click)="gf.run('copy')"
              >
                {{ t.copy }}
              </button>
              <button
                appDialogKey="primary"
                type="button"
                class="btn primary"
                [disabled]="!gf.canRun()"
                aria-keyshortcuts="Control+Enter Meta+Enter"
                (click)="gf.run('move')"
              >
                {{ t.move }}
              </button>
            </div>
          </div>
        </div>
      </app-modal>
    }
  `,
  styleUrl: '../../shared/dialog/tool-dialog.css',
  styles: `
    .meta {
      flex: 0 1 auto;
      min-height: 0;
      max-height: 50%;
      overflow: auto;
    }
    .meta .error,
    .meta .progress {
      min-height: 1.4em;
    }
    .meta-error {
      flex: 1;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(keydown)': 'onKeydown($event)' },
})
export class GroupFilesDialog {
  protected readonly t = GF_TEXTS;
  protected readonly gf = inject(GroupFilesStore);
  protected readonly o = this.gf.options;
  protected readonly modes = inject(HOST).metadata
    ? GROUP_MODES
    : GROUP_MODES.filter((m) => m !== 'metadata');
  protected readonly minSizes = MIN_SIZES;
  protected readonly columns = COLUMNS;
  protected readonly rowClass = rowClass;
  protected readonly labelId = LABEL_ID;
  protected readonly patternErrorId = PATTERN_ERROR_ID;
  protected readonly dateTokens = DATE_TOKENS;
  protected readonly tagTokens = TAG_TOKENS;
  protected readonly patternMax = META_PATTERN_MAX;
  protected readonly metadata = inject(MetadataStore);
  private readonly patternInput = viewChild<ElementRef<HTMLInputElement>>('pattern');

  protected readonly heading = computed(() =>
    this.t.title(this.gf.request()?.entries.length ?? 0, this.gf.outcome().groupCount),
  );
  protected readonly summary = computed(() => {
    const rows = this.gf.rows();
    const ok = this.gf.items().length;
    return this.t.summary(this.gf.outcome().groupCount, ok, rows.length - ok);
  });
  protected readonly errorText = computed(() => {
    const e: FsError | null = this.gf.runError();
    return e ? describeFsError(e) : '';
  });

  protected readonly metaErrorText = computed(() => {
    const e = this.gf.metaError();
    return e ? describeFsError(e) : '';
  });

  /** "Insert…": a placeholder goes to the caret of the pattern field. */
  protected insert(evt: Event): void {
    const select = evt.target as HTMLSelectElement;
    const token = select.value;
    select.value = '';
    const el = this.patternInput()?.nativeElement;
    if (token === '' || !el) {
      return;
    }
    const value = this.o().metaPattern;
    const start = el.selectionStart ?? value.length;
    const next = insertAt(value, start, el.selectionEnd ?? start, token);
    if (next.value.length > META_PATTERN_MAX) {
      return; // like typing: the field takes no more
    }
    this.gf.update({ metaPattern: next.value });
    el.value = next.value;
    el.focus();
    el.setSelectionRange(next.caret, next.caret);
  }

  protected retry(): void {
    this.gf.retry();
    // the button goes away with the error: the focus must stay in the dialog
    this.patternInput()?.nativeElement.focus();
  }

  protected text(evt: Event): string {
    return (evt.target as HTMLInputElement | HTMLSelectElement).value;
  }

  protected checked(evt: Event): boolean {
    return (evt.target as HTMLInputElement).checked;
  }

  protected setMode(evt: Event): void {
    this.gf.update({ mode: this.text(evt) as GroupMode });
  }

  protected onKeydown(evt: KeyboardEvent): void {
    if (evt.key === 'Enter' && (evt.ctrlKey || evt.metaKey)) {
      evt.preventDefault();
      evt.stopPropagation();
      void this.gf.run('move');
    }
  }
}
