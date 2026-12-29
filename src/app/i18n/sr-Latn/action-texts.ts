// Made from ../sr/action-texts.ts by `pnpm i18n:sr-latn` – change the Cyrillic text instead.
import type { ACTION_EN } from '../../core/actions/action-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const actionMessages: PartialTranslation<typeof ACTION_EN> = {
  defaultKeymap: 'Podrazumevane prečice',
  shortcutFile: 'Datoteka sa prečicama',
  invalidShortcut: (source: string, raw: string, id: string) =>
    `${source}: „${raw}“ za ${id} nije ispravna prečica.`,
  reservedShortcut: (source: string, raw: string, id: string) =>
    `${source}: „${raw}“ za ${id} je rezervisano i zanemareno je.`,
  unknownDefault: (id: string) => `Podrazumevane prečice: nepoznata radnja ${id}.`,
  unknownOverride: (id: string) => `Datoteka sa prečicama: nepoznata radnja ${id} je zanemarena.`,
  conflict: (s: string, owner: string, id: string) =>
    `Prečicu ${s} koriste ${owner} i ${id}; zadržava je ${owner}.`,
  chordBlocked: (first: string, s: string) => `Prečica ${first} blokira kombinaciju ${s}.`,
  extraInvalid: (label: string, shortcut: string) =>
    `${label}: prečica „${shortcut}“ nije ispravna.`,
  extraTaken: (label: string, shortcut: string, owner: string) =>
    `${label}: prečicu ${shortcut} već koristi „${owner}“.`,
  comingIn: (label: string, prompt: string) => `${label} – stiže u promptu ${prompt}.`,
  failed: (label: string, message: string) => `${label}: ${message}`,
  loadFailed: (message: string) => `Učitavanje tasterskih prečica nije uspelo: ${message}`,
  saveFailed: (message: string) => `Čuvanje tasterskih prečica nije uspelo: ${message}`,
  menuFailed: (message: string) => `Meni: ${message}`,
  jobsUnavailable: (message: string) => `Zadaci nisu dostupni: ${message}`,
  themesLoadFailed: (message: string) => `Učitavanje šema boja nije uspelo: ${message}`,
  themesSaveFailed: (message: string) => `Čuvanje šema boja nije uspelo: ${message}`,
  cancel: 'Otkaži',
};
