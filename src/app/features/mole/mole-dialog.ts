import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  ElementRef,
  inject,
} from '@angular/core';
import { describeFsError } from '../../core/fs/fs-error';
import { ClipboardApi } from '../../core/os/clipboard';
import { DialogKey } from '../../shared/dialog/dialog-key';
import { Modal } from '../../shared/dialog/modal';
import { formatSize } from '../../shared/format';
import { GridColumn, PreviewGrid } from '../../shared/preview-grid/preview-grid';
import { tableRows } from './mole-logic';
import { MOLE_TEXTS } from './mole-texts';
import { MoleStore } from './mole.store';

/** A row as the grid shows it (plain text – paths are data). */
interface GridRow {
  readonly section: string;
  readonly path: string;
  readonly size: string;
}

const INSTALL_COMMAND = 'brew install mole';
const UPGRADE_COMMAND = 'brew upgrade mole';
const CLEAN_COMMAND = 'mo clean';
/** Rows a page key moves the cursor by. */
const PAGE = 10;

function columns(): readonly GridColumn[] {
  const t = MOLE_TEXTS;
  return [
    { property: 'section', label: t.colSection, width: 170 },
    { property: 'path', label: t.colPath, width: null },
    { property: 'size', label: t.colSize, width: 110, align: 'end' },
  ];
}

/**
 * "Clean up Mac (Mole)…" (design 082): what is installed, the preview of `mo clean` as
 * a table, protect a path, and the way to the cleanup (its own confirmation dialog).
 * Everything Mole printed is shown as text.
 */
