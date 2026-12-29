import { translatable } from '../i18n/i18n';

/** Messages of the action system and the keymap (design 015). */
export const ACTION_EN = {
  defaultKeymap: 'Default keymap',
  shortcutFile: 'Shortcut file',
  invalidShortcut: (source: string, raw: string, action: string) =>
    `${source}: “${raw}” for “${action}” is not a valid shortcut.`,
  reservedShortcut: (source: string, shortcut: string, action: string) =>
    `${source}: ${shortcut} for “${action}” is reserved and was ignored.`,
  unknownDefault: (id: string) => `Default keymap: unknown action “${id}”.`,
  unknownOverride: (id: string) => `Shortcut file: unknown action “${id}” was ignored.`,
  conflict: (s: string, owner: string, action: string) =>
    `Shortcut ${s} is used by “${owner}” and “${action}”; “${owner}” keeps it.`,
  chordWins: (s: string, action: string, chord: string, owner: string) =>
    `${s} for “${action}” has no effect: it starts ${chord} (“${owner}”).`,
  extraInvalid: (label: string, shortcut: string) =>
    `${label}: the shortcut “${shortcut}” is not valid.`,
  extraTaken: (label: string, shortcut: string, owner: string) =>
    `${label}: the shortcut ${shortcut} is taken by “${owner}”.`,
  comingIn: (label: string, prompt: string) => `${label} – coming in prompt ${prompt}.`,
  failed: (label: string, message: string) => `${label}: ${message}`,
  loadFailed: (message: string) => `The keyboard shortcuts could not be loaded: ${message}`,
  saveFailed: (message: string) => `The keyboard shortcuts could not be saved: ${message}`,
  menuFailed: (message: string) => `Menu: ${message}`,
  jobsUnavailable: (message: string) => `Jobs are not available: ${message}`,
  themesLoadFailed: (message: string) => `The colour schemes could not be loaded: ${message}`,
  themesSaveFailed: (message: string) => `The colour schemes could not be saved: ${message}`,
  cancel: 'Cancel',
};

export const ACTION_TEXTS = translatable('actionMessages', ACTION_EN);
