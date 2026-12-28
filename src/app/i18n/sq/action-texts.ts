import type { ACTION_EN } from '../../core/actions/action-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const actionMessages: PartialTranslation<typeof ACTION_EN> = {
  defaultKeymap: 'Shkurtoret e parazgjedhura',
  shortcutFile: 'Skedari i shkurtoreve',
  invalidShortcut: (source: string, raw: string, id: string) =>
    `${source}: „${raw}“ për ${id} nuk është shkurtore e vlefshme.`,
  reservedShortcut: (source: string, raw: string, id: string) =>
    `${source}: „${raw}“ për ${id} është e rezervuar dhe u shpërfill.`,
  unknownDefault: (id: string) => `Shkurtoret e parazgjedhura: veprim i panjohur ${id}.`,
  unknownOverride: (id: string) => `Skedari i shkurtoreve: veprimi i panjohur ${id} u shpërfill.`,
  conflict: (s: string, owner: string, id: string) =>
    `Shkurtorja ${s} përdoret nga ${owner} dhe ${id}; e mban ${owner}.`,
  chordBlocked: (first: string, s: string) =>
    `Shkurtorja ${first} bllokon kombinimin me radhë ${s}.`,
  extraInvalid: (label: string, shortcut: string) =>
    `${label}: shkurtorja „${shortcut}“ nuk është e vlefshme.`,
  extraTaken: (label: string, shortcut: string, owner: string) =>
    `${label}: shkurtorja ${shortcut} është e zënë nga „${owner}“.`,
  comingIn: (label: string, prompt: string) => `${label} – vjen me prompt-in ${prompt}.`,
  failed: (label: string, message: string) => `${label}: ${message}`,
  loadFailed: (message: string) => `Shkurtoret e tastierës nuk u ngarkuan dot: ${message}`,
  saveFailed: (message: string) => `Shkurtoret e tastierës nuk u ruajtën dot: ${message}`,
  menuFailed: (message: string) => `Menyja: ${message}`,
  jobsUnavailable: (message: string) => `Detyrat nuk janë të disponueshme: ${message}`,
  themesLoadFailed: (message: string) => `Skemat e ngjyrave nuk u ngarkuan dot: ${message}`,
  themesSaveFailed: (message: string) => `Skemat e ngjyrave nuk u ruajtën dot: ${message}`,
  cancel: 'Anulo',
};