@Component({
  selector: 'app-mole-dialog',
  imports: [Modal, DialogKey, PreviewGrid],
  template: `
    <app-modal
      [heading]="t.title"
      width="min(64rem, 96vw)"
      [fill]="tall()"
      [centered]="!tall()"
      (closed)="store.close()"
    >
      <div class="mole" [class.tall]="tall()">
        <p class="status" role="status" aria-live="polite" data-testid="mole-status">
          @switch (v().phase) {
            @case ('checking') {
              {{ t.checking }}
            }
            @case ('unsupported') {
              {{ t.unsupported }}
            }
            @case ('missing') {
              {{ t.missing }}
            }
            @case ('missingNoBrew') {
              {{ t.missing }}
            }
            @case ('tooOld') {
              {{ t.tooOld(v().status?.version ?? null) }}
            }
            @case ('idle') {
              {{ t.idle }}
            }
            @case ('installing') {
              {{ t.installing }}
            }
            @case ('scanning') {
              {{ t.scanning }}
            }
            @case ('cleaning') {
              {{ t.cleaning }}
            }
            @case ('done') {
              {{ v().cancelled ? t.cancelledClean : t.done }}
            }
            @case ('error') {
              {{ t.failed }} {{ v().error ? describe(v().error!) : '' }}
            }
            @default {
              @if (v().status?.version; as version) {
                {{ t.version(version) }}
              }
            }
          }
        </p>

        @switch (v().phase) {
          @case ('missing') {
            <p>{{ t.installInfo }}</p>
          }
          @case ('missingNoBrew') {
            <p>{{ t.noBrew }}</p>
            <pre class="command">{{ installCommand }}</pre>
          }
          @case ('tooOld') {
            <pre class="command">{{ upgradeCommand }}</pre>
          }
          @case ('preview') {
            <div class="grid" tabindex="0" data-testid="mole-grid" [attr.aria-label]="t.tableLabel">
              <app-preview-grid
                [columns]="columns"
                [rows]="gridRows()"
                [activeIndex]="active()"
                (rowClick)="setActive($event.index)"
              />
            </div>
          }
          @case ('previewText') {
            <p class="muted">{{ t.notRecognised }}</p>
            <pre class="raw" tabindex="0">{{ rawText() }}</pre>
          }
        }

        @if (showSteps()) {
          <ol class="steps" data-testid="mole-steps" [attr.aria-label]="t.stepsLabel">
            @for (step of steps(); track $index) {
              <li [attr.data-state]="step.done ? 'done' : 'running'">
                @if (step.done) {
                  <i class="fa fa-circle" aria-hidden="true"></i>
                } @else {
                  <i class="fa fa-circle-o-notch fa-spin" aria-hidden="true"></i>
                }
                <span class="step-name">{{ step.name }}</span>
                <span class="sr-only">{{ step.done ? t.stepDone : t.stepRunning }}</span>
              </li>
            } @empty {
              <li class="muted" data-state="starting">{{ t.starting }}</li>
            }
          </ol>
        }
        @if (showLines()) {
          <pre class="raw" tabindex="0">{{ linesText() }}</pre>
        }

        @if (hasPreview()) {
          @if (notes().length) {
            <div class="notes" tabindex="0">
              <div class="notes-title">{{ t.notesTitle }}</div>
              @for (note of notes(); track $index) {
                <div class="note">{{ note }}</div>
              }
            </div>
          }
          @if (v().adminSession) {
            <p class="danger-text" data-testid="mole-admin">{{ t.adminSession }}</p>
            <pre class="command">{{ cleanCommand }}</pre>
          } @else {
            <p class="muted">{{ t.systemSkipped }}</p>
          }
          @if (v().notice; as notice) {
            <p class="danger-text" role="alert">{{ describe(notice) }}</p>
          }
          <div class="foot">
            @if (v().report?.summary; as sum) {
              <span>{{ t.summary(sum.spaceText, sum.items) }}</span>
            }
            <span>{{ t.protectedCount(v().report?.protected?.length ?? 0) }}</span>
            @if (v().phase === 'preview') {
              <button
                appDialogKey="secondary:L"
                type="button"
                class="btn small"
                data-testid="mole-whitelist"
                (click)="store.revealWhitelist()"
              >
                {{ t.showWhitelist }}
              </button>
            }
          </div>
          @if (v().phase === 'preview') {
            <p class="muted small">{{ t.protectHint }}</p>
          }
        }

        <div class="buttons">
          @switch (v().phase) {
            @case ('missing') {
              <button
                appDialogKey="secondary:O"
                type="button"
                class="btn"
                data-testid="mole-homepage"
                (click)="store.openHomepage()"
              >
                {{ t.homepage }}
              </button>
            }
            @case ('missingNoBrew') {
              <button
                appDialogKey="secondary:K"
                type="button"
                class="btn"
                data-testid="mole-copy"
                (click)="copy(installCommand)"
              >
                {{ t.copyCommand }}
              </button>
              <button
                appDialogKey="secondary:O"
                type="button"
                class="btn"
                data-testid="mole-homepage"
                (click)="store.openHomepage()"
              >
                {{ t.homepage }}
              </button>
            }
            @case ('tooOld') {
              <button
                appDialogKey="secondary:K"
                type="button"
                class="btn"
                data-testid="mole-copy"
                (click)="copy(upgradeCommand)"
              >
                {{ t.copyCommand }}
              </button>
            }
            @case ('preview') {
              <button
                appDialogKey="secondary:G"
                type="button"
                class="btn"
                data-testid="mole-reveal"
                (click)="store.reveal()"
              >
                {{ t.reveal }}
              </button>
              <button
                appDialogKey="secondary:P"
                type="button"
                class="btn"
                data-testid="mole-protect"
                (click)="store.protect()"
              >
                {{ t.protect }}
              </button>
            }
          }
          @if (v().adminSession && hasPreview()) {
            <button
              appDialogKey="secondary:K"
              type="button"
              class="btn"
              data-testid="mole-copy"
              (click)="copy(cleanCommand)"
            >
              {{ t.copyCommand }}
            </button>
          }
          <span class="spacer"></span>
          @if (canCancelRun()) {
            <button
              appDialogKey="secondary:B"
              type="button"
              class="btn"
              data-testid="mole-cancel-run"
              (click)="store.cancelRun()"
            >
              {{ t.cancel }}
            </button>
          }
          @if (canRefresh()) {
            <button
              appDialogKey="secondary:R"
              type="button"
              class="btn"
              data-testid="mole-refresh"
              (click)="again()"
            >
              {{ refreshLabel() }}
            </button>
          }
          @if (v().phase === 'missing') {
            <button
              appDialogKey="primary"
              type="button"
              class="btn primary"
              data-autofocus
              data-testid="mole-install"
              (click)="store.install()"
            >
              {{ t.install }}
            </button>
          }
          <!-- "Cancel" where leaving ends something (the scan, or the way to the cleanup) -->
          <button
            appDialogKey="cancel"
            type="button"
            class="btn"
            data-testid="mole-close"
            (click)="store.close()"
          >
            {{ leavesByCancel() ? t.cancel : t.close }}
          </button>
          @if (canAskClean()) {
            <!-- the default of the preview (Marc): last, preselected, Enter – it opens the
                 confirmation, which never runs on Enter alone -->
            <button
              appDialogKey="primary"
              type="button"
              class="btn primary"
              data-autofocus
              data-testid="mole-clean"
              (click)="store.askClean()"
            >
              {{ t.clean }}
            </button>
          }
        </div>
      </div>
    </app-modal>
  `,
  styleUrl: './mole-dialog.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // the cursor of the table follows the arrow keys wherever the focus is in the dialog
  host: { '(keydown)': 'onGridKey($event)' },
})
export class MoleDialog {
  protected readonly t = MOLE_TEXTS;
  protected readonly store = inject(MoleStore);
  private readonly clipboard = inject(ClipboardApi);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  constructor() {
    // the preview usually arrives while the dialog is open (after the scan): its default
    // button takes the focus then – the modal only places it when the dialog opens
    effect(() => {
      if (this.canAskClean()) {
        setTimeout(() =>
          this.host.nativeElement.querySelector<HTMLElement>('[data-testid="mole-clean"]')?.focus(),
        );
      }
    });
  }

