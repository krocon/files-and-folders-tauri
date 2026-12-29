import type { Host } from '../host/host';
import { ACTION_TEXTS } from './action-texts';
import { ActionId, ACTIONS, isActionId } from './action-catalog';
import macos from './keymaps/macos.json';
import windows from './keymaps/windows.json';
import linux from './keymaps/linux.json';
import { Platform } from './platform';
import { canonicalShortcut, formatShortcut } from './shortcut';

/** Action id → shortcuts (canonical strings). */
export type Bindings = Readonly<Partial<Record<ActionId, readonly string[]>>>;
/** As stored in the files: any string keys. */
export type RawBindings = Readonly<Record<string, readonly string[]>>;

export const DEFAULT_KEYMAPS: Readonly<Record<Platform, RawBindings>> = { macos, windows, linux };

/**
 * Keys owned by the GuiExpert Table while the list has the focus (design 002, D6) –
 * never bound to actions.
 */
export const TABLE_NAVIGATION_KEYS: readonly string[] = [
  'ArrowUp',
  'ArrowDown',
  'PageUp',
  'PageDown',
  'Home',
  'End',
  'Mod+Home',
  'Mod+End',
  'Mod+ArrowUp',
  'Mod+ArrowDown',
];

/**
 * Taken by native items of the macOS application menu (Quit, Close, Hide, Minimize,
 * Hide others) – never bound there. `Mod+,` is not reserved: it is the default of
 * `OPEN_SETUP_DLG`, which is the Settings item of that menu (design 014 E9).
 */
export const RESERVED_MACOS: readonly string[] = ['Mod+Q', 'Mod+W', 'Mod+H', 'Mod+M', 'Mod+Alt+H'];

/** Why a key can never be bound: the macOS menu, moving in the file list, the browser. */
export type ReservedReason = 'system' | 'list' | 'browser';

/** Every key that is never bound, and why – the only place that knows (design 092 §3.1). */
export function reservedKeys(
  platform: Platform,
  host: Pick<Host, 'reservedKeys'>,
): ReadonlyMap<string, ReservedReason> {
  const out = new Map<string, ReservedReason>();
  const add = (keys: readonly string[], reason: ReservedReason) => {
    for (const k of keys) {
      out.set(canonicalShortcut(k, platform) ?? k, reason);
    }
  };
  add(host.reservedKeys(platform), 'browser');
  add(TABLE_NAVIGATION_KEYS, 'list');
  add(platform === 'macos' ? RESERVED_MACOS : [], 'system');
  return out;
}

/**
 * The keymap of a host (design 089 E9): its own shortcuts replace the defaults of those
 * actions, and actions it does not have lose theirs – the keys stay with the browser.
 */
export function hostBindings(
  raw: RawBindings,
  host: { readonly keys: RawBindings; readonly offActions: ReadonlySet<string> },
): RawBindings {
  const entries = Object.entries({ ...raw, ...host.keys });
  return Object.fromEntries(entries.filter(([id]) => !host.offActions.has(id)));
}

/** A problem of a keymap as data (design 092 E13); `describeProblem` puts it into words. */
export type KeymapProblem =
  | {
      readonly kind: 'invalid';
      readonly source: ProblemSource;
      readonly raw: string;
      readonly id: ActionId;
    }
  | { readonly kind: 'unknown'; readonly source: ProblemSource; readonly raw: string }
  | {
      readonly kind: 'reserved';
      readonly source: ProblemSource;
      readonly shortcut: string;
      readonly id: ActionId;
      readonly reason: ReservedReason;
    }
  | KeymapConflict;
type ProblemSource = 'default' | 'file';

/** `id` lost `shortcut`: to `owner`, or because `chord` of `owner` starts with it. */
export type KeymapConflict =
  | {
      readonly kind: 'conflict';
      readonly shortcut: string;
      readonly owner: ActionId;
      readonly id: ActionId;
    }
  | {
      readonly kind: 'chord';
      readonly shortcut: string;
      readonly chord: string;
      readonly owner: ActionId;
      readonly id: ActionId;
    };

/** A shortcut of two strokes and the action it runs. */
export interface Chord {
  readonly shortcut: string;
  readonly id: ActionId;
}

export interface ResolvedKeymap {
  readonly bindings: Bindings;
  /** Canonical shortcut → action. */
  readonly lookup: ReadonlyMap<string, ActionId>;
  /** Problems found while merging (shown as notices). */
  readonly problems: readonly KeymapProblem[];
  /** The conflicts among them (one shortcut for two actions, chord prefixes). */
  readonly conflicts: readonly KeymapConflict[];
  /** First stroke → the chords that start with it. */
  readonly chords: ReadonlyMap<string, readonly Chord[]>;
}

/**
 * Defaults + user override (D4/D5): an override entry replaces the list of that
 * action (`[]` = no shortcut). Unknown ids, invalid or reserved shortcuts and
 * double bindings are reported and skipped; on a conflict the override wins and
 * the other action loses that shortcut. The first stroke of a chord alone belongs to
 * nobody: the dispatcher waits for the second one (design 092 E2).
 */
