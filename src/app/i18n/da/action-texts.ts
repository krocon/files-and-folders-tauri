import type { ACTION_EN } from '../../core/actions/action-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const actionMessages: PartialTranslation<typeof ACTION_EN> = {
  defaultKeymap: 'Standardgenveje',
  shortcutFile: 'Genvejsfil',
  invalidShortcut: (source: string, raw: string, id: string) =>
    `${source}: ”${raw}” for ${id} er ikke en gyldig genvej.`,
  reservedShortcut: (source: string, raw: string, id: string) =>
    `${source}: ”${raw}” for ${id} er reserveret og blev ignoreret.`,
  unknownDefault: (id: string) => `Standardgenveje: ukendt handling ${id}.`,
  unknownOverride: (id: string) => `Genvejsfil: den ukendte handling ${id} blev ignoreret.`,
  conflict: (s: string, owner: string, id: string) =>
    `Genvejen ${s} bruges af ${owner} og ${id}; ${owner} beholder den.`,
  chordBlocked: (first: string, s: string) => `Genvejen ${first} blokerer for tastesekvensen ${s}.`,
  extraInvalid: (label: string, shortcut: string) =>
    `${label}: genvejen ”${shortcut}” er ikke gyldig.`,
  extraTaken: (label: string, shortcut: string, owner: string) =>
    `${label}: genvejen ${shortcut} bruges allerede af ”${owner}”.`,
  comingIn: (label: string, prompt: string) => `${label} – kommer i prompt ${prompt}.`,
  failed: (label: string, message: string) => `${label}: ${message}`,
  loadFailed: (message: string) => `Tastaturgenvejene kunne ikke indlæses: ${message}`,
  saveFailed: (message: string) => `Tastaturgenvejene kunne ikke gemmes: ${message}`,
  menuFailed: (message: string) => `Menu: ${message}`,
  jobsUnavailable: (message: string) => `Opgaver er ikke tilgængelige: ${message}`,
  themesLoadFailed: (message: string) => `Farveskemaerne kunne ikke indlæses: ${message}`,
  themesSaveFailed: (message: string) => `Farveskemaerne kunne ikke gemmes: ${message}`,
  cancel: 'Annullér',
};
