import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { pickedColor, toHex } from '../../../../core/theme/color';
import { resolveColor } from '../../../../core/theme/theme-logic';
import { GROUP_LABELS, tokenDef } from '../../../../core/theme/tokens';
import { STUDIO_TEXTS } from '../../shared/studio-texts';
import { StudioStore } from '../studio.store';

/** The chosen colour. First version (084): the system's picker and a text field. */
@Component({
  selector: 'app-color-editor',
  template: `
    @if (def(); as d) {
      <h2>{{ d.label }}</h2>
      <p>{{ group() }}</p>
      <div class="row">
        <input
          type="color"
          [value]="hex()"
          [attr.aria-label]="d.label"
          (input)="set($any($event.target).value, 'live')"
          (change)="set($any($event.target).value, 'commit')"
        />
        <input
          type="text"
          class="value"
          spellcheck="false"
          [value]="value()"
          [attr.aria-label]="t.valueOf(d.label)"
          [attr.aria-invalid]="invalid() ? 'true' : null"
          (input)="typing($any($event.target))"
          (change)="type($any($event.target).value)"
        />
      </div>
      @if (invalid()) {
        <p class="error" role="alert">{{ t.invalidColour }}</p>
      }
      <button type="button" class="btn" [title]="t.showInWindowTip" (click)="store.flash(d.name)">
        {{ t.showInWindow }}
      </button>
    } @else {
      <h2>{{ t.emptyTitle }}</h2>
      <p>{{ t.emptyText }}</p>
    }
  `,
  styles: `
    :host {
      display: block;
      padding: 12px;
      border-bottom: 1px solid var(--color-border);
    }
    h2 {
      margin: 0;
      font-size: var(--font-size-md);
    }
    p {
      margin: 2px 0 8px;
      color: var(--color-muted);
      font-size: var(--font-size-xs);
    }
    .row {
      display: flex;
      gap: 8px;
    }
    .value {
      flex: 1;
      font-family: var(--font-mono);
    }
    .btn {
      margin-top: 8px;
    }
    .error {
      margin: 6px 0 0;
      color: var(--color-dialog-danger-text);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ColorEditor {
  protected readonly store = inject(StudioStore);
  protected readonly t = STUDIO_TEXTS;
  protected readonly invalid = signal(false);
  protected readonly def = computed(() => tokenDef(this.store.editing() ?? ''));
  protected readonly group = computed(() => GROUP_LABELS[this.def()?.group ?? 'general']);
  protected readonly value = computed(
    () => this.store.draft().tokens[this.def()?.name ?? ''] ?? '',
  );
  private readonly color = computed(() =>
    resolveColor(this.def()?.name ?? '', this.store.draft().tokens),
  );
  protected readonly hex = computed(() => {
    const c = this.color();
    return c ? toHex(c) : '#000000';
  });

  protected set(hex: string, step: 'live' | 'commit'): void {
    this.invalid.set(false);
    this.store.setColor(this.def()!.name, pickedColor(hex, this.color()), step);
  }

  /** Saving or closing takes a value that is not entered yet. */
  protected typing(field: HTMLInputElement): void {
    this.store.pending = () => this.type(field.value);
  }

  protected type(value: string): void {
    this.store.pending = null;
    this.invalid.set(!this.store.setColor(this.def()!.name, value.trim(), 'commit'));
  }
}
