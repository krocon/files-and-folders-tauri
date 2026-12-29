import type { ACTION_EN } from '../../core/actions/action-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Hlášení systému akcí a klávesových zkratek. */
export const actionMessages: PartialTranslation<typeof ACTION_EN> = {
  defaultKeymap: 'Výchozí zkratky',
  shortcutFile: 'Soubor zkratek',
  invalidShortcut: (source: string, raw: string, id: string) =>
    `${source}: „${raw}“ pro ${id} není platná zkratka.`,
  reservedShortcut: (source: string, raw: string, id: string) =>
    `${source}: „${raw}“ pro ${id} je vyhrazená zkratka a byla vynechána.`,
  unknownDefault: (id: string) => `Výchozí zkratky: neznámá akce ${id}.`,
  unknownOverride: (id: string) => `Soubor zkratek: neznámá akce ${id} byla vynechána.`,
  conflict: (s: string, owner: string, id: string) =>
    `Zkratku ${s} používají ${owner} a ${id}; zůstává u ${owner}.`,
  chordBlocked: (first: string, s: string) => `Zkratka ${first} blokuje kombinaci ${s}.`,
  extraInvalid: (label: string, shortcut: string) => `${label}: zkratka „${shortcut}“ není platná.`,
  extraTaken: (label: string, shortcut: string, owner: string) =>
    `${label}: zkratku ${shortcut} už používá „${owner}“.`,
  comingIn: (label: string, prompt: string) => `${label} – přibude v promptu ${prompt}.`,
  failed: (label: string, message: string) => `${label}: ${message}`,
  loadFailed: (message: string) => `Klávesové zkratky se nepodařilo načíst: ${message}`,
  saveFailed: (message: string) => `Klávesové zkratky se nepodařilo uložit: ${message}`,
  menuFailed: (message: string) => `Nabídka: ${message}`,
  jobsUnavailable: (message: string) => `Úlohy nejsou dostupné: ${message}`,
  themesLoadFailed: (message: string) => `Barevná schémata se nepodařilo načíst: ${message}`,
  themesSaveFailed: (message: string) => `Barevná schémata se nepodařilo uložit: ${message}`,
  cancel: 'Zrušit',
};
