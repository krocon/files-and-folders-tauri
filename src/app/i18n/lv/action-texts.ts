import type { ACTION_EN } from '../../core/actions/action-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const actionMessages: PartialTranslation<typeof ACTION_EN> = {
  defaultKeymap: 'Noklusējuma taustiņu karte',
  shortcutFile: 'Īsinājumtaustiņu fails',
  invalidShortcut: (source: string, raw: string, id: string) =>
    `${source}: „${raw}” darbībai ${id} nav derīgs īsinājumtaustiņš.`,
  reservedShortcut: (source: string, raw: string, id: string) =>
    `${source}: „${raw}” darbībai ${id} ir rezervēts un tika ignorēts.`,
  unknownDefault: (id: string) => `Noklusējuma taustiņu karte: nezināma darbība ${id}.`,
  unknownOverride: (id: string) => `Īsinājumtaustiņu fails: nezināmā darbība ${id} tika ignorēta.`,
  conflict: (s: string, owner: string, id: string) =>
    `Īsinājumtaustiņu ${s} izmanto gan ${owner}, gan ${id}; tas paliek darbībai ${owner}.`,
  chordBlocked: (first: string, s: string) =>
    `Īsinājumtaustiņš ${first} bloķē taustiņu secību ${s}.`,
  extraInvalid: (label: string, shortcut: string) =>
    `${label}: īsinājumtaustiņš „${shortcut}” nav derīgs.`,
  extraTaken: (label: string, shortcut: string, owner: string) =>
    `${label}: īsinājumtaustiņu ${shortcut} jau izmanto „${owner}”.`,
  comingIn: (label: string, prompt: string) => `${label} – būs pieejams ar uzvedni ${prompt}.`,
  failed: (label: string, message: string) => `${label}: ${message}`,
  loadFailed: (message: string) => `Īsinājumtaustiņus nevarēja ielādēt: ${message}`,
  saveFailed: (message: string) => `Īsinājumtaustiņus nevarēja saglabāt: ${message}`,
  menuFailed: (message: string) => `Izvēlne: ${message}`,
  jobsUnavailable: (message: string) => `Uzdevumi nav pieejami: ${message}`,
  themesLoadFailed: (message: string) => `Krāsu shēmas nevarēja ielādēt: ${message}`,
  themesSaveFailed: (message: string) => `Krāsu shēmas nevarēja saglabāt: ${message}`,
  cancel: 'Atcelt',
};
