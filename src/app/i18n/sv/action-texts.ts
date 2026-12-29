import type { ACTION_EN } from '../../core/actions/action-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Messages of the action system and the keymap (design 015). */
export const actionMessages: PartialTranslation<typeof ACTION_EN> = {
  defaultKeymap: 'Standardkortkommandon',
  shortcutFile: 'Kortkommandofil',
  invalidShortcut: (source: string, raw: string, action: string) =>
    `${source}: ”${raw}” för ”${action}” är inget giltigt kortkommando.`,
  reservedShortcut: (source: string, shortcut: string, action: string) =>
    `${source}: ${shortcut} för ”${action}” är reserverat och ignorerades.`,
  unknownDefault: (id: string) => `Standardkortkommandon: okänd åtgärd ”${id}”.`,
  unknownOverride: (id: string) => `Kortkommandofil: den okända åtgärden ”${id}” ignorerades.`,
  conflict: (s: string, owner: string, action: string) =>
    `Kortkommandot ${s} används av ”${owner}” och ”${action}”; ”${owner}” behåller det.`,
  chordWins: (s: string, action: string, chord: string, owner: string) =>
    `Kortkommandot ${s} för ”${action}” har ingen effekt: det inleder ${chord} (”${owner}”).`,
  extraInvalid: (label: string, shortcut: string) =>
    `${label}: kortkommandot ”${shortcut}” är inte giltigt.`,
  extraTaken: (label: string, shortcut: string, owner: string) =>
    `${label}: kortkommandot ${shortcut} används redan av ”${owner}”.`,
  comingIn: (label: string, prompt: string) => `${label} – kommer i prompt ${prompt}.`,
  failed: (label: string, message: string) => `${label}: ${message}`,
  loadFailed: (message: string) => `Det gick inte att läsa in kortkommandona: ${message}`,
  saveFailed: (message: string) => `Det gick inte att spara kortkommandona: ${message}`,
  menuFailed: (message: string) => `Meny: ${message}`,
  jobsUnavailable: (message: string) => `Uppgifter är inte tillgängliga: ${message}`,
  themesLoadFailed: (message: string) => `Det gick inte att läsa in färgschemana: ${message}`,
  themesSaveFailed: (message: string) => `Det gick inte att spara färgschemana: ${message}`,
  cancel: 'Avbryt',
};
