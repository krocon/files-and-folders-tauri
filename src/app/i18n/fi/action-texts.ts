import type { ACTION_EN } from '../../core/actions/action-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const actionMessages: PartialTranslation<typeof ACTION_EN> = {
  defaultKeymap: 'Oletuspikanäppäimet',
  shortcutFile: 'Pikanäppäintiedosto',
  invalidShortcut: (source: string, raw: string, action: string) =>
    `${source}: ”${raw}” ei ole kelvollinen pikanäppäin toiminnolle ”${action}”.`,
  reservedShortcut: (source: string, shortcut: string, action: string) =>
    `${source}: toiminnolle ”${action}” annettu ${shortcut} on varattu, ja se ohitettiin.`,
  unknownDefault: (id: string) => `Oletuspikanäppäimet: tuntematon toiminto ”${id}”.`,
  unknownOverride: (id: string) =>
    `Pikanäppäintiedosto: tuntematon toiminto ”${id}” jätettiin huomiotta.`,
  conflict: (s: string, owner: string, action: string) =>
    `Pikanäppäin ${s} on käytössä toiminnoilla ”${owner}” ja ”${action}”; se jää toiminnolle ”${owner}”.`,
  chordWins: (s: string, action: string, chord: string, owner: string) =>
    `Toiminnon ”${action}” pikanäppäin ${s} ei toimi: sillä alkaa ${chord} (”${owner}”).`,
  extraInvalid: (label: string, shortcut: string) =>
    `${label}: pikanäppäin ”${shortcut}” ei kelpaa.`,
  extraTaken: (label: string, shortcut: string, owner: string) =>
    `${label}: pikanäppäin ${shortcut} on jo käytössä: ”${owner}”.`,
  comingIn: (label: string, prompt: string) => `${label} – tulossa vaiheessa ${prompt}.`,
  failed: (label: string, message: string) => `${label}: ${message}`,
  loadFailed: (message: string) => `Pikanäppäimiä ei voitu ladata: ${message}`,
  saveFailed: (message: string) => `Pikanäppäimiä ei voitu tallentaa: ${message}`,
  menuFailed: (message: string) => `Valikko: ${message}`,
  jobsUnavailable: (message: string) => `Tehtävät eivät ole käytettävissä: ${message}`,
  themesLoadFailed: (message: string) => `Väriteemoja ei voitu ladata: ${message}`,
  themesSaveFailed: (message: string) => `Väriteemoja ei voitu tallentaa: ${message}`,
  cancel: 'Peruuta',
};
