import type { ACTION_EN } from '../../core/actions/action-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const actionMessages: PartialTranslation<typeof ACTION_EN> = {
  defaultKeymap: 'Zadane prečice',
  shortcutFile: 'Datoteka s prečicama',
  invalidShortcut: (source: string, raw: string, action: string) =>
    `${source}: „${raw}” za akciju „${action}” nije ispravna prečica.`,
  reservedShortcut: (source: string, shortcut: string, action: string) =>
    `${source}: prečica ${shortcut} za akciju „${action}” je rezervirana i zanemarena je.`,
  unknownDefault: (id: string) => `Zadane prečice: nepoznata akcija „${id}”.`,
  unknownOverride: (id: string) => `Datoteka s prečicama: nepoznata akcija „${id}” je zanemarena.`,
  conflict: (s: string, owner: string, action: string) =>
    `Prečicu ${s} koriste „${owner}” i „${action}”; zadržava je „${owner}”.`,
  chordWins: (s: string, action: string, chord: string, owner: string) =>
    `Prečica ${s} za akciju „${action}” nema učinka: njome počinje ${chord} („${owner}”).`,
  extraInvalid: (label: string, shortcut: string) =>
    `${label}: prečica „${shortcut}” nije ispravna.`,
  extraTaken: (label: string, shortcut: string, owner: string) =>
    `${label}: prečicu ${shortcut} već koristi „${owner}”.`,
  comingIn: (label: string, prompt: string) => `${label} – dolazi u promptu ${prompt}.`,
  failed: (label: string, message: string) => `${label}: ${message}`,
  loadFailed: (message: string) => `Prečice na tastaturi nije moguće učitati: ${message}`,
  saveFailed: (message: string) => `Prečice na tastaturi nije moguće sačuvati: ${message}`,
  menuFailed: (message: string) => `Meni: ${message}`,
  jobsUnavailable: (message: string) => `Zadaci nisu dostupni: ${message}`,
  themesLoadFailed: (message: string) => `Šeme boja nije moguće učitati: ${message}`,
  themesSaveFailed: (message: string) => `Šeme boja nije moguće sačuvati: ${message}`,
  cancel: 'Otkaži',
};
