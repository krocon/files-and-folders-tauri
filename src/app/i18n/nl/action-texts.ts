import type { ACTION_EN } from '../../core/actions/action-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const actionMessages: PartialTranslation<typeof ACTION_EN> = {
  defaultKeymap: 'Standaardsneltoetsen',
  shortcutFile: 'Sneltoetsenbestand',
  invalidShortcut: (source: string, raw: string, action: string) =>
    `${source}: “${raw}” voor “${action}” is geen geldige sneltoets.`,
  reservedShortcut: (source: string, shortcut: string, action: string) =>
    `${source}: ${shortcut} voor “${action}” is gereserveerd en is genegeerd.`,
  unknownDefault: (id: string) => `Standaardsneltoetsen: onbekende actie “${id}”.`,
  unknownOverride: (id: string) => `Sneltoetsenbestand: onbekende actie “${id}” is genegeerd.`,
  conflict: (s: string, owner: string, action: string) =>
    `Sneltoets ${s} wordt gebruikt door “${owner}” en “${action}”; “${owner}” behoudt hem.`,
  chordWins: (s: string, action: string, chord: string, owner: string) =>
    `Sneltoets ${s} voor “${action}” heeft geen effect: ${chord} (“${owner}”) begint ermee.`,
  extraInvalid: (label: string, shortcut: string) =>
    `${label}: de sneltoets “${shortcut}” is niet geldig.`,
  extraTaken: (label: string, shortcut: string, owner: string) =>
    `${label}: de sneltoets ${shortcut} is al in gebruik door “${owner}”.`,
  comingIn: (label: string, prompt: string) => `${label} – komt met prompt ${prompt}.`,
  failed: (label: string, message: string) => `${label}: ${message}`,
  loadFailed: (message: string) => `De sneltoetsen kunnen niet worden geladen: ${message}`,
  saveFailed: (message: string) => `De sneltoetsen kunnen niet worden opgeslagen: ${message}`,
  menuFailed: (message: string) => `Menu: ${message}`,
  jobsUnavailable: (message: string) => `Taken zijn niet beschikbaar: ${message}`,
  themesLoadFailed: (message: string) =>
    `De kleurenschema’s kunnen niet worden geladen: ${message}`,
  themesSaveFailed: (message: string) =>
    `De kleurenschema’s kunnen niet worden opgeslagen: ${message}`,
  cancel: 'Annuleren',
};
