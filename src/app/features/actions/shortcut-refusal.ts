import { ACTIONS } from '../../core/actions/action-catalog';
import type { Platform } from '../../core/actions/platform';
import type { ShortcutCheck } from '../../core/actions/shortcut-check';
import { ACT_TEXTS } from './actions-texts';

export type Refusal = Exclude<ShortcutCheck, { kind: 'free' | 'taken' }>;

/** Can an action get the key, possibly after a question? */
export const isRefusal = (check: ShortcutCheck): check is Refusal =>
  check.kind !== 'free' && check.kind !== 'taken';

/** Why nobody can have the shortcut, as a sentence; `show` = how shortcuts are written there. */
export function describeRefusal(
  check: Refusal,
  shortcut: string,
  platform: Platform,
  show: (shortcut: string) => string,
): string {
  const key = show(shortcut);
  switch (check.kind) {
    case 'same':
      return ACT_TEXTS.alreadyHere(key);
    case 'reserved':
      return {
        system: ACT_TEXTS.reservedSystem,
        list: ACT_TEXTS.reservedList,
        browser: ACT_TEXTS.reservedBrowser,
      }[check.reason](key);
    case 'chordPrefix': {
      const chords = check.chords.map((c) =>
        ACT_TEXTS.chordOf(show(c.shortcut), ACTIONS[c.id].label),
      );
      return ACT_TEXTS.startsChord(key, chords.join(', '));
    }
    case 'escape':
      return ACT_TEXTS.escapeCancels(key);
    case 'quickSearch': {
      const modifiers = platform === 'macos' ? ACT_TEXTS.modifiersMac : ACT_TEXTS.modifiersPc;
      return ACT_TEXTS.startsSearch(key, modifiers);
    }
  }
}
