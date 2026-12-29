import type { ACTION_EN } from '../../core/actions/action-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Messages of the action system and the keymap (design 015). */
export const actionMessages: PartialTranslation<typeof ACTION_EN> = {
  defaultKeymap: 'Standardbeleeung vun den Tasten',
  shortcutFile: 'Fichier mat de Raccourcien',
  invalidShortcut: (source: string, raw: string, action: string) =>
    `${source}: „${raw}“ fir „${action}“ ass kee valabele Raccourci.`,
  reservedShortcut: (source: string, shortcut: string, action: string) =>
    `${source}: ${shortcut} fir „${action}“ ass reservéiert a gouf ignoréiert.`,
  unknownDefault: (id: string) => `Standardbeleeung vun den Tasten: onbekannt Aktioun „${id}“.`,
  unknownOverride: (id: string) =>
    `Fichier mat de Raccourcien: déi onbekannt Aktioun „${id}“ gouf ignoréiert.`,
  conflict: (s: string, owner: string, action: string) =>
    `De Raccourci ${s} gëtt vun „${owner}“ a vun „${action}“ benotzt; „${owner}“ behält en.`,
  chordWins: (s: string, action: string, chord: string, owner: string) =>
    `De Raccourci ${s} fir „${action}“ huet keng Wierkung: domat fänkt ${chord} („${owner}“) un.`,
  extraInvalid: (label: string, shortcut: string) =>
    `${label}: de Raccourci „${shortcut}“ ass net valabel.`,
  extraTaken: (label: string, shortcut: string, owner: string) =>
    `${label}: de Raccourci ${shortcut} gëtt scho vun „${owner}“ benotzt.`,
  comingIn: (label: string, prompt: string) => `${label} – kënnt mam Prompt ${prompt}.`,
  failed: (label: string, message: string) => `${label}: ${message}`,
  loadFailed: (message: string) => `D’Raccourcië konnten net geluede ginn: ${message}`,
  saveFailed: (message: string) => `D’Raccourcië konnten net gespäichert ginn: ${message}`,
  menuFailed: (message: string) => `Menü: ${message}`,
  jobsUnavailable: (message: string) => `D’Aufgabe sinn net disponibel: ${message}`,
  themesLoadFailed: (message: string) => `D’Faarfschemae konnten net geluede ginn: ${message}`,
  themesSaveFailed: (message: string) => `D’Faarfschemae konnten net gespäichert ginn: ${message}`,
  cancel: 'Ofbriechen',
};
