import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  DOCUMENT,
  effect,
  ElementRef,
  inject,
  InjectionToken,
  input,
  output,
  signal,
  untracked,
} from '@angular/core';
import { Platform } from '../../../../core/actions/platform';
import { strokeFromEvent, strokeToString } from '../../../../core/actions/shortcut';
import { ThemeService } from '../../../../core/theme/theme.service';
import { PickItem, PickMode } from '../../../../core/themestudio/theme-studio.models';
import { colourTokens } from '../../shared/studio-logic';
import { itemName } from '../../shared/labels';
import { STUDIO_TEXTS } from '../../shared/studio-texts';
import { Swatch } from '../../shared/swatch';
import { STUDIO_FRAME } from '../studio-frame';
import { realProbeDom, removeProbe } from './probe-dom';
import { PickResult, probeAt, ProbeCache, ProbeDom } from './token-probe';

/** The browser behind the pointer (tests replace it). */
export const PICK_DOM = new InjectionToken<(doc: Document, tokens: readonly string[]) => ProbeDom>(
  'PICK_DOM',
  { providedIn: 'root', factory: () => realProbeDom },
);

interface Size {
  readonly width: number;
  readonly height: number;
}
interface Spot {
  readonly result: PickResult;
  readonly x: number;
  readonly y: number;
}

/** Where a look takes longer than this, some times, it waits until the mouse rests. */
const SLOW_MS = 8;
const SLOW_LOOKS = 3;
const REST_MS = 40;

/** So much turning of the wheel chooses the next row (a trackpad sends many small steps). */
const WHEEL_STEP = 100;

const WIDTH = 320;
const ROW = 38;

/** Below right of the pointer; on the other side where there is no room. */
export function placeCallout(
  x: number,
  y: number,
  size: Size,
  view: Size,
): { x: number; y: number } {
  const right = x + 14;
  const below = y + 18;
  return {
    x: Math.max(4, right + size.width <= view.width ? right : x - 14 - size.width),
    y: Math.max(4, below + size.height <= view.height ? below : y - 18 - size.height),
  };
}

function sameColours(a: readonly PickItem[], b: readonly PickItem[]): boolean {
  return a.length === b.length && a.every((x, i) => x.token === b[i].token && x.role === b[i].role);
}

/** Still the same element with the same colours: the chosen row stays chosen. */
function sameSpot(a: Spot | null, b: Spot | null): boolean {
  return (
    a !== null &&
    b !== null &&
    a.result.target === b.result.target &&
    sameColours(a.result.items, b.result.items)
  );
}

/** Mouse events the app must not see while the pointer is on. */
const BLOCKED = [
  'pointerdown',
  'pointerup',
  'mousedown',
  'mouseup',
  'click',
  'auxclick',
  'dblclick',
  'contextmenu',
  'dragstart',
  'wheel',
  'touchstart',
] as const;

/**
 * The colour pointer over the app (design 084 E9/E10): a callout names the colours under
 * the mouse; a click keeps the spot and makes its rows buttons. It lies above everything,
 * takes all clicks and keys, and reads computed styles only. Its own look is fixed, so
 * it is readable over any draft.
 */
