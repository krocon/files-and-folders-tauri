import type { ACTION_EN } from '../../core/actions/action-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const actionMessages: PartialTranslation<typeof ACTION_EN> = {
  defaultKeymap: 'Standard tasteoppsett',
  shortcutFile: 'Hurtigtastfil',
  invalidShortcut: (source: string, raw: string, action: string) =>
    `${source}: «${raw}» for «${action}» er ikke en gyldig hurtigtast.`,
  reservedShortcut: (source: string, shortcut: string, action: string) =>
    `${source}: ${shortcut} for «${action}» er reservert og ble ignorert.`,
  unknownDefault: (id: string) => `Standard tasteoppsett: ukjent handling «${id}».`,
  unknownOverride: (id: string) => `Hurtigtastfil: ukjent handling «${id}» ble ignorert.`,
  conflict: (s: string, owner: string, action: string) =>
    `Hurtigtasten ${s} brukes av «${owner}» og «${action}»; «${owner}» beholder den.`,
  chordWins: (s: string, action: string, chord: string, owner: string) =>
    `Hurtigtasten ${s} for «${action}» har ingen virkning: den innleder ${chord} («${owner}»).`,
  extraInvalid: (label: string, shortcut: string) =>
    `${label}: hurtigtasten «${shortcut}» er ikke gyldig.`,
  extraTaken: (label: string, shortcut: string, owner: string) =>
    `${label}: hurtigtasten ${shortcut} brukes allerede av «${owner}».`,
  comingIn: (label: string, prompt: string) => `${label} – kommer i prompt ${prompt}.`,
  failed: (label: string, message: string) => `${label}: ${message}`,
  loadFailed: (message: string) => `Kunne ikke laste inn hurtigtastene: ${message}`,
  saveFailed: (message: string) => `Kunne ikke lagre hurtigtastene: ${message}`,
  menuFailed: (message: string) => `Meny: ${message}`,
  jobsUnavailable: (message: string) => `Oppgaver er ikke tilgjengelige: ${message}`,
  themesLoadFailed: (message: string) => `Kunne ikke laste inn fargetemaene: ${message}`,
  themesSaveFailed: (message: string) => `Kunne ikke lagre fargetemaene: ${message}`,
  cancel: 'Avbryt',
};
