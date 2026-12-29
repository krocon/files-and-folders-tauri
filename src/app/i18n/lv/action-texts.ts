import type { ACTION_EN } from '../../core/actions/action-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const actionMessages: PartialTranslation<typeof ACTION_EN> = {
  defaultKeymap: 'Noklusējuma taustiņu karte',
  shortcutFile: 'Īsinājumtaustiņu fails',
  invalidShortcut: (source: string, raw: string, action: string) =>
    `${source}: „${raw}” darbībai „${action}” nav derīgs īsinājumtaustiņš.`,
  reservedShortcut: (source: string, shortcut: string, action: string) =>
    `${source}: ${shortcut} darbībai „${action}” ir rezervēts un tika ignorēts.`,
  unknownDefault: (id: string) => `Noklusējuma taustiņu karte: nezināma darbība „${id}”.`,
  unknownOverride: (id: string) =>
    `Īsinājumtaustiņu fails: nezināmā darbība „${id}” tika ignorēta.`,
  conflict: (s: string, owner: string, action: string) =>
    `Īsinājumtaustiņu ${s} izmanto gan „${owner}”, gan „${action}”; tas paliek darbībai „${owner}”.`,
  chordWins: (s: string, action: string, chord: string, owner: string) =>
    `${s} darbībai „${action}” nedarbojas: ar to sākas ${chord} („${owner}”).`,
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
