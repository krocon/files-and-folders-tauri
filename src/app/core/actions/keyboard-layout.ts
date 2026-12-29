import ansi from './keyboard-layouts/ansi.json';
import blocks from './keyboard-layouts/blocks.json';
import de from './keyboard-layouts/de.json';
import iso from './keyboard-layouts/iso.json';
import us from './keyboard-layouts/us.json';
import { Platform } from './platform';
import {
  CODE_PUNCTUATION,
  eventKey,
  formatStroke,
  HeldModifiers,
  KeyEventLike,
  keyLabel,
  parseShortcut,
  Stroke,
} from './shortcut';

/**
 * Keyboard layouts as data (design 092 §4.1). One more layout is one more file: its form and the
 * labels that differ from the US keyboard, by `KeyboardEvent.code`. The name a key has in the
 * keymap comes from `eventKey`, the function for real key events, never from a second table.
 */
export type LayoutId = 'de' | 'us';

interface Layout {
  readonly label: string;
  /** The shape of the main block. */
  readonly form: string;
  readonly caps: Readonly<Record<string, string>>;
}

const LAYOUTS: Readonly<Record<LayoutId, Layout>> = { de, us };
export const LAYOUT_IDS: readonly LayoutId[] = ['de', 'us'];

export interface DrawnKey {
  readonly code: string;
  /** In units of a letter key. */
  readonly width: number;
}
export interface Gap {
  readonly gap: number;
}

/** In the files: a key, a key with its width, or a gap. */
type Item = string | number | (string | number)[];

/** The rows of the keyboard: main block, navigation block and, if there is room, number pad. */
export function keyboardRows(
  layout: LayoutId,
  platform: Platform,
  numpad: boolean,
): readonly (readonly (DrawnKey | Gap)[])[] {
  const os = platform === 'macos' ? 'mac' : 'pc';
  const main: Item[][] = [...(LAYOUTS[layout].form === 'iso' ? iso : ansi), blocks.bottom[os]];
  const pad: Item[][] = blocks.numpad[os];
  return main.map((row, i) =>
    [...row, 0.25, ...blocks.navigation[i], ...(numpad ? [0.25, ...pad[i]] : [])].map(drawn),
  );
}

function drawn(item: Item): DrawnKey | Gap {
  if (typeof item === 'number') {
    return { gap: item };
  }
  const [code, width] = typeof item === 'string' ? [item, 1] : item;
  return { code: String(code), width: Number(width) };
}

const MODIFIER_CAPS: readonly (readonly [RegExp, string, string])[] = [
  [/^Shift/, '⇧', 'Shift'],
  [/^Control/, '⌃', 'Ctrl'],
  [/^Alt/, '⌥', 'Alt'],
  [/^Meta/, '⌘', '❖'],
  [/^CapsLock/, '⇪', 'Caps'],
  [/^NumLock/, 'Clear', 'Num'],
  [/^NumpadEqual/, 'Num=', 'Num='],
];

/** The character printed on the key, `null` for keys with a name (Enter, F5). */
function charCap(layout: LayoutId, code: string): string | null {
  const other = LAYOUTS[layout].caps[code] ?? CODE_PUNCTUATION[code];
  return other ?? /^(?:Key|Digit)(.)$/.exec(code)?.[1] ?? (code === 'IntlBackslash' ? '<' : null);
}

/** What is printed on the key. */
export function capOf(layout: LayoutId, code: string, platform: Platform): string {
  const modifier = MODIFIER_CAPS.find(([pattern]) => pattern.test(code));
  if (modifier) {
    return modifier[platform === 'macos' ? 1 : 2];
  }
  return charCap(layout, code) ?? keyLabel(eventKey({ key: code, code }) ?? code, platform);
}

/**
 * The name the keymap has for this key, `null` for keys without one (Shift, Caps Lock). With ⌥
 * the Mac types another character (⌥Z = Ω), so `eventKey` only has the code: on a German keyboard
 * the key labelled Z is `Y` then. ⌃ brings the letter back.
 */
export function keyName(
  layout: LayoutId,
  code: string,
  platform: Platform,
  held: HeldModifiers,
): string | null {
  const hidden = platform === 'macos' && held.alt && !held.ctrl && code.startsWith('Key');
  const key = hidden ? '' : (charCap(layout, code) ?? code);
  return eventKey({ key, code }, platform);
}

/** Name → key, by keyboard and the two modifiers a name depends on. */
const KEYS = new Map<string, ReadonlyMap<string, string>>();

/** The key to press for a stroke, `null` if this keyboard has none. */
export function keyOf(stroke: Stroke, layout: LayoutId, platform: Platform): string | null {
  const id = [layout, platform, stroke.alt, stroke.ctrl].join();
  let keys = KEYS.get(id);
  if (!keys) {
    const codes = keyboardRows(layout, platform, true)
      .flat()
      .flatMap((x) => ('code' in x ? [x.code] : []));
    const named = codes.map((c) => [keyName(layout, c, platform, stroke) ?? '', c] as const);
    keys = new Map(named.reverse()); // the Enter key wins over the one of the number pad
    KEYS.set(id, keys);
  }
  return keys.get(stroke.key) ?? null;
}

/** `formatShortcut` with the labels of the layout: `Mod+[` is ⌘Ü on a German keyboard. */
export function shortcutLabel(shortcut: string, platform: Platform, layout: LayoutId): string {
  const strokes = parseShortcut(shortcut, platform);
  return strokes
    ? strokes
        .map((s) => {
          const code = keyOf(s, layout, platform);
          const key = (code && charCap(layout, code)) ?? s.key;
          return formatStroke({ ...s, key }, platform);
        })
        .join(' ')
    : shortcut;
}

export function layoutName(layout: LayoutId): string {
  return LAYOUTS[layout].label;
}

/**
 * The layout a typed key proves, `null` if it could be more than one. Only the letters A–Z on
 * letter keys: Ö and Ü sit in the same place on keyboards that are no QWERTZ.
 */
export function layoutEvidence(evt: KeyEventLike): LayoutId | null {
  if (!/^Key[A-Z]$/.test(evt.code) || !/^[a-z]$/i.test(evt.key)) {
    return null;
  }
  const fits = LAYOUT_IDS.filter((id) => charCap(id, evt.code) === evt.key.toUpperCase());
  return fits.length === 1 ? fits[0] : null;
}

/** Without any key typed yet: somebody who reads German probably types on QWERTZ. */
export function guessLayout(languages: readonly string[]): LayoutId {
  return languages.some((l) => /^de\b/i.test(l)) ? 'de' : 'us';
}
