import { ChangeDetectionStrategy, Component, computed, inject, linkedSignal } from '@angular/core';
import { Rgba } from '../../../../core/theme/color';
import { resolveColor } from '../../../../core/theme/theme-logic';
import { tokenDef } from '../../../../core/theme/tokens';
import { EditorColor, editorColor, formatColor, hsvToRgb } from '../../shared/color-math';
import { tokenName } from '../../shared/labels';
import { followers, linkOf } from '../../shared/studio-logic';
import { STUDIO_TEXTS } from '../../shared/studio-texts';
import { Swatch } from '../../shared/swatch';
import { StudioStore } from '../studio.store';
import { ColorFields } from './color-fields';
import { ContrastRows } from './contrast-rows';
import { Move } from './slider';
import { StripSlider } from './strip-slider';
import { Sv, SvArea } from './sv-area';
import { UsedColours } from './used-colours';

const BLACK: Rgba = { r: 0, g: 0, b: 0, a: 1 };
const HUES = `linear-gradient(to right, ${[0, 60, 120, 180, 240, 300, 360]
  .map((h) => `hsl(${h} 100% 50%)`)
  .join()})`;

/**
 * The chosen colour (design 084 E13): area, sliders and numbers, before and now, what it
 * follows, the colours of the scheme, contrast. Every move shows in the main window.
 */
@Component({
  selector: 'app-color-editor',
  imports: [SvArea, StripSlider, ColorFields, UsedColours, ContrastRows, Swatch],
  templateUrl: './color-editor.html',
  styleUrl: './color-editor.css',
  host: { role: 'region', '[attr.aria-label]': 't.editor' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ColorEditor {
  protected readonly store = inject(StudioStore);
  protected readonly t = STUDIO_TEXTS;
  protected readonly hues = HUES;

  protected readonly token = computed(() => {
    const token = this.store.editing();
    return token !== null && tokenDef(token) ? token : null;
  });
  protected readonly names = computed(() => tokenName(this.token() ?? ''));
  private readonly tokens = computed(() => this.store.draft().tokens);
  private readonly stored = computed(() => resolveColor(this.token() ?? '', this.tokens()));

  /** The colour, finer than it is stored – so that sliders neither jump nor forget the hue. */
  protected readonly color = linkedSignal<{ token: string | null; c: Rgba | null }, EditorColor>({
    source: () => ({ token: this.token(), c: this.stored() }),
    computation: ({ token, c }, previous) =>
      editorColor(c ?? BLACK, previous?.source.token === token ? previous.value : undefined),
  });
  protected readonly now = computed(() => formatColor(hsvToRgb(this.color().hsv, this.color().a)));
  protected readonly opaque = computed(() => {
    const { r, g, b } = hsvToRgb(this.color().hsv);
    return `linear-gradient(to right, rgb(${r} ${g} ${b} / 0), rgb(${r} ${g} ${b})), var(--studio-squares)`;
  });

  /** The colour at the start of the session. */
  protected readonly before = computed(() => {
    const c = resolveColor(this.token() ?? '', this.store.start()?.tokens ?? {});
    return c && formatColor(c);
  });
  private readonly beforeValue = computed(
    () => this.store.start()?.tokens[this.token() ?? ''] ?? null,
  );
  protected readonly isBefore = computed(
    () => this.beforeValue() === this.tokens()[this.token() ?? ''],
  );
  protected readonly changed = computed(() => this.store.changed().includes(this.token() ?? ''));

  protected readonly link = computed(() => {
    const source = linkOf(this.token() ?? '', this.tokens());
    return source && { source, ...tokenName(source) };
  });
  protected readonly following = computed(() =>
    this.token() ? followers(this.token()!, this.tokens()) : [],
  );
  protected readonly followingNames = computed(() =>
    this.following()
      .map((t) => `${tokenName(t).label} (${tokenName(t).group})`)
      .join('\n'),
  );

  /** The text in the field is no colour; forgotten with the next one. */
  protected readonly invalid = linkedSignal<string | null, boolean>({
    source: () => `${this.token()} ${this.now()}`,
    computation: () => false,
  });

  protected moveArea({ value, step }: Move<Sv>): void {
    this.set({ ...this.color(), hsv: { ...this.color().hsv, ...value } }, step);
  }

  protected moveHue({ value, step }: Move<number>): void {
    this.set({ ...this.color(), hsv: { ...this.color().hsv, h: value } }, step);
  }

  protected moveOpacity({ value, step }: Move<number>): void {
    this.set({ ...this.color(), a: Math.round(value) / 100 }, step);
  }

  protected moveTo({ value, step }: Move<Rgba>): void {
    this.set(editorColor(value, this.color()), step);
  }

  private set(next: EditorColor, step: 'live' | 'commit'): void {
    const token = this.token();
    if (!token) {
      return;
    }
    this.color.set(next);
    this.store.setColor(token, formatColor(hsvToRgb(next.hsv, next.a)), step);
  }

  protected use(value: string): void {
    this.store.setColor(this.token()!, value, 'commit');
  }

  protected restore(): void {
    const value = this.beforeValue();
    if (value !== null) {
      this.use(value);
    }
  }
}
