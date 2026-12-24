import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  ElementRef,
  inject,
  input,
  output,
  viewChild,
} from '@angular/core';
import { Rgba } from '../../../../core/theme/color';
import {
  EditorColor,
  editorColor,
  formatColor,
  fromHsl,
  hslToRgb,
  hsvToRgb,
  parseUserColor,
} from '../../shared/color-math';
import { STUDIO_TEXTS } from '../../shared/studio-texts';
import { StudioStore } from '../studio.store';
import { Move } from './slider';
import { StripSlider } from './strip-slider';

interface Channel {
  readonly label: string;
  readonly short: string;
  readonly value: number;
  readonly max: number;
  readonly unit: string;
  readonly track: string;
}

const NOTATIONS = ['hex', 'rgb', 'hsl'] as const;

/** The colour in numbers: one text field for every notation, or three channels to slide. */
@Component({
  selector: 'app-color-fields',
  imports: [StripSlider],
  template: `
    <div class="tabs" role="group" [attr.aria-label]="t.format">
      @for (n of notations; track n) {
        <button type="button" [attr.aria-pressed]="store.notation() === n" (click)="show(n)">
          {{ n.toUpperCase() }}
        </button>
      }
    </div>
    @if (store.notation() === 'hex') {
      <input
        #field
        type="text"
        class="hex"
        spellcheck="false"
        autocomplete="off"
        [attr.aria-label]="t.valueOf(name())"
        [attr.aria-invalid]="invalid() ? 'true' : null"
        [attr.aria-describedby]="invalid() ? 'studio-invalid' : null"
        (input)="typing(field)"
        (change)="typed(field)"
      />
    } @else {
      <div class="channels">
        @for (c of channels(); track c.short; let i = $index) {
          <span aria-hidden="true">{{ c.short }}</span>
          <app-strip-slider
            [label]="c.label"
            [value]="c.value"
            [max]="c.max"
            [unit]="c.unit"
            [track]="c.track"
            (moved)="slide(i, $event)"
          />
          <input
            #number
            type="text"
            inputmode="numeric"
            [attr.data-channel]="i"
            [value]="round(c.value)"
            [attr.aria-label]="c.label"
            [attr.aria-describedby]="invalid() ? 'studio-invalid' : null"
            (input)="counting(i, number, c)"
            (change)="count(i, number, c)"
          />
        }
      </div>
    }
  `,
  styleUrl: './color-fields.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ColorFields {
  readonly token = input.required<string>();
  /** Name of the colour (for the text field). */
  readonly name = input.required<string>();
  readonly color = input.required<EditorColor>();
  readonly invalid = input(false);
  readonly moved = output<Move<EditorColor>>();
  readonly refused = output<void>();
  protected readonly store = inject(StudioStore);
  protected readonly t = STUDIO_TEXTS;
  protected readonly notations = NOTATIONS;
  protected readonly round = Math.round;

  private readonly rgba = computed(() => hsvToRgb(this.color().hsv, this.color().a));
  protected readonly text = computed(() => formatColor(this.rgba()));
  private readonly field = viewChild<ElementRef<HTMLInputElement>>('field');

  constructor() {
    // no binding: another colour replaces a wrong text also when its value is the same
    effect(() => {
      this.token();
      const text = this.text();
      const field = this.field()?.nativeElement;
      if (field) {
        field.value = text;
      }
    });
  }

  protected show(notation: (typeof NOTATIONS)[number]): void {
    this.store.takePending();
    this.store.notation.set(notation);
  }

  protected readonly channels = computed<readonly Channel[]>(() => {
    const c = this.rgba();
    const css = (x: Rgba) => `rgb(${x.r} ${x.g} ${x.b})`;
    const track = (...colours: Rgba[]) => `linear-gradient(to right, ${colours.map(css).join()})`;
    if (this.store.notation() === 'rgb') {
      const channel = (key: 'r' | 'g' | 'b', label: string): Channel => ({
        label,
        short: key.toUpperCase(),
        value: c[key],
        max: 255,
        unit: '',
        track: track({ ...c, [key]: 0 }, { ...c, [key]: 255 }),
      });
      return [channel('r', this.t.red), channel('g', this.t.green), channel('b', this.t.blue)];
    }
    const { h, s, l } = this.color().hsl;
    return [
      {
        label: this.t.hue,
        short: 'H',
        value: h,
        max: 360,
        unit: '°',
        track: track(
          ...[0, 60, 120, 180, 240, 300, 360].map((x) => hslToRgb({ h: x, s: 1, l: 0.5 })),
        ),
      },
      {
        label: this.t.saturation,
        short: 'S',
        value: s * 100,
        max: 100,
        unit: ' %',
        track: track(hslToRgb({ h, s: 0, l }), hslToRgb({ h, s: 1, l })),
      },
      {
        label: this.t.lightness,
        short: 'L',
        value: l * 100,
        max: 100,
        unit: ' %',
        track: track(
          hslToRgb({ h, s, l: 0 }),
          hslToRgb({ h, s, l: 0.5 }),
          hslToRgb({ h, s, l: 1 }),
        ),
      },
    ];
  });

  protected slide(i: number, { value, step }: Move<number>): void {
    this.moved.emit({ value: this.withChannel(i, value), step });
  }

  private withChannel(i: number, value: number): EditorColor {
    const before = this.color();
    const a = before.a === 0 ? 1 : before.a; // moving an invisible colour would show nothing
    if (this.store.notation() === 'rgb') {
      const key = (['r', 'g', 'b'] as const)[i];
      return editorColor({ ...this.rgba(), a, [key]: Math.round(value) }, before);
    }
    const { h, s, l } = before.hsl;
    return fromHsl(
      {
        h: i === 0 ? value : h,
        s: i === 1 ? value / 100 : s,
        l: i === 2 ? value / 100 : l,
      },
      a,
      before,
    );
  }

  /** Saving, closing or going on takes a value that is not entered yet. */
  protected counting(i: number, field: HTMLInputElement, c: Channel): void {
    this.store.pending =
      field.value === String(Math.round(c.value)) ? null : () => this.count(i, field, c);
  }

  protected count(i: number, field: HTMLInputElement, c: Channel): void {
    this.store.pending = null;
    const n = Number(field.value.trim().replace(',', '.') || NaN);
    if (Number.isNaN(n)) {
      this.refused.emit();
      return;
    }
    this.moved.emit({
      value: this.withChannel(i, Math.min(c.max, Math.max(0, n))),
      step: 'commit',
    });
    field.value = String(Math.round(this.channels()[i].value));
  }

  protected typing(field: HTMLInputElement): void {
    this.store.pending = field.value === this.text() ? null : () => this.typed(field);
  }

  protected typed(field: HTMLInputElement): void {
    this.store.pending = null;
    const c = parseUserColor(field.value);
    if (c) {
      this.moved.emit({ value: editorColor(c, this.color()), step: 'commit' });
      field.value = formatColor(c);
    } else {
      this.refused.emit();
    }
  }
}
