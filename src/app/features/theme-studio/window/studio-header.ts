import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { MAX_NAME_LEN } from '../../../core/theme/theme-logic';
import { STUDIO_TEXTS } from '../shared/studio-texts';
import { StudioStore } from './studio.store';

/** Name of the scheme, light/dark, and what will happen to the original. */
@Component({
  selector: 'app-studio-header',
  template: `
    <div class="row">
      <input
        type="text"
        spellcheck="false"
        autocomplete="off"
        [maxLength]="maxName"
        [attr.aria-label]="t.name"
        [value]="store.draft().name"
        [attr.aria-invalid]="nameMissing() ? 'true' : null"
        aria-describedby="studio-origin"
        (input)="store.setName($any($event.target).value)"
      />
      <label class="dark">
        <input
          type="checkbox"
          [checked]="store.draft().dark"
          (change)="store.setDark($any($event.target).checked)"
        />
        {{ t.dark }}
      </label>
    </div>
    <p id="studio-origin">{{ origin() }}</p>
  `,
  styles: `
    :host {
      display: block;
      padding: 12px 12px 10px;
    }
    .row {
      display: flex;
      gap: 12px;
      align-items: center;
    }
    input[type='text'] {
      flex: 1;
      font-weight: 600;
    }
    .dark {
      display: flex;
      gap: 6px;
      align-items: center;
      margin: 0;
      white-space: nowrap;
    }
    p {
      margin: 6px 0 0;
      color: var(--color-muted);
      font-size: var(--font-size-xs);
      line-height: 1.35;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudioHeader {
  protected readonly store = inject(StudioStore);
  protected readonly t = STUDIO_TEXTS;
  protected readonly maxName = MAX_NAME_LEN;
  protected readonly nameMissing = computed(() => this.store.draft().name.trim() === '');
  protected readonly origin = computed(() => {
    const base = this.store.base();
    if (this.nameMissing()) {
      return this.t.nameMissing;
    }
    return base?.builtIn ? this.t.copyOf(base.name) : this.t.ownScheme;
  });
}
