import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { pairsOf } from '../../shared/studio-logic';
import { STUDIO_TEXTS } from '../../shared/studio-texts';
import { StudioStore } from '../studio.store';

const SHOWN = 3;

/** Contrast of the colour with its partners (WCAG), the worst first. A hint, never a stop. */
@Component({
  selector: 'app-contrast-rows',
  template: `
    @if (rows().length > 0) {
      <h3>{{ t.contrast }}</h3>
      <ul>
        @for (r of rows(); track r.label) {
          <li [class.low]="!r.ok">
            <i
              class="fa"
              [class]="r.ok ? 'fa-check' : 'fa-exclamation-triangle'"
              aria-hidden="true"
            ></i>
            <span class="label">{{ r.label }}</span>
            <span class="ratio">{{ r.ratio }} : 1</span>
            <span>{{ r.ok ? t.contrastOk(r.min) : t.contrastLow(r.min) }}</span>
          </li>
        }
      </ul>
    }
  `,
  styles: `
    h3 {
      margin: 0 0 4px;
      color: var(--color-muted);
      font-size: var(--font-size-xs);
      font-weight: 400;
    }
    ul {
      display: grid;
      gap: 2px;
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      display: grid;
      grid-template-columns: 14px minmax(0, 1fr) auto auto;
      gap: 6px;
      align-items: baseline;
      font-size: var(--font-size-xs);
    }
    .label {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .ratio {
      font-variant-numeric: tabular-nums;
    }
    .fa {
      color: var(--color-muted);
    }
    .low,
    .low .fa {
      color: var(--color-dialog-danger-text);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContrastRows {
  readonly token = input.required<string>();
  private readonly store = inject(StudioStore);
  protected readonly t = STUDIO_TEXTS;

  protected readonly rows = computed(() =>
    pairsOf(this.token(), this.store.draft().tokens)
      .filter((r) => r.ratio !== null)
      .sort((a, b) => a.ratio! / a.pair.min - b.ratio! / b.pair.min)
      .slice(0, SHOWN)
      .map((r) => ({
        label: r.pair.label,
        // rounded down: 4.48 must not read as 4.5 (review 013 #6)
        ratio: (Math.floor(r.ratio! * 10) / 10).toFixed(1),
        min: r.pair.min,
        ok: r.ok,
      })),
  );
}
