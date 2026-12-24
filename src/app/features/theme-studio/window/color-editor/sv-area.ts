import {
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  inject,
  input,
  output,
} from '@angular/core';
import { STUDIO_TEXTS } from '../../shared/studio-texts';
import { drag, KeyHold, keyStep, Move } from './slider';

export interface Sv {
  readonly s: number;
  readonly v: number;
}

/** Saturation (left – right) and brightness (down – up) of one hue: a slider with two axes. */
@Component({
  selector: 'app-sv-area',
  template: `<i [style.left.%]="s() * 100" [style.top.%]="100 - v() * 100"></i>`,
  styles: `
    :host {
      position: relative;
      display: block;
      height: 108px;
      background:
        linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, transparent);
      border-radius: 6px;
      box-shadow: inset 0 0 0 1px rgb(128 128 128 / 45%);
      cursor: crosshair;
      touch-action: none;
    }
    /* the knob can be taken where it sticks out */
    :host::before {
      position: absolute;
      inset: -8px;
      content: '';
    }
    :host(:focus-visible) {
      outline: 2px solid var(--color-focus);
      outline-offset: 2px;
    }
    i {
      position: absolute;
      width: 16px;
      height: 16px;
      margin: -8px 0 0 -8px;
      border: 2px solid #fff;
      border-radius: 50%;
      box-shadow:
        0 0 0 1px rgb(0 0 0 / 60%),
        inset 0 0 0 1px rgb(0 0 0 / 60%);
      pointer-events: none;
    }
  `,
  host: {
    role: 'slider',
    tabindex: '0',
    'aria-orientation': 'horizontal',
    'aria-valuemin': '0',
    'aria-valuemax': '100',
    '[attr.aria-label]': 't.area',
    '[attr.aria-valuenow]': 'percent().s',
    '[attr.aria-valuetext]': 't.areaValue(percent().s, percent().v)',
    '[style.background-color]': 'hueCss()',
    '(pointerdown)': 'start($event)',
    '(keydown)': 'key($event)',
    '(keyup)': 'hold.release()',
    '(blur)': 'hold.release()',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SvArea {
  readonly hue = input.required<number>();
  readonly s = input.required<number>();
  readonly v = input.required<number>();
  readonly moved = output<Move<Sv>>();
  protected readonly hold = new KeyHold<Sv>((m) => this.moved.emit(m));
  protected readonly t = STUDIO_TEXTS;
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly hueCss = computed(() => `hsl(${this.hue()} 100% 50%)`);
  protected readonly percent = computed(() => ({
    s: Math.round(this.s() * 100),
    v: Math.round(this.v() * 100),
  }));

  protected start(e: PointerEvent): void {
    drag(e, this.host.nativeElement, (x, y, step) =>
      this.moved.emit({ value: { s: x, v: 1 - y }, step }),
    );
  }

  protected key(e: KeyboardEvent): void {
    const by = keyStep(e);
    if (by) {
      e.preventDefault();
      const unit = (v: number) => Math.min(1, Math.max(0, v));
      this.hold.press({ s: unit(this.s() + by.x / 100), v: unit(this.v() + by.y / 100) });
    }
  }
}
