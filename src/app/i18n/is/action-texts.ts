import type { ACTION_EN } from '../../core/actions/action-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Messages of the action system and the keymap (design 015). */
export const actionMessages: PartialTranslation<typeof ACTION_EN> = {
  defaultKeymap: 'Sjálfgefnir flýtilyklar',
  shortcutFile: 'Flýtilyklaskrá',
  invalidShortcut: (source: string, raw: string, id: string) =>
    `${source}: „${raw}“ fyrir ${id} er ekki gildur flýtilykill.`,
  reservedShortcut: (source: string, raw: string, id: string) =>
    `${source}: „${raw}“ fyrir ${id} er frátekinn flýtilykill og var hunsaður.`,
  unknownDefault: (id: string) => `Sjálfgefnir flýtilyklar: óþekkt aðgerð ${id}.`,
  unknownOverride: (id: string) => `Flýtilyklaskrá: óþekkt aðgerð ${id} var hunsuð.`,
  conflict: (s: string, owner: string, id: string) =>
    `Flýtilykillinn ${s} er notaður af ${owner} og ${id}; ${owner} heldur honum.`,
  chordBlocked: (first: string, s: string) =>
    `Flýtilykillinn ${first} kemur í veg fyrir lyklarununa ${s}.`,
  extraInvalid: (label: string, shortcut: string) =>
    `${label}: flýtilykillinn „${shortcut}“ er ekki gildur.`,
  extraTaken: (label: string, shortcut: string, owner: string) =>
    `${label}: flýtilykillinn ${shortcut} er þegar notaður af „${owner}“.`,
  comingIn: (label: string, prompt: string) => `${label} – væntanlegt í áfanga ${prompt}.`,
  failed: (label: string, message: string) => `${label}: ${message}`,
  loadFailed: (message: string) => `Ekki tókst að hlaða inn flýtilyklunum: ${message}`,
  saveFailed: (message: string) => `Ekki tókst að vista flýtilyklana: ${message}`,
  menuFailed: (message: string) => `Valmynd: ${message}`,
  jobsUnavailable: (message: string) => `Verk eru ekki tiltæk: ${message}`,
  themesLoadFailed: (message: string) => `Ekki tókst að hlaða inn litastefjunum: ${message}`,
  themesSaveFailed: (message: string) => `Ekki tókst að vista litastefin: ${message}`,
  cancel: 'Hætta við',
};
