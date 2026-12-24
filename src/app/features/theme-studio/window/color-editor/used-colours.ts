import {
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  inject,
  output,
  signal,
} from '@angular/core';
import { Tips } from '../../../../shared/tooltip/tips';
import { tokenName } from '../../shared/labels';
import { usedColours } from '../../shared/studio-logic';
import { STUDIO_TEXTS } from '../../shared/studio-texts';
import { Swatch } from '../../shared/swatch';
import { StudioStore } from '../studio.store';

/** Two rows of the window's first width; a wider one has room for all of them in one. */
const MAX = 26;

/** The colours the scheme has already, the most used first; one tab stop, arrow keys. */
@Component({
  selector: 'app-used-colours',
  imports: [Swatch],
  hostDirectives: [Tips],
  template: `
    <h3 id="studio-used">{{ t.usedColours }}</h3>
    <div role="group" aria-labelledby="studio-used" (keydown)="move($any($event))">
      @for (c of colours(); track c.value; let i = $index) {
        <button
          type="button"
          [attr.aria-label]="c.value + ', ' + c.usedBy"
          [attr.data-tip]="c.value + '\\n' + c.usedBy"
          [tabIndex]="i === stop() ? 0 : -1"
          (focus)="focused.set(i)"
          (click)="chosen.emit(c.value)"
        >
          <app-swatch [color]="c.value" />
        </button>
      }
    </div>
  `,
  styles: `
    h3 {
      margin: 0 0 4px;
      color: var(--color-muted);
      font-size: var(--font-size-xs);
      font-weight: 400;
    }
    div {
      display: grid;
      grid-template-columns: repeat(auto-fill, 24px);
      gap: 3px;
    }
    button {
      display: block;
      width: 24px;
      height: 24px;
      padding: 0;
      background: none;
      border: 0;
      border-radius: 4px;
      cursor: pointer;
    }
    app-swatch {
      width: 100%;
      height: 100%;
    }
    button:hover {
      outline: 1px solid var(--color-dialog-text);
      outline-offset: 1px;
    }
    button:focus-visible {
      outline: 2px solid var(--color-focus);
      outline-offset: 1px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UsedColours {
  readonly chosen = output<string>();
  private readonly store = inject(StudioStore);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  protected readonly t = STUDIO_TEXTS;
  protected readonly focused = signal(0);

  protected readonly colours = computed(() =>
    usedColours(this.store.draft().tokens)
      .slice(0, MAX)
      .map((c) => ({
        value: c.value,
        usedBy: this.t.usedBy(
          c.tokens
            .slice(0, 3)
            .map((n) => `${tokenName(n).label} (${tokenName(n).group})`)
            .join(', '),
          Math.max(0, c.tokens.length - 3),
        ),
      })),
  );
  protected readonly stop = computed(() => Math.min(this.focused(), this.colours().length - 1));

  protected move(e: KeyboardEvent): void {
    const last = this.colours().length - 1;
    const i = this.stop();
    const to = {
      ArrowRight: Math.min(i + 1, last),
      ArrowDown: Math.min(i + 1, last),
      ArrowLeft: Math.max(i - 1, 0),
      ArrowUp: Math.max(i - 1, 0),
      Home: 0,
      End: last,
    }[e.key];
    if (to !== undefined && !e.metaKey && !e.ctrlKey && !e.altKey) {
      e.preventDefault();
      this.host.nativeElement.querySelectorAll('button')[to]?.focus();
    }
  }
}
