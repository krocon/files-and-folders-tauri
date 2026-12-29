import type { Translation } from '../i18n/i18n';
import type { ACTION_EN } from './action-texts';

export const ACTION_DE: Translation<typeof ACTION_EN> = {
  defaultKeymap: 'Standard-Kürzel',
  shortcutFile: 'Kürzel-Datei',
  invalidShortcut: (source, raw, action) =>
    `${source}: „${raw}“ für „${action}“ ist kein gültiges Kürzel.`,
  reservedShortcut: (source, shortcut, action) =>
    `${source}: ${shortcut} für „${action}“ ist reserviert und wurde ignoriert.`,
  unknownDefault: (id) => `Standard-Kürzel: unbekannte Aktion „${id}“.`,
  unknownOverride: (id) => `Kürzel-Datei: unbekannte Aktion „${id}“ wurde ignoriert.`,
  conflict: (s, owner, action) =>
    `Kürzel ${s} ist für „${owner}“ und „${action}“ vergeben; „${owner}“ behält es.`,
  chordWins: (s, action, chord, owner) =>
    `${s} für „${action}“ wirkt nicht: Damit beginnt ${chord} („${owner}“).`,
  extraInvalid: (label, shortcut) => `${label}: Das Kürzel „${shortcut}“ ist ungültig.`,
  extraTaken: (label, shortcut, owner) => `${label}: Das Kürzel ${shortcut} hat schon „${owner}“.`,
  comingIn: (label, prompt) => `${label} – kommt mit Prompt ${prompt}.`,
  failed: (label, message) => `${label}: ${message}`,
  loadFailed: (message) => `Die Tastenkürzel konnten nicht geladen werden: ${message}`,
  saveFailed: (message) => `Die Tastenkürzel konnten nicht gespeichert werden: ${message}`,
  menuFailed: (message) => `Menü: ${message}`,
  jobsUnavailable: (message) => `Tasks sind nicht verfügbar: ${message}`,
  themesLoadFailed: (message) => `Die Farbschemata konnten nicht geladen werden: ${message}`,
  themesSaveFailed: (message) => `Die Farbschemata konnten nicht gespeichert werden: ${message}`,
  cancel: 'Abbrechen',
};
