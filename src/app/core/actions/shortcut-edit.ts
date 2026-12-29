import type { Host } from '../host/host';
import { ActionId, isActionId } from './action-catalog';
import {
  Bindings,
  firstStroke,
  hostKeymap,
  isChord,
  RawBindings,
  reservedKeys,
  ResolvedKeymap,
} from './keymap';
import type { Platform } from './platform';
import { canonicalShortcut } from './shortcut';
import { CheckContext, Owner, ownerOf } from './shortcut-check';

/** Shortcuts per action the file keeps (`MAX_SHORTCUTS` in `keymap.rs` cuts the rest). */
export const MAX_SHORTCUTS = 8;

/** Entries of the shortcut file to write in one step; `null` = the entry goes (the defaults). */
export type OverridePatch = Readonly<Partial<Record<ActionId, readonly string[] | null>>>;

/** A tool or Start menu entry with a shortcut. */
export interface ExtraShortcut {
  readonly id: string;
  readonly label: string;
  readonly shortcut: string | null;
}

export interface EditState extends CheckContext {
  /** The shortcut file as it is. */
  readonly override: RawBindings;
  /** What each action has without the file. */
  readonly defaults: Bindings;
}

export function editState(
  platform: Platform,
  host: Host,
  override: RawBindings,
  extras: readonly ExtraShortcut[],
): EditState {
  const keymap = hostKeymap(platform, host, override);
  return {
    platform,
    keymap,
    extras: indexExtras(platform, keymap, extras).lookup,
    reserved: reservedKeys(platform, host),
    override,
    defaults: hostKeymap(platform, host, {}).bindings,
  };
}

/**
 * Canonical shortcut → tool or Start menu entry. An action always wins; what is invalid or taken
 * is in `lost`, `owner` = the entry before it or the action. Chords are for actions only.
 */
export function indexExtras<T extends ExtraShortcut>(
  platform: Platform,
  keymap: ResolvedKeymap,
  extras: readonly T[],
): {
  readonly lookup: ReadonlyMap<string, T>;
  readonly lost: readonly { readonly extra: T; readonly owner: ActionId | T | null }[];
} {
  const lookup = new Map<string, T>();
  const lost: { extra: T; owner: ActionId | T | null }[] = [];
  for (const extra of extras) {
    if (!extra.shortcut) {
      continue;
    }
    const canonical = canonicalShortcut(extra.shortcut, platform);
    const s = canonical && isChord(canonical) ? null : canonical;
    const owner =
      s === null ? null : (keymap.lookup.get(s) ?? keymap.chords.get(s)?.[0].id ?? lookup.get(s));
    if (s !== null && owner === undefined) {
      lookup.set(s, extra);
    } else {
      lost.push({ extra, owner: owner ?? null });
    }
  }
  return { lookup, lost };
}

/** Adds `shortcut` to the action and takes it from whoever has it. */
export function addShortcut(state: EditState, id: ActionId, shortcut: string): OverridePatch {
  const owner = ownerOf(state, shortcut);
  if (owner?.kind === 'action' && owner.id === id) {
    return {};
  }
  const changes = new Map([[id, [...listOf(state, id), shortcut]]]);
  if (owner?.kind === 'action') {
    changes.set(owner.id, [...owner.left]);
  }
  return patchFor(state, changes);
}

export function removeShortcut(state: EditState, id: ActionId, shortcut: string): OverridePatch {
  return patchFor(state, new Map([[id, listOf(state, id).filter((s) => s !== shortcut)]]));
}

/** Back to the defaults; `taken` = who has one of them now and would lose it. */
export function resetShortcuts(
  state: EditState,
  id: ActionId,
): {
  readonly patch: OverridePatch;
  readonly taken: readonly { readonly shortcut: string; readonly owner: Owner }[];
} {
  const defaults = state.defaults[id] ?? [];
  // a chord needs its first stroke for itself, and a key alone needs that no chord starts with it
  const needed = defaults.flatMap((s) => [
    s,
    ...(isChord(s) ? [firstStroke(s)] : []),
    ...(state.keymap.chords.get(s) ?? []).map((chord) => chord.shortcut),
  ]);
  const changes = new Map([[id, [...defaults]]]);
  const taken: { shortcut: string; owner: Owner }[] = [];
  for (const shortcut of new Set(needed)) {
    const owner = ownerOf(state, shortcut);
    if (!owner || (owner.kind === 'action' && owner.id === id)) {
      continue;
    }
    taken.push({ shortcut, owner });
    if (owner.kind === 'action') {
      const list = changes.get(owner.id) ?? listOf(state, owner.id);
      changes.set(
        owner.id,
        list.filter((s) => s !== shortcut),
      );
    }
  }
  return { patch: patchFor(state, changes), taken };
}

export function applyPatch(override: RawBindings, patch: OverridePatch): RawBindings {
  const next: Record<string, readonly string[]> = { ...override };
  for (const [id, list] of Object.entries(patch)) {
    if (list === null) {
      delete next[id];
    } else {
      next[id] = list;
    }
  }
  return next;
}

const listOf = (state: EditState, id: ActionId): readonly string[] =>
  state.keymap.bindings[id] ?? [];

/**
 * The entries that give the changed actions exactly these lists. Another action may claim one of
 * these shortcuts too, without effect until now: in the file (the first entry wins, so it could
 * take the shortcut back, L5) or by its defaults (a conflict at every start). It is written as
 * what it has.
 */
function patchFor(state: EditState, changes: ReadonlyMap<ActionId, readonly string[]>) {
  const lists = new Map(changes);
  // grows while it runs: an entry written again may equal its defaults and go, too
  for (const list of lists.values()) {
    for (const other of Object.keys(state.keymap.bindings)) {
      if (isActionId(other) && !lists.has(other) && claims(state, other, list)) {
        lists.set(other, listOf(state, other));
      }
    }
  }
  const patch: Partial<Record<ActionId, readonly string[] | null>> = {};
  for (const [id, list] of lists) {
    patch[id] = sameKeys(list, state.defaults[id] ?? []) ? null : list;
  }
  return patch;
}

/** Does the action ask for one of these shortcuts, or for the first key of a chord among them? */
function claims(state: EditState, id: ActionId, list: readonly string[]): boolean {
  const raw = state.override[id] ?? state.defaults[id];
  return (Array.isArray(raw) ? (raw as readonly string[]) : []).some((text) => {
    const s = canonicalShortcut(text, state.platform);
    return list.some((l) => l === s || (isChord(l) && firstStroke(l) === s));
  });
}

/** The same shortcuts, in any order. */
export const sameKeys = (a: readonly string[], b: readonly string[]): boolean =>
  a.length === b.length && a.every((s) => b.includes(s));