@Component({
  selector: 'app-pick-overlay',
  imports: [Swatch],
  template: `
    @if (inside() && seconds() === 0) {
      @if (hoverBox(); as b) {
        <div class="frame" [style]="b"></div>
      }
      @if (heldBox(); as b) {
        <div class="frame held" [style]="b"></div>
      }
      @if (callout(); as c) {
        <div class="callout" [style.transform]="c.transform">
          @for (r of c.rows; track $index) {
            @if (c.held) {
              <button
                type="button"
                tabindex="-1"
                [attr.data-index]="$index"
                [attr.data-token]="r.token"
                [disabled]="r.disabled"
                [attr.aria-pressed]="$index === selected()"
              >
                <app-swatch [color]="r.value" />
                <span class="text">
                  <span class="name">{{ r.label }}</span>
                  <span class="detail">{{ r.detail }}</span>
                </span>
                <span class="value">{{ r.value }}</span>
              </button>
            } @else {
              <div
                class="row"
                [attr.data-index]="$index"
                [attr.data-token]="r.token"
                [class.off]="r.disabled"
                [class.aim]="mode() === 'color' && $index === aim()"
              >
                <app-swatch [color]="r.value" />
                <span class="text">
                  <span class="name">{{ r.label }}</span>
                  <span class="detail">{{ r.detail }}</span>
                </span>
                <span class="value">{{ r.value }}</span>
              </div>
            }
          }
        </div>
      }
    }
    <div class="hint" role="status" [class.low]="hintLow()">
      <i class="fa" [class]="mode() === 'color' ? 'fa-eyedropper' : 'fa-crosshairs'"></i>
      {{ hint() }}
    </div>
  `,
  styleUrl: './pick-overlay.css',
  host: { '[class.through]': 'through()' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PickOverlay {
  readonly mode = input.required<PickMode>();
  /** Countdown: until 0 the app works as always. */
  readonly seconds = input(0);
  /** The token in the studio's editor. */
  readonly editing = input<string | null>(null);
  readonly platform = input<Platform>('linux');
  /** The shortcut that switches the pointer. */
  readonly shortcut = input<string | null>(null);
  /** Name of the Alt key. */
  readonly alt = input('Alt');
  readonly picked = output<{ readonly items: readonly PickItem[]; readonly selected: number }>();
  readonly stopped = output<void>();

  private readonly doc = inject(DOCUMENT);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly frame = inject(STUDIO_FRAME);
  private readonly theme = inject(ThemeService);
  private readonly tokens = colourTokens().map((t) => t.name);
  private readonly dom = inject(PICK_DOM)(this.doc, this.tokens);
  private readonly cache: ProbeCache = new WeakMap();

  private readonly altHeld = signal(false);
  protected readonly through = computed(() => this.seconds() > 0 || this.altHeld());
  protected readonly inside = signal(true);
  private readonly point = signal<{ x: number; y: number } | null>(null);
  private readonly hover = signal<Spot | null>(null);
  private readonly held = signal<Spot | null>(null);
  private readonly chosen = signal(0);
  /** Eyedropper: the row a click takes. */
  protected readonly aim = signal(0);
  private wheel = 0;
  private framePending = false;
  private onCallout = false;
  /** A button went down while the pointer was on. */
  private pressed = false;
  private slowLooks = 0;
  private rest: ReturnType<typeof setTimeout> | undefined;
  private destroyed = false;

  protected readonly selected = computed(() => {
    const items = this.held()?.result.items ?? [];
    const editing = this.editing();
    const i = editing === null ? -1 : items.findIndex((it) => it.token === editing);
    return i >= 0 && items[this.chosen()]?.token !== editing ? i : this.chosen();
  });

  protected readonly callout = computed(() => {
    const held = this.held();
    const spot = held ?? this.hover();
    if (!spot || spot.result.items.length === 0) {
      return null;
    }
    const items = spot.result.items;
    const size = { width: WIDTH, height: items.length * ROW + 10 };
    const at = placeCallout(spot.x, spot.y, size, this.view());
    return {
      held: held !== null,
      transform: `translate(${at.x}px, ${at.y}px)`,
      rows: items.map((i) => ({
        ...itemName(i),
        token: i.token,
        value: i.value,
        // the eyedropper takes any colour, the pointer only those of the scheme
        disabled: i.token === null && this.mode() !== 'color',
      })),
    };
  });

  protected readonly hoverBox = computed(() => {
    const target = this.hover()?.result.target;
    return target && target !== this.held()?.result.target ? this.box(target) : null;
  });
  protected readonly heldBox = computed(() => {
    const target = this.held()?.result.target;
    return target ? this.box(target) : null;
  });

  protected readonly hintLow = computed(() => {
    const p = this.point();
    return p !== null && p.y < 80 && Math.abs(p.x - this.view().width / 2) < 320;
  });
  protected readonly hint = computed(() => {
    if (this.seconds() > 0) {
      return STUDIO_TEXTS.hostCountdown(this.seconds());
    }
    return this.mode() === 'color'
      ? STUDIO_TEXTS.hostEyedropper
      : STUDIO_TEXTS.hostPointer(this.alt());
  });

  constructor() {
    const view = this.doc.defaultView!;
    const move = (e: Event) => this.onMove(e as PointerEvent);
    const block = (e: Event) => this.onMouse(e as MouseEvent);
    const down = (e: KeyboardEvent) => this.onKey(e);
    const up = (e: KeyboardEvent) => e.key === 'Alt' && this.altHeld.set(false);
    const blur = () => this.altHeld.set(false);
    const leave = () => this.inside.set(false);
    // window, capture: before every handler of the app (its dispatcher listens on document)
    view.addEventListener('pointermove', move, true);
    BLOCKED.forEach((t) => view.addEventListener(t, block, { capture: true, passive: false }));
    view.addEventListener('keydown', down, true);
    view.addEventListener('keyup', up, true);
    view.addEventListener('blur', blur);
    this.doc.documentElement.addEventListener('mouseleave', leave);
    inject(DestroyRef).onDestroy(() => {
      this.destroyed = true;
      clearTimeout(this.rest);
      view.removeEventListener('pointermove', move, true);
      BLOCKED.forEach((t) => view.removeEventListener(t, block, true));
      view.removeEventListener('keydown', down, true);
      view.removeEventListener('keyup', up, true);
      view.removeEventListener('blur', blur);
      this.doc.documentElement.removeEventListener('mouseleave', leave);
      removeProbe(this.doc);
    });
    // the draft changed: the values in the callout follow it
    effect(() => {
      this.theme.applied();
      untracked(() => this.look());
    });
    // the countdown is over, or Alt changed what is under the mouse
    effect(() => {
      this.through();
      untracked(() => this.look());
    });
  }

  private view(): Size {
    const { innerWidth: width, innerHeight: height } = this.doc.defaultView!;
    return { width, height };
  }

  private box(target: Element): Record<string, string> {
    const r = this.dom.rect(target);
    return {
      transform: `translate(${r.left}px, ${r.top}px)`,
      width: `${r.right - r.left}px`,
      height: `${r.bottom - r.top}px`,
    };
  }

  private onMove(e: PointerEvent): void {
    this.point.set({ x: e.clientX, y: e.clientY });
    this.inside.set(true);
    this.onCallout = (e.target as Element).closest?.('.callout') != null;
    this.look();
  }

  /** Looks at the spot under the mouse (and the kept one) with the next frame. */
  private look(): void {
    if (this.framePending) {
      return;
    }
    if (this.slowLooks >= SLOW_LOOKS) {
      clearTimeout(this.rest);
      this.rest = setTimeout(() => this.lookNow(), REST_MS);
    } else {
      this.lookNow();
    }
  }

  private lookNow(): void {
    this.framePending = true;
    this.frame(() => {
      this.framePending = false;
      const p = this.point();
      if (this.destroyed || this.seconds() > 0 || !p) {
        return;
      }
      const next = this.onCallout ? null : this.probe(p.x, p.y);
      if (!sameSpot(next, this.hover())) {
        this.aim.set(0);
        this.wheel = 0;
      }
      this.hover.set(next);
      const held = this.held();
      if (held) {
        const again = this.probe(held.x, held.y);
        // the area is still there, or the list drew it anew: only its values may be new
        const old = held.result;
        if (
          again &&
          (again.result.target === old.target ||
            (!old.target.isConnected && sameColours(again.result.items, old.items)))
        ) {
          this.held.set(again);
        }
      }
    });
  }

  private probe(x: number, y: number): Spot | null {
    const start = performance.now();
    const own = this.host.nativeElement;
    const result = probeAt(
      this.dom,
      x,
      y,
      this.tokens,
      (el) => own.contains(el),
      this.cache,
      this.mode() === 'color',
    );
    const took = performance.now() - start;
    own.dataset['probeMs'] = took.toFixed(2);
    this.slowLooks = Math.max(
      0,
      Math.min(2 * SLOW_LOOKS, this.slowLooks + (took > SLOW_MS ? 1 : -1)),
    );
    return result && { result, x, y };
  }

  private onMouse(e: MouseEvent): void {
    if (this.seconds() > 0) {
      return;
    }
    if (e.type === 'pointerdown') {
      this.pressed = true;
    } else if (!this.pressed && (e.type === 'pointerup' || e.type === 'mouseup')) {
      return; // the end of a drag that began before the pointer was on
    }
    e.preventDefault();
    e.stopImmediatePropagation();
    if (e.type === 'wheel') {
      this.onWheel((e as WheelEvent).deltaY);
    }
    if (e.type !== 'click') {
      return;
    }
    this.pressed = false;
    const row = (e.target as Element).closest?.('[data-index]');
    const held = this.held();
    if (held && row && this.host.nativeElement.contains(row)) {
      this.choose(held, Number((row as HTMLElement).dataset['index']));
      return;
    }
    if ((e.target as Element).closest?.('.callout')) {
      return;
    }
    this.point.set({ x: e.clientX, y: e.clientY });
    const spot = this.probe(e.clientX, e.clientY);
    if (spot && spot.result.items.length > 0) {
      const aim = sameSpot(spot, this.hover()) ? this.aim() : 0;
      this.held.set(spot);
      this.choose(spot, this.mode() === 'color' ? aim : spot.result.selected);
    }
  }

  private onWheel(delta: number): void {
    this.wheel += delta || 0;
    if (Math.abs(this.wheel) >= WHEEL_STEP) {
      this.moveAim(Math.sign(this.wheel));
      this.wheel = 0;
    }
  }

  private moveAim(by: number): void {
    const count = this.hover()?.result.items.length ?? 0;
    this.aim.update((i) => Math.max(0, Math.min(count - 1, i + by)));
  }

  private choose(spot: Spot, index: number): void {
    const item = spot.result.items[index];
    if (!item || (item.token === null && this.mode() !== 'color' && index !== 0)) {
      return;
    }
    this.chosen.set(index);
    this.picked.emit({ items: spot.result.items, selected: index });
  }

  private onKey(e: KeyboardEvent): void {
    if (this.seconds() > 0) {
      return;
    }
    e.preventDefault();
    e.stopImmediatePropagation();
    const stroke = strokeFromEvent(e, this.platform());
    if (e.key === 'Alt') {
      this.altHeld.set(true);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      this.moveAim(e.key === 'ArrowUp' ? -1 : 1);
    } else if (
      stroke &&
      !e.repeat &&
      ['Escape', this.shortcut()].includes(strokeToString(stroke))
    ) {
      this.stopped.emit();
    }
  }
}
