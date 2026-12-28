import type { Translation } from '../i18n/i18n';
import type { ACTION_EN } from './action-texts';

export const ACTION_DE: Translation<typeof ACTION_EN> = {
  defaultKeymap: 'Standard-Kürzel',
  shortcutFile: 'Kürzel-Datei',
  invalidShortcut: (source, raw, id) => `${source}: „${raw}“ für ${id} ist kein gültiges Kürzel.`,
  reservedShortcut: (source, raw, id) =>
    `${source}: „${raw}“ für ${id} ist reserviert und wurde ignoriert.`,
  unknownDefault: (id) => `Standard-Kürzel: unbekannte Aktion ${id}.`,
  unknownOverride: (id) => `Kürzel-Datei: unbekannte Aktion ${id} wurde ignoriert.`,
  conflict: (s, owner, id) =>
    `Kürzel ${s} ist für ${owner} und ${id} vergeben; ${owner} behält es.`,
  chordBlocked: (first, s) => `Kürzel ${first} blockiert die Tastenfolge ${s}.`,
  extraInvalid: (label, shortcut) => `${label}: das Kürzel „${shortcut}“ ist ungültig.`,
  extraTaken: (label, shortcut, owner) => `${label}: das Kürzel ${shortcut} hat schon „${owner}“.`,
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
