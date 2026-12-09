import {
  afterEveryRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  signal,
} from '@angular/core';
import { JobsStore } from '../../core/jobs/jobs.store';
import { describeFsError, errorText, toFsError } from '../../core/fs/fs-error';
import { ClipboardApi } from '../../core/os/clipboard';
import { DialogService } from '../../shared/dialog/dialog.service';
import { ConfirmService } from '../../shared/dialog/confirm.service';
import { MultiRenameStore } from '../multirename/multirename.store';
import { Modal } from '../../shared/dialog/modal';
import { DialogKey } from '../../shared/dialog/dialog-key';
import { Tips } from '../../shared/tooltip/tips';
import { JOB_TEXTS, jobTitle, jobTooltip } from './job-format';
import { JobAct, jobRows } from './job-rows';
import { JobTable } from './job-table';

const SHOWN_ERRORS = 50;
const TOAST_MS = 2000;

/**
 * Tasks (OPEN_TASK_DLG): every job as a row of a GuiExpert Table (state, amount + rate
 * and time left, progress bar, task + current file, buttons – Marc, 2026-10-24); below
 * it the details of the chosen task (errors, why it paused). The state lives in the
 * JobsStore – closing the list loses nothing.
 */
@Component({
  selector: 'app-job-list-dialog',
  imports: [Modal, DialogKey, JobTable, Tips],
  template: `
    <app-modal [heading]="t.jobsTitle" width="96vw" [fill]="true" (closed)="dialogs.close()">
      <!-- only finished counts are announced, not the progress (10×/s) -->
      <p class="sr-only" aria-live="polite">{{ announcement() }}</p>
      <app-job-table
        [rows]="rows()"
        [selectedId]="detail()?.id ?? null"
        (act)="onAct($event.id, $event.act)"
        (rowClick)="selected.set($event)"
      />
      <!-- the chosen task: errors, why it paused, what failed -->
      <section
        class="detail"
        appTips
        [attr.aria-label]="detail() ? t.detailsOf(detailTitle()) : null"
      >
        @if (detail(); as job) {
          <h3 class="detail-title" [attr.data-tip]="detailTooltip()">{{ detailTitle() }}</h3>
          @if (job.pauseReason; as reason) {
            <p class="error" role="alert">{{ describe(reason) }} {{ t.diskFullHint }}</p>
          }
          @if (job.summary; as s) {
            <div class="summary-row">
              <p class="summary">{{ t.summary(s.itemsDone, s.itemsSkipped, s.itemsFailed) }}</p>
              @if (job.retryAvailable) {
                <!-- design 048: right where the errors are read -->
                <!-- one per task row: no dialog key (Enter stays with the list, 057 × 048) -->
                <button
                  type="button"
                  class="btn primary retry"
                  appDialogKey=""
                  [attr.aria-label]="
                    job.state === 'failed'
                      ? t.retryLabel(detailTitle())
                      : t.retryFailedLabel(detailTitle())
                  "
                  (click)="retry(job.id)"
                >
                  {{ job.state === 'failed' ? t.retry : t.retryFailed }}
                </button>
              }
            </div>
            @if (s.error; as e) {
              <p class="error">
                <!-- a click copies the error (for a bug report or a search) -->
                <button
                  type="button"
                  class="copy-error"
                  appDialogKey=""
                  [attr.data-tip]="t.copyError"
                  (click)="copyError(describe(e) + ' ' + e.message)"
                >
                  {{ describe(e) }} {{ e.message }}
                </button>
              </p>
            }
            @if (s.errors.length) {
              <p class="errors-title">{{ t.errors(s.itemsFailed) }}</p>
              <ul class="errors">
                @for (e of s.errors.slice(0, shownErrors); track $index) {
                  <li>
                    <button
                      type="button"
                      class="copy-error"
                      appDialogKey=""
                      [attr.data-tip]="t.copyError"
                      (click)="
                        copyError(e.path + ' – ' + describe(e.error) + ' (' + e.error.message + ')')
                      "
                    >
                      <span class="path">{{ e.path }}</span> – {{ describe(e.error) }} ({{
                        e.error.message
                      }})
                    </button>
                  </li>
                }
                @if (s.itemsFailed > shownErrors) {
                  <li>{{ t.moreErrors(s.itemsFailed - shownErrors) }}</li>
                }
              </ul>
            }
          } @else if (job.progress.current; as cur) {
            <p class="path">{{ cur }}</p>
          }
        } @else if (rows().length) {
          <p class="hint">{{ t.selectHint }}</p>
        }
      </section>
      @if (toast(); as text) {
        <p class="toast" role="status">{{ text }}</p>
      }
      <div class="buttons">
        <button
          appDialogKey="secondary:L"
          type="button"
          class="btn"
          [disabled]="!hasFinished()"
          (click)="jobs.clearFinished()"
        >
          {{ t.clearFinished }}
        </button>
        <button
          appDialogKey="cancel"
          type="button"
          class="btn"
          data-autofocus
          (click)="dialogs.close()"
        >
          {{ t.close }}
        </button>
      </div>
    </app-modal>
  `,
  styleUrl: './job-list-dialog.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class JobListDialog {
  protected readonly t = JOB_TEXTS;
  protected readonly jobs = inject(JobsStore);
  protected readonly dialogs = inject(DialogService);
  protected readonly mr = inject(MultiRenameStore);
  private readonly confirm = inject(ConfirmService);
  protected readonly shownErrors = SHOWN_ERRORS;
  protected readonly describe = describeFsError;

  protected readonly rows = computed(() => jobRows(this.jobs.visible()));
  /** The task whose details are shown: the clicked one, else the first with a problem. */
  protected readonly selected = signal<string | null>(null);
  protected readonly detail = computed(() => {
    const all = this.jobs.visible();
    const id = this.selected();
    const problem = (j: (typeof all)[number]): boolean =>
      j.pauseReason !== null ||
      j.state === 'failed' ||
      j.state === 'doneWithErrors' ||
      !!j.summary?.error;
    return (
      all.find((j) => j.id === id) ??
      // design 048: a problem that can still be retried first
      all.find((j) => problem(j) && j.retryAvailable) ??
      all.find(problem) ??
      null
    );
  });
  protected readonly detailTitle = computed(() => {
    const d = this.detail();
    return d ? jobTitle(d) : '';
  });
  /** The title plus the paths the task works on (as in the table). */
  protected readonly detailTooltip = computed(() => {
    const d = this.detail();
    return d ? jobTooltip(d) : '';
  });
  protected readonly hasFinished = computed(() => this.rows().some((r) => r.finished));
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly clipboard = inject(ClipboardApi);
  /** A short note above the buttons ("Error copied…"), gone after `TOAST_MS`. */
  protected readonly toast = signal<string | null>(null);
  private toastTimer: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    // a focused button can vanish (the job ended): keep the focus inside the dialog
    inject(DestroyRef).onDestroy(() => clearTimeout(this.toastTimer));
    afterEveryRender(() => {
      const active = document.activeElement;
      if (!active || active === document.body) {
        this.host.nativeElement.querySelector<HTMLElement>('[data-autofocus]')?.focus();
      }
    });
  }

  protected readonly announcement = computed(() => {
    const rows = this.rows();
    const done = rows.filter((r) => r.finished).length;
    return rows.length ? `${done} of ${rows.length} tasks finished` : '';
  });

  /** A click on an error: its text goes to the clipboard, a short note says so. */
  protected async copyError(text: string): Promise<void> {
    try {
      await this.clipboard.writeText(text);
    } catch {
      return; // no clipboard: the text stays readable in the list
    }
    this.toast.set(this.t.errorCopied);
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toast.set(null), TOAST_MS);
  }

  /** A button in the table. */
  protected onAct(id: string, act: JobAct): void {
    switch (act) {
      case 'startNow':
        void this.startNow(id);
        break;
      case 'pause':
        void this.jobs.pause(id);
        break;
      case 'resume':
        void this.jobs.resume(id);
        break;
      case 'cancel':
        void this.jobs.cancel(id);
        break;
      case 'answer':
        this.jobs.reopenConflict(id);
        this.dialogs.show('conflict');
        break;
      case 'undo':
        void this.mr.undo(id);
        break;
      case 'retry':
        void this.retry(id);
        break;
      case 'details':
        this.selected.set(id);
        break;
    }
  }

  /** "Retry" (design 048): the new task becomes the chosen one; the old row stays (E1). */
  protected async retry(id: string): Promise<void> {
    try {
      this.selected.set(await this.jobs.retry(id));
    } catch (err) {
      this.jobs.report(this.t.retryRefused(errorText(toFsError(err))));
    }
  }

  /** "Start now"; if other unfinished tasks touch the same paths, ask first. */
  private async startNow(id: string): Promise<void> {
    const res = await this.jobs.startNow(id);
    if (res.result !== 'overlap') {
      return;
    }
    const all = this.jobs.jobs();
    const titles = res.with.map((w) => {
      const j = all.find((x) => x.id === w);
      return j ? jobTitle(j) : w;
    });
    const ok = await this.confirm.ask({
      title: this.t.startNowTitle,
      message: this.t.startNowMessage(titles.length),
      detail: `${titles.join('\n')}\n\n${this.t.startNowDetail}`,
      confirmLabel: this.t.startNowConfirm,
      danger: true,
    });
    if (ok) {
      await this.jobs.startNow(id, true);
    }
    // the question replaced this dialog (one at a time): come back
    this.dialogs.show('jobs');
  }
}
