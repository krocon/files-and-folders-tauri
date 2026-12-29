import type { ACTION_EN } from '../../core/actions/action-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const actionMessages: PartialTranslation<typeof ACTION_EN> = {
  defaultKeymap: 'Shortcuts predefiniti',
  shortcutFile: 'Fajl tax-shortcuts',
  invalidShortcut: (source: string, raw: string, id: string) =>
    `${source}: “${raw}” għal ${id} mhuwiex shortcut validu.`,
  reservedShortcut: (source: string, raw: string, id: string) =>
    `${source}: “${raw}” għal ${id} huwa riżervat u ġie injorat.`,
  unknownDefault: (id: string) => `Shortcuts predefiniti: azzjoni mhux magħrufa ${id}.`,
  unknownOverride: (id: string) =>
    `Fajl tax-shortcuts: l-azzjoni mhux magħrufa ${id} ġiet injorata.`,
  conflict: (s: string, owner: string, id: string) =>
    `Ix-shortcut ${s} jintuża minn ${owner} u minn ${id}; jibqa’ għal ${owner}.`,
  chordBlocked: (first: string, s: string) =>
    `Ix-shortcut ${first} jimblokka l-kombinazzjoni ${s}.`,
  extraInvalid: (label: string, shortcut: string) =>
    `${label}: ix-shortcut “${shortcut}” mhuwiex validu.`,
  extraTaken: (label: string, shortcut: string, owner: string) =>
    `${label}: ix-shortcut ${shortcut} diġà jintuża minn “${owner}”.`,
  comingIn: (label: string, prompt: string) => `${label} – ġej fil-prompt ${prompt}.`,
  failed: (label: string, message: string) => `${label}: ${message}`,
  loadFailed: (message: string) => `Ix-shortcuts tat-tastiera ma setgħux jitgħabbew: ${message}`,
  saveFailed: (message: string) =>
    `Ix-shortcuts tat-tastiera ma setgħux jiġu ssejvjati: ${message}`,
  menuFailed: (message: string) => `Menu: ${message}`,
  jobsUnavailable: (message: string) => `Il-kompiti mhumiex disponibbli: ${message}`,
  themesLoadFailed: (message: string) => `L-iskemi tal-kuluri ma setgħux jitgħabbew: ${message}`,
  themesSaveFailed: (message: string) =>
    `L-iskemi tal-kuluri ma setgħux jiġu ssejvjati: ${message}`,
  cancel: 'Ikkanċella',
};
