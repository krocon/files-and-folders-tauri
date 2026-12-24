import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { pickedColor, toHex } from '../../../core/theme/color';
import { resolveColor } from '../../../core/theme/theme-logic';
import { itemName } from '../shared/labels';
import { STUDIO_TEXTS } from '../shared/studio-texts';
import { Swatch } from '../shared/swatch';
import { StudioStore } from './studio.store';

/** The colours of the spot that was clicked with the pointer. */
@Component({
  selector: 'app-picked-list',
  imports: [Swatch],
  template: `
    <h2 id="studio-spot">{{ t.atThisSpot }}</h2>
    @for (r of rows(); track $index) {
      <button
        type="button"
        [disabled]="r.token === null"
        [attr.aria-current]="r.token !== null && r.token === store.editing() ? 'true' : null"
        (click)="store.edit(r.token)"
      >
        <app-swatch [color]="r.value" />
        <span class="text">
          <span class="name">{{ r.label }}</span>
          <span class="detail">{{ r.detail }}</span>
        </span>
        <span class="value">{{ r.value }}</span>
      </button>
    }
  `,
  styleUrl: './picked-list.css',
  host: { role: 'group', 'aria-labelledby': 'studio-spot' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PickedList {
  protected readonly store = inject(StudioStore);
  protected readonly t = STUDIO_TEXTS;

  protected readonly rows = computed(() => {
    const tokens = this.store.draft().tokens;
    return this.store.picked().map((i) => {
      // what is edited here shows at once; mixed colours keep what was measured
      const c = i.token !== null && !i.mixed ? resolveColor(i.token, tokens) : null;
      return { token: i.token, value: c ? pickedColor(toHex(c), c) : i.value, ...itemName(i) };
    });
  });
}
