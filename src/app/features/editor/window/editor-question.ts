import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { DialogKey } from '../../../shared/dialog/dialog-key';
import { Modal } from '../../../shared/dialog/modal';
import { EDITOR_TEXTS } from '../editor-texts';
import { EditorStore, Question } from './editor.store';

/**
 * The questions before something is lost (design 090 E6/E7). Closing: "Save" is the main
 * button. Where every answer loses a text, "Keep editing" has the focus and Enter does nothing
 * else.
 */
@Component({
  selector: 'app-editor-question',
  imports: [Modal, DialogKey],
  template: `
    <app-modal
      [heading]="text().title"
      width="32rem"
      dialogRole="alertdialog"
      describedBy="editor-question"
      (closed)="store.stay()"
    >
      <p id="editor-question">{{ text().message }}</p>
      <div class="buttons">
        @switch (question()) {
          @case ('close') {
            <button
              appDialogKey="destructive:D"
              type="button"
              class="btn"
              data-id="discard"
              (click)="store.discard()"
            >
              {{ t.dontSave }}
            </button>
            <button
              appDialogKey="cancel"
              type="button"
              class="btn"
              data-id="stay"
              (click)="store.stay()"
            >
              {{ t.keepEditing }}
            </button>
            <button
              appDialogKey="primary"
              type="button"
              class="btn primary"
              data-id="save-close"
              data-autofocus
              (click)="store.saveAndClose()"
            >
              {{ t.save }}
            </button>
          }
          @default {
            <button
              appDialogKey="destructive:R"
              type="button"
              class="btn"
              data-id="discard"
              (click)="store.discard()"
            >
              {{ t.reload }}
            </button>
            @if (question() === 'conflict') {
              <button
                appDialogKey="destructive:O"
                type="button"
                class="btn"
                data-id="overwrite"
                (click)="store.overwrite()"
              >
                {{ t.overwrite }}
              </button>
            }
            <button
              appDialogKey="cancel"
              type="button"
              class="btn primary"
              data-id="stay"
              data-autofocus
              (click)="store.stay()"
            >
              {{ t.keepEditing }}
            </button>
          }
        }
      </div>
    </app-modal>
  `,
  styles: `
    p {
      margin: 0;
      overflow-wrap: anywhere;
    }
    .buttons {
      display: flex;
      flex-wrap: wrap;
      justify-content: flex-end;
      gap: var(--spacing-2);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EditorQuestion {
  readonly question = input.required<Question>();
  protected readonly store = inject(EditorStore);
  protected readonly t = EDITOR_TEXTS;
  protected readonly text = computed(() => {
    const name = this.store.file()?.name ?? '';
    switch (this.question()) {
      case 'close':
        return { title: this.t.closeTitle, message: this.t.closeMessage(name) };
      case 'conflict':
        return { title: this.t.conflictTitle, message: this.t.conflictMessage(name) };
      case 'reload':
        return { title: this.t.reloadTitle, message: this.t.reloadMessage(name) };
    }
  });
}
