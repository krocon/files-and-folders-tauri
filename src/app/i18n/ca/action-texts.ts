import type { ACTION_EN } from '../../core/actions/action-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const actionMessages: PartialTranslation<typeof ACTION_EN> = {
  defaultKeymap: 'Dreceres per defecte',
  shortcutFile: 'Fitxer de dreceres',
  invalidShortcut: (source: string, raw: string, id: string) =>
    `${source}: «${raw}» per a ${id} no és una drecera vàlida.`,
  reservedShortcut: (source: string, raw: string, id: string) =>
    `${source}: «${raw}» per a ${id} està reservada i s’ha ignorat.`,
  unknownDefault: (id: string) => `Dreceres per defecte: acció desconeguda ${id}.`,
  unknownOverride: (id: string) => `Fitxer de dreceres: s’ha ignorat l’acció desconeguda ${id}.`,
  conflict: (s: string, owner: string, id: string) =>
    `${owner} i ${id} fan servir la drecera ${s}; es queda per a ${owner}.`,
  chordBlocked: (first: string, s: string) => `La drecera ${first} bloqueja la combinació ${s}.`,
  extraInvalid: (label: string, shortcut: string) =>
    `${label}: la drecera «${shortcut}» no és vàlida.`,
  extraTaken: (label: string, shortcut: string, owner: string) =>
    `${label}: la drecera ${shortcut} ja la fa servir «${owner}».`,
  comingIn: (label: string, prompt: string) => `${label} – arribarà amb el prompt ${prompt}.`,
  failed: (label: string, message: string) => `${label}: ${message}`,
  loadFailed: (message: string) => `No s’han pogut carregar les dreceres de teclat: ${message}`,
  saveFailed: (message: string) => `No s’han pogut desar les dreceres de teclat: ${message}`,
  menuFailed: (message: string) => `Menú: ${message}`,
  jobsUnavailable: (message: string) => `Les tasques no estan disponibles: ${message}`,
  themesLoadFailed: (message: string) =>
    `No s’han pogut carregar els esquemes de colors: ${message}`,
  themesSaveFailed: (message: string) => `No s’han pogut desar els esquemes de colors: ${message}`,
  cancel: 'Cancel·la',
};
