import type { ACTION_EN } from '../../core/actions/action-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Messages of the action system and the keymap (design 015). */
export const actionMessages: PartialTranslation<typeof ACTION_EN> = {
  defaultKeymap: 'Predvolené klávesové skratky',
  shortcutFile: 'Súbor skratiek',
  invalidShortcut: (source: string, raw: string, id: string) =>
    `${source}: „${raw}“ pre ${id} nie je platná skratka.`,
  reservedShortcut: (source: string, raw: string, id: string) =>
    `${source}: „${raw}“ pre ${id} je vyhradená skratka a bola ignorovaná.`,
  unknownDefault: (id: string) => `Predvolené klávesové skratky: neznáma akcia ${id}.`,
  unknownOverride: (id: string) => `Súbor skratiek: neznáma akcia ${id} bola ignorovaná.`,
  conflict: (s: string, owner: string, id: string) =>
    `Skratku ${s} používa ${owner} aj ${id}; ponechá si ju ${owner}.`,
  chordBlocked: (first: string, s: string) => `Skratka ${first} blokuje postupnosť klávesov ${s}.`,
  extraInvalid: (label: string, shortcut: string) =>
    `${label}: skratka „${shortcut}“ nie je platná.`,
  extraTaken: (label: string, shortcut: string, owner: string) =>
    `${label}: skratku ${shortcut} už používa „${owner}“.`,
  comingIn: (label: string, prompt: string) => `${label} – pribudne v kroku ${prompt}.`,
  failed: (label: string, message: string) => `${label}: ${message}`,
  loadFailed: (message: string) => `Klávesové skratky sa nepodarilo načítať: ${message}`,
  saveFailed: (message: string) => `Klávesové skratky sa nepodarilo uložiť: ${message}`,
  menuFailed: (message: string) => `Ponuka: ${message}`,
  jobsUnavailable: (message: string) => `Úlohy nie sú dostupné: ${message}`,
  themesLoadFailed: (message: string) => `Farebné schémy sa nepodarilo načítať: ${message}`,
  themesSaveFailed: (message: string) => `Farebné schémy sa nepodarilo uložiť: ${message}`,
  cancel: 'Zrušiť',
};