export function resolveKeymap(
  platform: Platform,
  override: RawBindings = {},
  defaults: RawBindings = DEFAULT_KEYMAPS[platform],
  reserved: ReadonlyMap<string, ReservedReason> = reservedKeys(platform, NO_HOST_KEYS),
): ResolvedKeymap {
  const problems: KeymapProblem[] = [];
  const conflicts: KeymapConflict[] = [];
  const merged = new Map<ActionId, string[]>();
  const overridden = new Set<ActionId>();
  const read = (source: ProblemSource, raw: RawBindings) => {
    for (const [id, list] of Object.entries(raw)) {
      if (!isActionId(id)) {
        problems.push({ kind: 'unknown', source, raw: id });
        continue;
      }
      const out: string[] = [];
      for (const text of Array.isArray(list) ? (list as readonly string[]) : []) {
        const shortcut = canonicalShortcut(text, platform);
        const reason = shortcut === null ? undefined : reserved.get(shortcut);
        if (shortcut === null) {
          problems.push({ kind: 'invalid', source, raw: text, id });
        } else if (reason) {
          problems.push({ kind: 'reserved', source, shortcut, id, reason });
        } else if (!out.includes(shortcut)) {
          out.push(shortcut);
        }
      }
      merged.set(id, out);
      if (source === 'file') {
        overridden.add(id);
      }
    }
  };
  read('default', defaults);
  read('file', override);

  const firsts = new Set([...merged.values()].flat().filter(isChord).map(firstStroke));
  const silenced: { shortcut: string; id: ActionId }[] = [];
  // conflicts: overridden actions first, they win
  const lookup = new Map<string, ActionId>();
  const order = [...merged.keys()].sort(
    (a, b) => Number(overridden.has(b)) - Number(overridden.has(a)),
  );
  for (const id of order) {
    const kept: string[] = [];
    for (const shortcut of merged.get(id) ?? []) {
      const owner = lookup.get(shortcut);
      if (firsts.has(shortcut)) {
        silenced.push({ shortcut, id });
      } else if (owner && owner !== id) {
        conflicts.push({ kind: 'conflict', shortcut, owner, id });
      } else {
        lookup.set(shortcut, id);
        kept.push(shortcut);
      }
    }
    merged.set(id, kept);
  }

  const chords = new Map<string, Chord[]>();
  for (const [shortcut, id] of lookup) {
    if (isChord(shortcut)) {
      const first = firstStroke(shortcut);
      chords.set(first, [...(chords.get(first) ?? []), { shortcut, id }]);
    }
  }
  for (const { shortcut, id } of silenced) {
    const chord = chords.get(shortcut)![0];
    conflicts.push({ kind: 'chord', shortcut, chord: chord.shortcut, owner: chord.id, id });
  }
  return {
    bindings: Object.fromEntries(merged) as Bindings,
    lookup,
    problems: [...problems, ...conflicts],
    conflicts,
    chords,
  };
}

const NO_HOST_KEYS: Pick<Host, 'reservedKeys'> = { reservedKeys: () => [] };
export const isChord = (shortcut: string): boolean => shortcut.includes(' ');
export const firstStroke = (shortcut: string): string => shortcut.split(' ')[0];

/**
 * The effective keymap of a host: its defaults and the user's file. A file is shared between
 * the browsers of a server, so entries for actions this host does not have stay out silently.
 */
export function hostKeymap(platform: Platform, host: Host, override: RawBindings): ResolvedKeymap {
  const { offActions } = host;
  return resolveKeymap(
    platform,
    hostBindings(override, { keys: {}, offActions }),
    hostBindings(DEFAULT_KEYMAPS[platform], host),
    reservedKeys(platform, host),
  );
}

/**
 * A problem in words: actions by name, keys as shown everywhere (design 092 L7). Only what has
 * no name or no display form is quoted as it stands in the file, or nobody finds it there (E12).
 */
export function describeProblem(
  p: KeymapProblem,
  platform: Platform,
  show = (s: string) => formatShortcut(s, platform),
): string {
  const t = ACTION_TEXTS;
  const name = (id: ActionId) => ACTIONS[id].label;
  switch (p.kind) {
    case 'unknown':
      return p.source === 'default' ? t.unknownDefault(p.raw) : t.unknownOverride(p.raw);
    case 'invalid':
      return t.invalidShortcut(sourceName(p.source), p.raw, name(p.id));
    case 'reserved':
      return t.reservedShortcut(sourceName(p.source), show(p.shortcut), name(p.id));
    case 'conflict':
      return t.conflict(show(p.shortcut), name(p.owner), name(p.id));
    case 'chord':
      return t.chordWins(show(p.shortcut), name(p.id), show(p.chord), name(p.owner));
  }
}

const sourceName = (source: ProblemSource): string =>
  source === 'default' ? ACTION_TEXTS.defaultKeymap : ACTION_TEXTS.shortcutFile;
