import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { pickedColor, toHex } from '../../../../core/theme/color';
import { resolveColor } from '../../../../core/theme/theme-logic';
import { tokenName } from '../../shared/labels';
import { follows, sameColour } from '../../shared/studio-logic';
import { STUDIO_TEXTS } from '../../shared/studio-texts';
import { Swatch } from '../../shared/swatch';
import { StudioStore } from '../studio.store';

/** The other items with the colour in the editor: found with one click, changed together. */
@Component({
  selector: 'app-same-colour',
  imports: [Swatch],
  template: `
    <button
      type="button"
      class="btn find"
      [attr.aria-expanded]="open()"
      [disabled]="!open() && found() === 0"
      [title]="open() ? '' : t.findSameTip"
      (click)="open() ? store.endTogether() : store.findSame()"
    >
      <i class="fa" [class]="open() ? 'fa-times' : 'fa-clone'" aria-hidden="true"></i>
      {{ open() ? t.onlyThis : t.findSame(found()) }}
    </button>
    @if (open()) {
      <div class="box" role="group" [attr.aria-label]="t.together(count())">
        <label class="all">
          <input
            type="checkbox"
            [checked]="all() === true"
            [indeterminate]="all() === null"
            (change)="store.chooseAll(all() !== true)"
          />
          <span role="status">{{ t.together(count()) }}</span>
        </label>
        <ul>
          @for (r of rows(); track r.token) {
            <li>
              <label [title]="r.label + ' (' + r.group + ')'">
                <input
                  type="checkbox"
                  [checked]="r.on"
                  [disabled]="r.along"
                  (change)="store.choose(r.token, !r.on)"
                />
                <app-swatch [color]="r.color" />
                <span class="name">{{ r.label }}</span>
                <span class="group">{{ r.group }}</span>
                @if (r.along) {
                  <i
                    class="fa fa-link"
                    role="img"
                    [title]="t.alongTip"
                    [attr.aria-label]="t.alongTip"
                  ></i>
                }
              </label>
            </li>
          }
        </ul>
      </div>
    }
  `,
  styleUrl: './same-colour.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SameColour {
  readonly token = input.required<string>();
  protected readonly store = inject(StudioStore);
  protected readonly t = STUDIO_TEXTS;

  private readonly tokens = computed(() => this.store.draft().tokens);
  protected readonly open = computed(() => this.store.together() !== null);
  protected readonly found = computed(() => sameColour(this.token(), this.tokens()).length);

  protected readonly rows = computed(() => {
    const { list, chosen } = this.store.together() ?? { list: [], chosen: [] };
    const tokens = this.tokens();
    const group = new Set([this.token(), ...chosen]);
    return list.map((token) => {
      const along = follows(token, group, tokens);
      const c = resolveColor(token, tokens);
      return {
        token,
        along,
        on: along || group.has(token),
        color: c && pickedColor(toHex(c), c),
        ...tokenName(token),
      };
    });
  });
  /** With the colour in the editor itself. */
  protected readonly count = computed(() => 1 + this.rows().filter((r) => r.on).length);
  /** `null`: some of them. */
  protected readonly all = computed(() => {
    const free = this.rows().filter((r) => !r.along);
    const on = free.filter((r) => r.on).length;
    return on === free.length ? true : on === 0 ? false : null;
  });
}
