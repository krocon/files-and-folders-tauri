import { ActionId, isActionId } from '../../../core/actions/action-catalog';
import { HeldModifiers, NO_MODIFIERS } from '../../../core/actions/shortcut';
import { Platform } from '../../../core/actions/platform';
import buttonSets from './buttons.json';

/**
 * Function buttons of the button bar (row 6 of `docs/ui-layout.md`): one set per
 * held modifier (`buttons.json`, format of files-and-folders-mr plus `ctrl`: Ctrl on
 * Windows/Linux, ⌃ on macOS). Labels and shortcuts come from the action catalog/keymap.
 * Every built-in set has View first and the editor second, so no button moves while a key is held.
 */
export type ModifierSet = 'default' | 'shift' | 'cmd' | 'ctrl' | 'alt';

export const MODIFIER_SETS: readonly ModifierSet[] = ['default', 'shift', 'ctrl', 'alt', 'cmd'];

/** The sets this platform shows (⌘ and ⌃ on macOS, Ctrl elsewhere; design 022 E3). */
export function setsForPlatform(platform: Platform): readonly ModifierSet[] {
  return platform === 'macos'
    ? ['default', 'shift', 'cmd', 'ctrl', 'alt']
    : ['default', 'shift', 'ctrl', 'alt'];
}

/** The modifiers that show a set: the other way round of {@link modifierSet}. */
export function heldFor(set: ModifierSet, platform: Platform): HeldModifiers {
  switch (set) {
    case 'default':
      return NO_MODIFIERS;
    case 'cmd':
      return { ...NO_MODIFIERS, mod: true };
    case 'ctrl':
      return { ...NO_MODIFIERS, [platform === 'macos' ? 'ctrl' : 'mod']: true };
    case 'alt':
      return { ...NO_MODIFIERS, alt: true };
    case 'shift':
      return { ...NO_MODIFIERS, shift: true };
  }
}

/** The built-in sets (the user's `buttons.json` overrides them per set, design 022 E1). */
export const BUTTON_SETS: Readonly<Record<ModifierSet, readonly ActionId[]>> = Object.fromEntries(
  Object.entries(buttonSets).map(([set, ids]) => [set, (ids as string[]).filter(isActionId)]),
) as Record<ModifierSet, ActionId[]>;

/** Which set is shown while modifiers are held (⌘ before ⌃ before Alt before Shift; Ctrl on Windows/Linux). */
export function modifierSet(held: HeldModifiers, platform: Platform): ModifierSet {
  if (held.mod) {
    return platform === 'macos' ? 'cmd' : 'ctrl';
  }
  // only macOS tells ⌃ apart
  if (held.ctrl) {
    return 'ctrl';
  }
  if (held.alt) {
    return 'alt';
  }
  if (held.shift) {
    return 'shift';
  }
  return 'default';
}
