import type { ACTION_EN } from '../../core/actions/action-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const actionMessages: PartialTranslation<typeof ACTION_EN> = {
  defaultKeymap: 'Privzete bližnjice',
  shortcutFile: 'Datoteka z bližnjicami',
  invalidShortcut: (source, raw, id) => `${source}: »${raw}« za ${id} ni veljavna bližnjica.`,
  reservedShortcut: (source, raw, id) =>
    `${source}: »${raw}« za ${id} je rezervirana in je bila prezrta.`,
  unknownDefault: (id) => `Privzete bližnjice: neznano dejanje ${id}.`,
  unknownOverride: (id) => `Datoteka z bližnjicami: neznano dejanje ${id} je bilo prezrto.`,
  conflict: (s, owner, id) => `Bližnjico ${s} uporabljata ${owner} in ${id}; obdrži jo ${owner}.`,
  chordBlocked: (first, s) => `Bližnjica ${first} onemogoča zaporedje tipk ${s}.`,
  extraInvalid: (label, shortcut) => `${label}: bližnjica »${shortcut}« ni veljavna.`,
  extraTaken: (label, shortcut, owner) =>
    `${label}: bližnjico ${shortcut} že uporablja »${owner}«.`,
  comingIn: (label, prompt) => `${label} – v pripravi (prompt ${prompt}).`,
  failed: (label, message) => `${label}: ${message}`,
  loadFailed: (message) => `Bližnjic na tipkovnici ni bilo mogoče naložiti: ${message}`,
  saveFailed: (message) => `Bližnjic na tipkovnici ni bilo mogoče shraniti: ${message}`,
  menuFailed: (message) => `Meni: ${message}`,
  jobsUnavailable: (message) => `Opravila niso na voljo: ${message}`,
  themesLoadFailed: (message) => `Barvnih shem ni bilo mogoče naložiti: ${message}`,
  themesSaveFailed: (message) => `Barvnih shem ni bilo mogoče shraniti: ${message}`,
  cancel: 'Prekliči',
};
