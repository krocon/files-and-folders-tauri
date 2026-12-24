import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { TokenGroup } from '../../../core/theme/tokens';
import { ListFilter, problemTokens, tokenRows } from '../shared/studio-logic';
import { STUDIO_TEXTS } from '../shared/studio-texts';
import { StudioStore } from './studio.store';
import { Swatch } from '../shared/swatch';

/**
 * All colours of the scheme by group, with search and filters – the way to everything the
 * pointer cannot reach. One tab stop: the arrow keys walk through rows and headings.
 */
@Component({
  selector: 'app-token-list',
  imports: [Swatch],
  template: `
    <div class="bar">
      <input
        #search
        type="search"
        spellcheck="false"
        autocomplete="off"
        [placeholder]="t.search"
        [attr.aria-label]="t.search"
        [value]="query()"
        (input)="query.set($any($event.target).value)"
        (keydown.arrowdown)="enter($event)"
      />
      <div class="filters" role="group" [attr.aria-label]="t.filter">
        @for (f of filters(); track f.id) {
          <button
            type="button"
            [attr.data-filter]="f.id"
            [attr.aria-pressed]="store.filter() === f.id"
            (click)="store.filter.set(f.id)"
          >
            {{ f.label }}
          </button>
        }
      </div>
    </div>
    <div class="rows">
      @for (g of groups(); track g.group) {
        <button
          type="button"
          class="group"
          [attr.aria-expanded]="isOpen(g.group)"
          [tabIndex]="tab('group:' + g.group)"
          [attr.data-key]="'group:' + g.group"
          (focus)="focused.set('group:' + g.group)"
          (click)="toggle(g.group)"
        >
          <i
            class="fa"
            [class]="isOpen(g.group) ? 'fa-angle-down' : 'fa-angle-right'"
            aria-hidden="true"
          ></i>
          {{ g.label }}
          <span class="count">{{ g.rows.length }}</span>
        </button>
        @if (isOpen(g.group)) {
          @for (r of g.rows; track r.def.name) {
            <button
              type="button"
              class="token"
              [class.current]="r.def.name === store.editing()"
              [attr.aria-current]="r.def.name === store.editing() ? 'true' : null"
              [tabIndex]="tab(r.def.name)"
              [attr.data-key]="r.def.name"
              (focus)="focused.set(r.def.name)"
              (click)="store.edit(r.def.name)"
            >
              <app-swatch [color]="r.css" />
              <span class="label">{{ r.def.label }}</span>
              @if (r.warn) {
                <i class="fa fa-exclamation-triangle warn" aria-hidden="true"></i>
                <span class="sr-only">{{ t.lowContrast }}</span>
              }
              @if (r.changed) {
                <i class="dot" aria-hidden="true"></i>
                <span class="sr-only">{{ t.changed }}</span>
              }
              <span class="value" [class.follows]="r.follows">{{ r.shown }}</span>
            </button>
          }
        }
      } @empty {
        <p class="none">{{ t.noMatches }}</p>
      }
    </div>
  `,
  styleUrl: './token-list.css',
  host: { role: 'region', '[attr.aria-label]': 't.allColours', '(keydown)': 'move($event)' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TokenList {
  protected readonly store = inject(StudioStore);
  protected readonly t = STUDIO_TEXTS;
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly search = viewChild.required<ElementRef<HTMLInputElement>>('search');

  protected readonly query = signal('');
  private readonly shut = signal<ReadonlySet<TokenGroup>>(new Set());
  /** Key of the row that holds the tab stop. */
  protected readonly focused = signal('');

  protected readonly groups = computed(() => {
    const base = this.store.base();
    if (!base) {
      return [];
    }
    return tokenRows(this.store.draft(), base, this.query(), this.store.filter()).map((g) => ({
      ...g,
      rows: g.rows.map((r) => ({
        ...r,
        css: r.hex && `${r.hex}${toHex2(r.alpha)}`,
        follows: r.value.startsWith('var('),
        shown: (r.hex ?? r.value) + (r.alpha < 1 ? ` ${Math.round(r.alpha * 100)}%` : ''),
      })),
    }));
  });

  protected readonly filters = computed<readonly { id: ListFilter; label: string }[]>(() => [
    { id: 'all', label: this.t.filterAll },
    { id: 'changed', label: this.t.filterChanged(this.store.changed().length) },
    { id: 'contrast', label: this.t.filterContrast(problemTokens(this.store.draft().tokens).size) },
  ]);

  /** The rows on screen in their order. */
  private readonly keys = computed(() =>
    this.groups().flatMap((g) => [
      `group:${g.group}`,
      ...(this.isOpen(g.group) ? g.rows.map((r) => r.def.name) : []),
    ]),
  );

  constructor() {
    // "3 contrast problems" in the tools: bring the list into view
    effect(() => {
      if (this.store.problemsRequest() > 0) {
        this.host.nativeElement.scrollIntoView?.({ block: 'end' });
      }
    });
    effect(() => {
      if (this.store.searchRequest() > 0) {
        this.search().nativeElement.focus();
        this.search().nativeElement.select();
      }
    });
  }

  /** While searching or filtering every group is open. */
  protected isOpen(group: TokenGroup): boolean {
    return this.query() !== '' || this.store.filter() !== 'all' || !this.shut().has(group);
  }

  protected toggle(group: TokenGroup): void {
    this.shut.update((s) => {
      const next = new Set(s);
      if (!next.delete(group)) {
        next.add(group);
      }
      return next;
    });
  }

  protected tab(key: string): 0 | -1 {
    const keys = this.keys();
    const stop = keys.includes(this.focused()) ? this.focused() : keys[0];
    return key === stop ? 0 : -1;
  }

  /** ↓ in the search field goes to the first colour. */
  protected enter(e: Event): void {
    e.preventDefault();
    this.focusKey(this.keys().find((k) => !k.startsWith('group:')));
  }

  protected move(e: KeyboardEvent): void {
    if (!(e.target as Element).closest('.rows')) {
      return; // Home/End belong to the text of the search field
    }
    const keys = this.keys();
    const i = keys.indexOf(this.focused());
    const to = {
      ArrowDown: Math.min(i + 1, keys.length - 1),
      ArrowUp: Math.max(i - 1, 0),
      Home: 0,
      End: keys.length - 1,
    }[e.key];
    if (to !== undefined && !e.metaKey && !e.ctrlKey && !e.altKey) {
      e.preventDefault();
      this.focusKey(keys[to]);
    }
  }

  private focusKey(key: string | undefined): void {
    if (key) {
      this.host.nativeElement.querySelector<HTMLElement>(`[data-key="${key}"]`)?.focus();
    }
  }
}

function toHex2(alpha: number): string {
  return Math.round(alpha * 255)
    .toString(16)
    .padStart(2, '0');
}
