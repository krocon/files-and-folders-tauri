import type { ACTION_EN } from '../../core/actions/action-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Hlášení systému akcí a klávesových zkratek. */
export const actionMessages: PartialTranslation<typeof ACTION_EN> = {
  defaultKeymap: 'Výchozí zkratky',
  shortcutFile: 'Soubor zkratek',
  invalidShortcut: (source: string, raw: string, action: string) =>
    `${source}: „${raw}“ pro akci „${action}“ není platná zkratka.`,
  reservedShortcut: (source: string, shortcut: string, action: string) =>
    `${source}: zkratka ${shortcut} pro akci „${action}“ je vyhrazená a byla vynechána.`,
  unknownDefault: (id: string) => `Výchozí zkratky: neznámá akce „${id}“.`,
  unknownOverride: (id: string) => `Soubor zkratek: neznámá akce „${id}“ byla vynechána.`,
  conflict: (s: string, owner: string, action: string) =>
    `Zkratku ${s} používají „${owner}“ a „${action}“; ponechá si ji „${owner}“.`,
  chordWins: (s: string, action: string, chord: string, owner: string) =>
    `Zkratka ${s} pro akci „${action}“ nefunguje: začíná jí ${chord} („${owner}“).`,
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
