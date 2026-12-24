import {
  afterRenderEffect,
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  inject,
  viewChild,
} from '@angular/core';
import { STUDIO_TEXTS } from '../shared/studio-texts';
import { StudioStore } from './studio.store';

/**
 * State of the changes and the ways out. The main button is the rightmost one; with
 * unsaved changes the question replaces the row (design 084 E7) – "Discard" is never the
 * preselected button.
 */
@Component({
  selector: 'app-studio-footer',
  template: `
    <div class="state">
      <span role="status" [class.error]="store.message()?.kind === 'error'">{{ status() }}</span>
      @if (store.changed().length > 0 && !store.confirming()) {
        <button type="button" class="link" (click)="store.resetAll()">{{ t.resetAll }}</button>
      }
    </div>
    <div class="buttons">
      @if (store.confirming()) {
        <button
          type="button"
          class="btn"
          data-id="discard"
          [disabled]="store.saving()"
          (click)="store.discard()"
        >
          {{ t.discard }}
        </button>
        <button type="button" class="btn" data-id="keep" (click)="store.keepEditing()">
          {{ t.keepEditing }}
        </button>
        <button
          #confirm
          type="button"
          class="btn primary"
          data-id="save"
          [disabled]="store.saving()"
          (click)="store.saveAndClose()"
        >
          {{ builtIn() ? t.saveCopy : t.save }}
        </button>
      } @else {
        <button type="button" class="btn" data-id="close" (click)="store.requestClose()">
          {{ store.dirty() ? t.cancel : t.close }}
        </button>
        @if (!builtIn()) {
          <button
            type="button"
            class="btn"
            data-id="copy"
            [disabled]="!store.canCopy()"
            (click)="store.save(true)"
          >
            {{ t.asCopy }}
          </button>
        }
        <button
          #main
          type="button"
          class="btn primary"
          data-id="save"
          [disabled]="!store.canSave()"
          (click)="store.save(false)"
        >
          {{ builtIn() ? t.saveCopy : t.save }}
        </button>
      }
    </div>
  `,
  styles: `
    :host {
      display: block;
      padding: 8px 12px 12px;
      border-top: 1px solid var(--color-border);
    }
    .state {
      display: flex;
      gap: 8px;
      align-items: baseline;
      justify-content: space-between;
      min-height: 18px;
      margin-bottom: 8px;
      color: var(--color-muted);
      font-size: var(--font-size-xs);
    }
    .error {
      color: var(--color-dialog-danger-text);
    }
    .link {
      flex: none;
      padding: 0;
      color: var(--color-accent);
      font: inherit;
      background: none;
      border: 0;
      border-radius: 2px;
      cursor: pointer;

      &:hover {
        text-decoration: underline;
      }

      &:focus-visible {
        outline: 2px solid var(--color-focus);
        outline-offset: 2px;
      }
    }
    .buttons {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      justify-content: flex-end;

      .btn {
        padding-inline: 12px;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudioFooter {
  protected readonly store = inject(StudioStore);
  protected readonly t = STUDIO_TEXTS;
  private readonly main = viewChild<ElementRef<HTMLButtonElement>>('main');
  private readonly confirm = viewChild<ElementRef<HTMLButtonElement>>('confirm');

  protected readonly builtIn = computed(() => this.store.base()?.builtIn === true);
  protected readonly status = computed(() => {
    const message = this.store.message();
    if (message) {
      return message.text;
    }
    const { mode, countdownMs } = this.store.pick();
    if (mode !== 'off' && !this.store.confirming()) {
      return countdownMs > 0
        ? this.t.pointerCountdown(Math.ceil(countdownMs / 1000))
        : mode === 'color'
          ? this.t.eyedropperActive
          : this.t.pointerActive;
    }
    if (this.store.confirming()) {
      return this.t.unsaved;
    }
    return this.t.changes(this.store.changed().length);
  });

  constructor() {
    // the question preselects saving; afterwards the focus is not lost with its buttons
    let asked = false;
    afterRenderEffect(() => {
      const confirm = this.confirm();
      const main = this.main();
      if (confirm) {
        asked = true;
        confirm.nativeElement.focus();
      } else if (asked) {
        asked = false;
        main?.nativeElement.focus();
      }
    });
  }
}