  protected readonly v = this.store.view;
  protected readonly columns = columns();
  protected readonly installCommand = INSTALL_COMMAND;
  protected readonly upgradeCommand = UPGRADE_COMMAND;
  protected readonly cleanCommand = CLEAN_COMMAND;
  protected describe = describeFsError;

  /** The rows as shown: largest first, each with its index in the report. */
  private readonly shown = computed(() => {
    const report = this.v().report;
    return report ? tableRows(report) : [];
  });

  protected readonly gridRows = computed<readonly GridRow[]>(() =>
    this.shown().map((r) => ({
      section: r.section,
      path: r.trash ? `${r.path}  ${this.t.trashEntries(r.trashItems ?? 0)}` : r.path,
      size: r.trash ? (r.sizeBytes === null ? '' : `≈ ${formatSize(r.sizeBytes)}`) : r.sizeText,
    })),
  );

  /** Position of the cursor among the shown rows. */
  protected readonly active = computed(() => {
    const cursor = this.store.cursor();
    return this.shown().findIndex((r) => r.index === cursor);
  });

  protected readonly notes = computed(() =>
    (this.v().report?.notes ?? []).map((n) => `${n.section} · ${n.text}`),
  );
  protected readonly rawText = computed(() => (this.v().report?.raw ?? []).join('\n'));
  protected readonly linesText = computed(() => this.v().lines.join('\n'));

  protected readonly hasPreview = computed(() => {
    const phase = this.v().phase;
    return phase === 'preview' || phase === 'previewText';
  });
  protected readonly running = computed(() => {
    const phase = this.v().phase;
    return phase === 'installing' || phase === 'scanning' || phase === 'cleaning';
  });
  /** Lines of a cleanup or installation – while it runs and after it ended. */
  protected readonly showLines = computed(() => {
    const phase = this.v().phase;
    return (
      this.v().lines.length > 0 &&
      (phase === 'installing' || phase === 'cleaning' || phase === 'done' || phase === 'error')
    );
  });
  protected readonly canRefresh = computed(() => {
    const phase = this.v().phase;
    return this.hasPreview() || phase === 'idle' || phase === 'done' || phase === 'error';
  });
  protected readonly refreshLabel = computed(() => {
    switch (this.v().phase) {
      case 'idle':
        return this.t.makePreview;
      case 'done':
        return this.t.newPreview;
      case 'error':
        return this.t.retry;
      default:
        return this.t.refresh;
    }
  });
  /** The areas as a list to tick off: all but the last are done while Mole runs. */
  protected readonly steps = computed(() => {
    const sections = this.v().sections;
    const running = this.running();
    return sections.map((name, i) => ({ name, done: !running || i < sections.length - 1 }));
  });
  /** While Mole scans or cleans, and after a cleanup (what it went through). */
  protected readonly showSteps = computed(() => {
    const phase = this.v().phase;
    return (
      phase === 'scanning' ||
      phase === 'cleaning' ||
      ((phase === 'done' || phase === 'error') && this.v().sections.length > 0)
    );
  });
  /** The preview ends with the dialog – one button does both; other runs go on without it. */
  protected readonly canCancelRun = computed(() => {
    const phase = this.v().phase;
    return phase === 'installing' || phase === 'cleaning';
  });
  protected readonly canAskClean = computed(() => this.hasPreview() && !this.v().adminSession);
  protected readonly leavesByCancel = computed(
    () => this.v().phase === 'scanning' || this.canAskClean(),
  );
  /**
   * One size from the scan to the preview (Marc: the small window first was irritating);
   * a small dialog only for a message.
   */
  protected readonly tall = computed(
    () => this.hasPreview() || this.showLines() || this.showSteps(),
  );

  /** "Refresh preview" – after an error: look what is there first (review 082 #4). */
  protected again(): void {
    if (this.v().phase === 'error') {
      this.store.retry();
    } else {
      this.store.refresh();
    }
  }

  protected setActive(position: number): void {
    const row = this.shown()[position];
    if (row) {
      this.store.cursor.set(row.index);
    }
  }

  /**
   * The cursor of the table (the grid itself takes no keys) – from anywhere in the dialog,
   * since the default button has the focus; a box that scrolls keeps its own arrow keys.
   */
  protected onGridKey(evt: KeyboardEvent): void {
    const last = this.shown().length - 1;
    const target = evt.target instanceof Element ? evt.target : null;
    if (last < 0 || this.v().phase !== 'preview' || target?.closest('.notes, pre')) {
      return;
    }
    const at = Math.max(this.active(), 0);
    const to: Record<string, number> = {
      ArrowDown: at + 1,
      ArrowUp: at - 1,
      PageDown: at + PAGE,
      PageUp: at - PAGE,
      Home: 0,
      End: last,
    };
    const next = to[evt.key];
    if (next === undefined || evt.altKey || evt.ctrlKey || evt.metaKey) {
      return;
    }
    evt.preventDefault();
    this.setActive(Math.min(Math.max(next, 0), last));
  }

  protected copy(command: string): void {
    void this.clipboard.writeText(command).catch(() => undefined);
  }
}
