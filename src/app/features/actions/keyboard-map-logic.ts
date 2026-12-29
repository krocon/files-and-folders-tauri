import { ActionCategory, ACTIONS } from '../../core/actions/action-catalog';
import {
  capOf,
  DrawnKey,
  Gap,
  keyboardRows,
  keyName,
  keyOf,
  LayoutId,
} from '../../core/actions/keyboard-layout';
import { isChord } from '../../core/actions/keymap';
import type { Platform } from '../../core/actions/platform';
import { HeldModifiers, parseShortcut, strokeToString } from '../../core/actions/shortcut';
import { checkShortcut, ShortcutCheck } from '../../core/actions/shortcut-check';
import type { EditState } from '../../core/actions/shortcut-edit';

/** A shortcut that works, and what it runs. */
export interface MapEntry {
  readonly kind: 'action' | 'extra';
  readonly shortcut: string;
  readonly id: string;
  readonly label: string;
  /** `null` for tools and the starter menu. */
  readonly category: ActionCategory | null;
}

/** One key of the drawn keyboard on one layer (design 092 §4.2). */
export interface MapKey extends DrawnKey {
  readonly cap: string;
  /** What a press records here, `null` for keys without a name (Shift, Caps Lock). */
  readonly shortcut: string | null;
  /** What it is now – the answer of the dialog for a press, without an action asking for it. */
  readonly check: ShortcutCheck | null;
  readonly owner: MapEntry | null;
  /** It runs another action than by default, or none any more. */
  readonly changed: boolean;
  /** The same key on the other layers. */
  readonly others: readonly MapEntry[];
}

export interface KeyboardMap {
  readonly rows: readonly (readonly (MapKey | Gap)[])[];
  /** Shortcuts of this layer that are on a key. */
  readonly count: number;
  /** Shortcuts of all layers that are on no key: chords, F13, the number pad if it is not drawn. */
  readonly rest: readonly MapEntry[];
}

/**
 * The keyboard for one layer (= the modifiers held). Every shortcut that works is on one key of
 * one layer or in `rest`, so none is missing without a word.
 */
export function keyboardMap(
  state: EditState,
  layout: LayoutId,
  layer: HeldModifiers,
  numpad: boolean,
): KeyboardMap {
  const { platform, keymap, defaults } = state;
  const rows = keyboardRows(layout, platform, numpad);
  const codes = new Set(rows.flatMap((r) => r.flatMap((x) => ('code' in x ? [x.code] : []))));

  const byKey = new Map<string, MapEntry[]>();
  const rest: MapEntry[] = [];
  const byShortcut = new Map<string, MapEntry>();
  for (const entry of entries(state)) {
    byShortcut.set(entry.shortcut, entry);
    const code = isChord(entry.shortcut) ? null : codeOf(entry.shortcut, platform, layout);
    if (code && codes.has(code)) {
      byKey.set(code, [...(byKey.get(code) ?? []), entry]);
    } else {
      rest.push(entry);
    }
  }
  const before = new Map(
    Object.entries(defaults).flatMap(([id, list]) => (list ?? []).map((s) => [s, id] as const)),
  );

  let count = 0;
  const key = (drawn: DrawnKey): MapKey => {
    const { code } = drawn;
    const cap = capOf(layout, code, platform);
    const name = keyName(layout, code, platform, layer);
    if (name === null) {
      return {
        ...drawn,
        cap,
        shortcut: null,
        check: null,
        owner: null,
        changed: false,
        others: [],
      };
    }
    const shortcut = strokeToString({ ...layer, key: name });
    const owner = byShortcut.get(shortcut) ?? null;
    // both Enter keys send the same
    const mine = byKey.get(code === 'NumpadEnter' ? 'Enter' : code) ?? [];
    count += owner && code !== 'NumpadEnter' ? 1 : 0;
    return {
      ...drawn,
      cap,
      shortcut,
      check: checkShortcut(state, null, shortcut),
      owner,
      changed: before.get(shortcut) !== keymap.lookup.get(shortcut),
      others: mine.filter((e) => e.shortcut !== shortcut),
    };
  };
  const mapped = rows.map((row) => row.map((x) => ('code' in x ? key(x) : x)));
  return { rows: mapped, count, rest };
}

/** The key a shortcut starts on, for the filter and the highlight of the list. */
export function codeOf(shortcut: string, platform: Platform, layout: LayoutId): string | null {
  const strokes = parseShortcut(shortcut, platform);
  return strokes && keyOf(strokes[0], layout, platform);
}

function entries({ keymap, extras }: EditState): MapEntry[] {
  return [
    ...[...keymap.lookup].map(([shortcut, id]) => ({
      kind: 'action' as const,
      shortcut,
      id,
      label: ACTIONS[id].label,
      category: ACTIONS[id].category,
    })),
    ...[...extras].map(([shortcut, { id, label }]) => ({
      kind: 'extra' as const,
      shortcut,
      id,
      label,
      category: null,
    })),
  ];
}

export type Step = 'ArrowLeft' | 'ArrowRight' | 'ArrowUp' | 'ArrowDown' | 'Home' | 'End';

/** The key the focus moves to: the next one in the row, or the one above or below by position. */
export function neighbour(rows: KeyboardMap['rows'], from: string, step: Step): string {
  const lines = rows.map(namedKeys).filter((line) => line.length > 0);
  const y = lines.findIndex((line) => line.some((k) => k.code === from));
  if (y < 0) {
    return lines[0][0].code;
  }
  const line = lines[y];
  const x = line.findIndex((k) => k.code === from);
  const next = {
    ArrowLeft: () => line[x - 1],
    ArrowRight: () => line[x + 1],
    Home: () => line[0],
    End: () => line[line.length - 1],
    ArrowUp: () => across(lines.slice(0, y).reverse(), line[x].middle),
    ArrowDown: () => across(lines.slice(y + 1), line[x].middle),
  }[step]();
  return next?.code ?? from;
}

interface Spot {
  readonly code: string;
  readonly middle: number;
}

function namedKeys(row: KeyboardMap['rows'][number]): Spot[] {
  const out: Spot[] = [];
  let x = 0;
  for (const item of row) {
    if ('code' in item) {
      if (item.shortcut !== null) {
        out.push({ code: item.code, middle: x + item.width / 2 });
      }
      x += item.width;
    } else {
      x += item.gap;
    }
  }
  return out;
}

/** The key above or below: the arrow keys and the block over them have an empty row between them. */
function across(lines: readonly (readonly Spot[])[], x: number): Spot | undefined {
  const distance = (k: Spot) => Math.abs(k.middle - x);
  const nearest = lines.map((l) =>
    l.reduce((best, k) => (distance(k) < distance(best) ? k : best)),
  );
  return nearest.find((k) => distance(k) <= 2) ?? nearest[0];
}
