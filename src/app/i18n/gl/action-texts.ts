import type { ACTION_EN } from '../../core/actions/action-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const actionMessages: PartialTranslation<typeof ACTION_EN> = {
  defaultKeymap: 'Atallos predeterminados',
  shortcutFile: 'Ficheiro de atallos',
  invalidShortcut: (source: string, raw: string, action: string) =>
    `${source}: «${raw}» para «${action}» non é un atallo válido.`,
  reservedShortcut: (source: string, shortcut: string, action: string) =>
    `${source}: o atallo ${shortcut} para «${action}» está reservado e ignorouse.`,
  unknownDefault: (id: string) => `Atallos predeterminados: acción descoñecida «${id}».`,
  unknownOverride: (id: string) => `Ficheiro de atallos: ignorouse a acción descoñecida «${id}».`,
  conflict: (s: string, owner: string, action: string) =>
    `O atallo ${s} úsano «${owner}» e «${action}»; consérvao «${owner}».`,
  chordWins: (s: string, action: string, chord: string, owner: string) =>
    `O atallo ${s} para «${action}» non ten efecto: é o comezo de ${chord} («${owner}»).`,
  extraInvalid: (label: string, shortcut: string) =>
    `${label}: o atallo «${shortcut}» non é válido.`,
  extraTaken: (label: string, shortcut: string, owner: string) =>
    `${label}: o atallo ${shortcut} xa o usa «${owner}».`,
  comingIn: (label: string, prompt: string) => `${label} – chegará no prompt ${prompt}.`,
  failed: (label: string, message: string) => `${label}: ${message}`,
  loadFailed: (message: string) => `Non se puideron cargar os atallos de teclado: ${message}`,
  saveFailed: (message: string) => `Non se puideron gardar os atallos de teclado: ${message}`,
  menuFailed: (message: string) => `Menú: ${message}`,
  jobsUnavailable: (message: string) => `As tarefas non están dispoñibles: ${message}`,
  themesLoadFailed: (message: string) => `Non se puideron cargar os esquemas de cores: ${message}`,
  themesSaveFailed: (message: string) => `Non se puideron gardar os esquemas de cores: ${message}`,
  cancel: 'Cancelar',
};
