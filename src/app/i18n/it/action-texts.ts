import type { ACTION_EN } from '../../core/actions/action-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const actionMessages: PartialTranslation<typeof ACTION_EN> = {
  defaultKeymap: 'Mappa dei tasti predefinita',
  shortcutFile: 'File delle scorciatoie',
  invalidShortcut: (source: string, raw: string, action: string) =>
    `${source}: «${raw}» per «${action}» non è una scorciatoia valida.`,
  reservedShortcut: (source: string, shortcut: string, action: string) =>
    `${source}: la scorciatoia ${shortcut} per «${action}» è riservata ed è stata ignorata.`,
  unknownDefault: (id: string) => `Mappa dei tasti predefinita: azione sconosciuta «${id}».`,
  unknownOverride: (id: string) =>
    `File delle scorciatoie: l’azione sconosciuta «${id}» è stata ignorata.`,
  conflict: (s: string, owner: string, action: string) =>
    `La scorciatoia ${s} è usata da «${owner}» e da «${action}»; resta assegnata a «${owner}».`,
  chordWins: (s: string, action: string, chord: string, owner: string) =>
    `La scorciatoia ${s} per «${action}» non ha effetto: è l’inizio di ${chord} («${owner}»).`,
  extraInvalid: (label: string, shortcut: string) =>
    `${label}: la scorciatoia «${shortcut}» non è valida.`,
  extraTaken: (label: string, shortcut: string, owner: string) =>
    `${label}: la scorciatoia ${shortcut} è già usata da «${owner}».`,
  comingIn: (label: string, prompt: string) => `${label} – in arrivo con il prompt ${prompt}.`,
  failed: (label: string, message: string) => `${label}: ${message}`,
  loadFailed: (message: string) => `Impossibile caricare le scorciatoie da tastiera: ${message}`,
  saveFailed: (message: string) => `Impossibile salvare le scorciatoie da tastiera: ${message}`,
  menuFailed: (message: string) => `Menu: ${message}`,
  jobsUnavailable: (message: string) => `Le attività non sono disponibili: ${message}`,
  themesLoadFailed: (message: string) => `Impossibile caricare i temi: ${message}`,
  themesSaveFailed: (message: string) => `Impossibile salvare i temi: ${message}`,
  cancel: 'Annulla',
};
