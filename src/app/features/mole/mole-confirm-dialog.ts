import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { DialogKey } from '../../shared/dialog/dialog-key';
import { Modal } from '../../shared/dialog/modal';
import { confirmFacts } from './mole-logic';
import { MOLE_TEXTS } from './mole-texts';
import { MoleStore } from './mole.store';

/**
 * The confirmation of the cleanup (design 082): Mole deletes for good and empties the
 * Trash – said in so many words. "Cancel" has the focus; the cleanup never runs on
 * Enter alone (role `destructive`).
 */
@Component({
  selector: 'app-mole-confirm-dialog',
  imports: [Modal, DialogKey],
  template: `
    <app-modal
      [heading]="t.confirmTitle"
      width="min(36rem, 92vw)"
      [centered]="true"
      dialogRole="alertdialog"
      (closed)="store.cancelConfirm()"
    >
      @if (facts(); as f) {
        <ul class="facts">
          <li class="danger-text">{{ t.confirmPermanent }}</li>
          @switch (f.trash) {
            @case ('count') {
              <li class="danger-text" data-testid="mole-confirm-trash">
                {{ t.confirmTrashCount(f.trashItems ?? 0) }}
              </li>
            }
            @case ('maybe') {
              <li class="danger-text" data-testid="mole-confirm-trash">
                {{ t.confirmTrashMaybe }}
              </li>
            }
          }
          <li>{{ t.confirmDecides }}</li>
          @if (f.runsTools) {
            <li>{{ t.confirmTools }}</li>
          }
          @if (f.spaceText; as space) {
            <li>{{ t.confirmSpace(space) }}</li>
          }
        </ul>
      }
      <div class="buttons">
        <button
          appDialogKey="cancel"
          type="button"
          class="btn"
          data-autofocus
          data-testid="mole-confirm-cancel"
          (click)="store.cancelConfirm()"
        >
          {{ t.cancel }}
        </button>
        <button
          appDialogKey="destructive:D"
          type="button"
          class="btn danger"
          data-testid="mole-confirm-clean"
          (click)="store.confirmClean()"
        >
          {{ t.confirmClean }}
        </button>
      </div>
    </app-modal>
  `,
  styles: `
    .facts {
      margin: 0;
      padding-left: 1.25rem;
    }
    .facts li {
      margin-bottom: var(--spacing-2);
    }
    .danger-text {
      color: var(--color-dialog-danger-text);
      font-weight: 600;
    }
    .buttons {
      display: flex;
      justify-content: flex-end;
      gap: var(--spacing-2);
      margin-top: var(--spacing-4);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MoleConfirmDialog {
  protected readonly t = MOLE_TEXTS;
  protected readonly store = inject(MoleStore);
  protected readonly facts = computed(() => {
    const report = this.store.view().report;
    return report ? confirmFacts(report) : null;
  });
}
