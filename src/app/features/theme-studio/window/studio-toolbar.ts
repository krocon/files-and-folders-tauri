import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { formatShortcut } from '../../../core/actions/shortcut';
import { checkContrast } from '../../../core/theme/theme-logic';
import { STUDIO_TEXTS } from '../shared/studio-texts';
import { StudioStore } from './studio.store';

/** The pointer (now, or in three seconds), undo and redo. */
@Component({
  selector: 'app-studio-toolbar',
  template: `
    <button
      type="button"
      class="btn pointer"
      data-id="pointer"
      [attr.aria-pressed]="on()"
      [title]="t.pointerTip + (key() ? ' (' + key() + ')' : '')"
      (click)="store.togglePick()"
    >
      <i class="fa fa-crosshairs" aria-hidden="true"></i>
      {{ t.pointer }}
      @if (key(); as k) {
        <kbd>{{ k }}</kbd>
      }
    </button>
    <button
      type="button"
      class="btn"
      data-id="pointer-delayed"
      [attr.aria-label]="t.pointerDelayed"
      [title]="t.pointerDelayed + ' – ' + t.pointerDelayedTip"
      (click)="store.startPick('token', 3000)"
    >
      <i class="fa fa-clock-o" aria-hidden="true"></i> 3 s
    </button>
    <span class="spacer"></span>
    @if (problems() > 0) {
      <button
        type="button"
        class="btn problems"
        data-id="contrast"
        [attr.aria-label]="t.contrastProblems(problems())"
        [title]="t.contrastProblems(problems()) + ' – ' + t.contrastProblemsTip"
        (click)="store.filter.set('contrast')"
      >
        <i class="fa fa-exclamation-triangle" aria-hidden="true"></i> {{ problems() }}
      </button>
    }
    <button
      type="button"
      class="btn icon"
      data-id="undo"
      [disabled]="!store.canUndo()"
      [attr.aria-label]="t.undo"
      [title]="t.undo + ' ' + undoKey()"
      (click)="store.undo()"
    >
      <i class="fa fa-undo" aria-hidden="true"></i>
    </button>
    <button
      type="button"
      class="btn icon"
      data-id="redo"
      [disabled]="!store.canRedo()"
      [attr.aria-label]="t.redo"
      [title]="t.redo + ' ' + redoKey()"
      (click)="store.redo()"
    >
      <i class="fa fa-repeat" aria-hidden="true"></i>
    </button>
  `,
  styles: `
    :host {
      display: flex;
      gap: 6px;
      align-items: center;
      padding: 0 12px 10px;
    }
    .spacer {
      flex: 1;
    }
    .btn {
      min-width: 0;
      padding-inline: 10px;
    }
    .problems {
      color: var(--color-dialog-danger-text);
    }
    .icon {
      width: 32px;
      padding: 0;
    }
    kbd {
      padding: 0 4px;
      color: var(--color-shortcut-text);
      font-family: var(--font-mono);
      font-size: var(--font-size-xs);
      background: var(--color-shortcut-bg);
      border-radius: 3px;
    }
    /* the narrowest window: the shortcut is in the tooltip, too */
    @media (max-width: 370px) {
      kbd {
        display: none;
      }
    }
  `,
  host: { role: 'toolbar', '[attr.aria-label]': 't.tools' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudioToolbar {
  protected readonly store = inject(StudioStore);
  protected readonly t = STUDIO_TEXTS;
  protected readonly on = computed(() => this.store.pick().mode === 'token');
  protected readonly problems = computed(
    () => checkContrast(this.store.draft().tokens).filter((r) => !r.ok).length,
  );
  protected readonly key = computed(() => this.label(this.store.pickShortcut()));
  protected readonly undoKey = computed(() => this.label('Mod+Z'));
  protected readonly redoKey = computed(() => this.label('Mod+Shift+Z'));

  private label(shortcut: string | null): string {
    return shortcut ? formatShortcut(shortcut, this.store.platform()) : '';
  }
}
