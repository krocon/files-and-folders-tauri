import type { ACTION_EN } from '../../core/actions/action-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const actionMessages: PartialTranslation<typeof ACTION_EN> = {
  defaultKeymap: 'Vaikimisi klahvistik',
  shortcutFile: 'Kiirklahvide fail',
  invalidShortcut: (source: string, raw: string, action: string) =>
    `${source}: toimingu „${action}” kiirklahv „${raw}” ei ole kehtiv.`,
  reservedShortcut: (source: string, shortcut: string, action: string) =>
    `${source}: toimingu „${action}” kiirklahv ${shortcut} on reserveeritud ja seda eirati.`,
  unknownDefault: (id: string) => `Vaikimisi klahvistik: tundmatu toiming „${id}”.`,
  unknownOverride: (id: string) => `Kiirklahvide fail: tundmatut toimingut „${id}” eirati.`,
  conflict: (s: string, owner: string, action: string) =>
    `Kiirklahvi ${s} kasutavad „${owner}” ja „${action}”; see jääb toimingule „${owner}”.`,
  chordWins: (s: string, action: string, chord: string, owner: string) =>
    `Toimingu „${action}” kiirklahv ${s} ei toimi: sellega algab ${chord} („${owner}”).`,
  extraInvalid: (label: string, shortcut: string) =>
    `${label}: kiirklahv „${shortcut}” ei ole kehtiv.`,
  extraTaken: (label: string, shortcut: string, owner: string) =>
    `${label}: kiirklahv ${shortcut} on juba kasutusel: „${owner}”.`,
  comingIn: (label: string, prompt: string) => `${label} – tulekul (viip ${prompt}).`,
  failed: (label: string, message: string) => `${label}: ${message}`,
  loadFailed: (message: string) => `Kiirklahve ei saanud laadida: ${message}`,
  saveFailed: (message: string) => `Kiirklahve ei saanud salvestada: ${message}`,
  menuFailed: (message: string) => `Menüü: ${message}`,
  jobsUnavailable: (message: string) => `Tegumid pole saadaval: ${message}`,
  themesLoadFailed: (message: string) => `Värviskeeme ei saanud laadida: ${message}`,
  themesSaveFailed: (message: string) => `Värviskeeme ei saanud salvestada: ${message}`,
  cancel: 'Loobu',
};
