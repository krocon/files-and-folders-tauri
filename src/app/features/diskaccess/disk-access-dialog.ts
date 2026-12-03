import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { describeFsError } from '../../core/fs/fs-error';
import { DialogService } from '../../shared/dialog/dialog.service';
import { DialogKey } from '../../shared/dialog/dialog-key';
import { Modal } from '../../shared/dialog/modal';
import { DISK_ACCESS_TEXTS } from './disk-access-texts';
import { DiskAccessStore } from './disk-access.store';

/**
 * Full Disk Access (action OPEN_DISK_ACCESS_DLG): says whether macOS still asks per
 * folder, how to switch the questions off, and opens the page of System Settings.
 * The opener starts the check (`openDiskAccess`).
 */
@Component({
  selector: 'app-disk-access-dialog',
  imports: [Modal, DialogKey],
  template: `
    <app-modal [heading]="t.title" width="min(34rem, 92vw)" [centered]="true" (closed)="close()">
      <div class="body" role="status" aria-live="polite" data-testid="disk-access-status">
        @switch (status()) {
          @case (null) {
            <p class="muted">{{ t.checking }}</p>
          }
          @case ('granted') {
            <p class="headline">{{ t.granted }}</p>
          }
          @case ('denied') {
            <p>{{ t.denied }}</p>
          }
          @case ('unknown') {
            <p>{{ t.unknown }}</p>
          }
          @case ('notNeeded') {
            <p>{{ t.notNeeded }}</p>
          }
        }
      </div>
      @if (showSteps()) {
        <h3>{{ t.howTo }}</h3>
        <ol data-testid="disk-access-steps">
          <li>{{ t.step1 }}</li>
          <li>{{ t.step2 }}</li>
          <li>{{ t.step3 }}</li>
        </ol>
        <p class="muted small">{{ t.unsigned }}</p>
      }
      @if (store.error(); as e) {
        <p class="error">{{ t.openFailed }} {{ describe(e) }}</p>
      }
      <div class="buttons">
        @if (onMac()) {
          <button
            appDialogKey="secondary:R"
            type="button"
            class="btn"
            [disabled]="store.checking()"
            (click)="recheck()"
          >
            {{ t.recheck }}
          </button>
        }
        @if (store.hint()) {
          <button
            appDialogKey="secondary:D"
            type="button"
            class="btn"
            data-testid="disk-access-dismiss"
            (click)="dontShowAgain()"
          >
            {{ t.dismiss }}
          </button>
        }
        <span class="spacer"></span>
        <!-- nothing to switch on: Close is the answer -->
        <button
          [appDialogKey]="showSteps() ? 'cancel' : 'primary'"
          type="button"
          class="btn"
          [class.primary]="!showSteps()"
          [attr.data-autofocus]="showSteps() ? null : ''"
          (click)="close()"
        >
          {{ t.close }}
        </button>
        @if (showSteps()) {
          <button
            appDialogKey="primary"
            type="button"
            class="btn primary"
            data-autofocus
            (click)="openSettings()"
          >
            {{ t.openSettings }}
          </button>
        }
      </div>
    </app-modal>
  `,
  styles: `
    .body {
      min-height: 2rem;
    }
    .body p {
      margin-top: 0;
    }
    .headline {
      font-weight: 600;
    }
    .muted {
      color: var(--color-muted);
    }
    .small {
      font-size: var(--font-size-sm);
    }
    .error {
      color: var(--color-dialog-danger-text, var(--color-text));
    }
    h3 {
      margin: var(--spacing-3) 0 var(--spacing-1);
      font-size: var(--font-size-sm);
    }
    ol {
      margin: 0 0 var(--spacing-3);
      padding-left: 1.5rem;
    }
    li {
      margin-bottom: var(--spacing-1);
    }
    .buttons {
      display: flex;
      flex-wrap: wrap;
      justify-content: flex-end;
      gap: var(--spacing-2);
      margin-top: var(--spacing-4);
    }
    .spacer {
      flex: 1;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DiskAccessDialog {
  protected readonly t = DISK_ACCESS_TEXTS;
  protected readonly store = inject(DiskAccessStore);
  private readonly dialogs = inject(DialogService);

  protected readonly status = this.store.status;
  protected readonly onMac = computed(() => {
    const s = this.status();
    return s !== null && s !== 'notNeeded';
  });
  /** The way to the switch: whenever it is not known to be on. */
  protected readonly showSteps = computed(() => {
    const s = this.status();
    return s === 'denied' || s === 'unknown';
  });

  protected describe = describeFsError;

  protected recheck(): void {
    void this.store.refresh();
  }

  protected openSettings(): void {
    void this.store.openSettings();
  }

  protected dontShowAgain(): void {
    this.store.dismissHint();
    this.close();
  }

  protected close(): void {
    this.store.error.set(null);
    this.dialogs.close();
  }
}
