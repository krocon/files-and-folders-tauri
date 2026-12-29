import type { ActionId } from './action-catalog';
import type { Chord, ReservedReason, ResolvedKeymap } from './keymap';
import type { Platform } from './platform';
import { hasCommandModifier, parseShortcut } from './shortcut';

/** Who has a shortcut now: an action of the catalog, or a tool or Start menu entry. */
export type Owner =
  | {
      readonly kind: 'action';
      readonly id: ActionId;
      /** What the action keeps when this one goes. */
      readonly left: readonly string[];
    }
  | { readonly kind: 'extra'; readonly id: string; readonly label: string };

export type ShortcutCheck =
  | { readonly kind: 'free' }
  /** The action has it already. */
  | { readonly kind: 'same' }
  | { readonly kind: 'taken'; readonly owner: Owner }
  | { readonly kind: 'reserved'; readonly reason: ReservedReason }
  /** The first stroke of these chords: the dispatcher waits for the second one. */
  | { readonly kind: 'chordPrefix'; readonly chords: readonly Chord[] }
  /** A character alone starts the quick search of the list. */
  | { readonly kind: 'quickSearch' }
  /** Esc alone ends the recording and whatever else is open. */
  | { readonly kind: 'escape' };

export interface CheckContext {
  readonly platform: Platform;
  readonly keymap: ResolvedKeymap;
  /** Shortcuts of tools and Start menu entries that work: one an action has is not here. */
  readonly extras: ReadonlyMap<string, { readonly id: string; readonly label: string }>;
  readonly reserved: ReadonlyMap<string, ReservedReason>;
}

/**
 * What happens if `id` gets the canonical `shortcut` – the one place that decides (design 092
 * §3.1). Without an action (`null`): what the key is now.
 */
export function checkShortcut(
  ctx: CheckContext,
  id: ActionId | null,
  shortcut: string,
): ShortcutCheck {
  const { keymap } = ctx;
  const action = keymap.lookup.get(shortcut);
  if (action && action === id) {
    return { kind: 'same' };
  }
  const reason = ctx.reserved.get(shortcut);
  if (reason) {
    return { kind: 'reserved', reason };
  }
  const chords = keymap.chords.get(shortcut);
  if (chords) {
    return { kind: 'chordPrefix', chords };
  }
  const owner = ownerOf(ctx, shortcut);
  // a file may give an action a letter (E1): then the key is that action, but nobody gets a new one
  if (id !== null || !owner) {
    if (shortcut === 'Escape') {
      return { kind: 'escape' };
    }
    if (isPlainCharacter(shortcut, ctx.platform)) {
      return { kind: 'quickSearch' };
    }
  }
  return owner ? { kind: 'taken', owner } : { kind: 'free' };
}

export function ownerOf(ctx: CheckContext, shortcut: string): Owner | null {
  const id = ctx.keymap.lookup.get(shortcut);
  if (id) {
    const left = (ctx.keymap.bindings[id] ?? []).filter((s) => s !== shortcut);
    return { kind: 'action', id, left };
  }
  const extra = ctx.extras.get(shortcut);
  return extra ? { kind: 'extra', id: extra.id, label: extra.label } : null;
}

/** A key that types a character, alone or with Shift; the space bar and the number pad have names. */
function isPlainCharacter(shortcut: string, platform: Platform): boolean {
  const strokes = parseShortcut(shortcut, platform);
  return strokes?.length === 1 && !hasCommandModifier(strokes[0]) && strokes[0].key.length === 1;
}
