import type { ACTION_EN } from '../../core/actions/action-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const actionMessages: PartialTranslation<typeof ACTION_EN> = {
  defaultKeymap: 'Alapértelmezett billentyűkiosztás',
  shortcutFile: 'Gyorsbillentyűk fájlja',
  invalidShortcut: (source: string, raw: string, id: string) =>
    `${source}: „${raw}” nem érvényes gyorsbillentyű (művelet: ${id}).`,
  reservedShortcut: (source: string, raw: string, id: string) =>
    `${source}: „${raw}” foglalt gyorsbillentyű, ezért figyelmen kívül maradt (művelet: ${id}).`,
  unknownDefault: (id: string) => `Alapértelmezett billentyűkiosztás: ismeretlen művelet: ${id}.`,
  unknownOverride: (id: string) =>
    `Gyorsbillentyűk fájlja: egy ismeretlen művelet figyelmen kívül maradt: ${id}.`,
  conflict: (s: string, owner: string, id: string) =>
    `Ugyanaz a gyorsbillentyű (${s}) két művelethez tartozik: ${owner} és ${id}. Ez tartja meg: ${owner}.`,
  chordBlocked: (first: string, s: string) =>
    `${first}: ez a gyorsbillentyű akadályozza a következő billentyűsorozatot: ${s}.`,
  extraInvalid: (label: string, shortcut: string) =>
    `${label}: „${shortcut}” nem érvényes gyorsbillentyű.`,
  extraTaken: (label: string, shortcut: string, owner: string) =>
    `${label}: ${shortcut} már foglalt gyorsbillentyű („${owner}”).`,
  comingIn: (label: string, prompt: string) => `${label} – később érkezik (${prompt}. prompt).`,
  failed: (label: string, message: string) => `${label}: ${message}`,
  loadFailed: (message: string) => `A gyorsbillentyűket nem sikerült betölteni: ${message}`,
  saveFailed: (message: string) => `A gyorsbillentyűket nem sikerült menteni: ${message}`,
  menuFailed: (message: string) => `Menü: ${message}`,
  jobsUnavailable: (message: string) => `A feladatok nem érhetők el: ${message}`,
  themesLoadFailed: (message: string) => `A színsémákat nem sikerült betölteni: ${message}`,
  themesSaveFailed: (message: string) => `A színsémákat nem sikerült menteni: ${message}`,
  cancel: 'Mégse',
};
