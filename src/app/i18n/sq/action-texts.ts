import type { ACTION_EN } from '../../core/actions/action-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const actionMessages: PartialTranslation<typeof ACTION_EN> = {
  defaultKeymap: 'Shkurtoret e parazgjedhura',
  shortcutFile: 'Skedari i shkurtoreve',
  invalidShortcut: (source: string, raw: string, action: string) =>
    `${source}: „${raw}“ për „${action}“ nuk është shkurtore e vlefshme.`,
  reservedShortcut: (source: string, shortcut: string, action: string) =>
    `${source}: shkurtorja ${shortcut} për „${action}“ është e rezervuar dhe u shpërfill.`,
  unknownDefault: (id: string) => `Shkurtoret e parazgjedhura: veprim i panjohur „${id}“.`,
  unknownOverride: (id: string) => `Skedari i shkurtoreve: veprimi i panjohur „${id}“ u shpërfill.`,
  conflict: (s: string, owner: string, action: string) =>
    `Shkurtorja ${s} përdoret nga „${owner}“ dhe „${action}“; e mban „${owner}“.`,
  chordWins: (s: string, action: string, chord: string, owner: string) =>
    `Shkurtorja ${s} për „${action}“ nuk ka efekt: me të fillon ${chord} („${owner}“).`,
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
