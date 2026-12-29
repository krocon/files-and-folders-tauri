import type { ACTION_EN } from '../../core/actions/action-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const actionMessages: PartialTranslation<typeof ACTION_EN> = {
  defaultKeymap: 'Tekla-mapa lehenetsia',
  shortcutFile: 'Laster-teklen fitxategia',
  invalidShortcut: (source: string, raw: string, action: string) =>
    `${source}: “${raw}” ez da baliozko laster-tekla “${action}” ekintzarako.`,
  reservedShortcut: (source: string, shortcut: string, action: string) =>
    `${source}: “${action}” ekintzaren ${shortcut} laster-tekla erreserbatuta dago eta ez ikusi egin zaio.`,
  unknownDefault: (id: string) => `Tekla-mapa lehenetsia: “${id}” ekintza ezezaguna da.`,
  unknownOverride: (id: string) =>
    `Laster-teklen fitxategia: “${id}” ekintza ezezaguna da eta ez ikusi egin zaio.`,
  conflict: (s: string, owner: string, action: string) =>
    `Bi ekintzak erabiltzen dute ${s} laster-tekla: “${owner}” eta “${action}”. “${owner}” ekintzak mantentzen du.`,
  chordWins: (s: string, action: string, chord: string, owner: string) =>
    `“${action}” ekintzaren ${s} laster-teklak ez du eraginik: ${chord} (“${owner}”) hasteko erabiltzen da.`,
  extraInvalid: (label: string, shortcut: string) =>
    `${label}: “${shortcut}” laster-tekla ez da baliozkoa.`,
  extraTaken: (label: string, shortcut: string, owner: string) =>
    `${label}: ${shortcut} laster-tekla hartuta dago: “${owner}”.`,
  comingIn: (label: string, prompt: string) =>
    `${label} – geroago iritsiko da (prompt: ${prompt}).`,
  failed: (label: string, message: string) => `${label}: ${message}`,
  loadFailed: (message: string) => `Ezin izan dira laster-teklak kargatu: ${message}`,
  saveFailed: (message: string) => `Ezin izan dira laster-teklak gorde: ${message}`,
  menuFailed: (message: string) => `Menua: ${message}`,
  jobsUnavailable: (message: string) => `Atazak ez daude erabilgarri: ${message}`,
  themesLoadFailed: (message: string) => `Ezin izan dira kolore-eskemak kargatu: ${message}`,
  themesSaveFailed: (message: string) => `Ezin izan dira kolore-eskemak gorde: ${message}`,
  cancel: 'Utzi',
};
