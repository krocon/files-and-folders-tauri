import type { PartialTranslation } from '../../core/i18n/i18n';
import type { ACTION_EN } from '../../core/actions/action-texts';

/** Mensajes en español del sistema de acciones y atajos (design 015). */
export const actionMessages: PartialTranslation<typeof ACTION_EN> = {
  defaultKeymap: 'Atajos predeterminados',
  shortcutFile: 'Archivo de atajos',
  invalidShortcut: (source, raw, action) =>
    `${source}: «${raw}» para «${action}» no es un atajo válido.`,
  reservedShortcut: (source, shortcut, action) =>
    `${source}: el atajo ${shortcut} para «${action}» está reservado y se ha ignorado.`,
  unknownDefault: (id) => `Atajos predeterminados: acción desconocida «${id}».`,
  unknownOverride: (id) => `Archivo de atajos: se ha ignorado la acción desconocida «${id}».`,
  conflict: (s, owner, action) =>
    `El atajo ${s} lo usa «${owner}» y también «${action}»; lo conserva «${owner}».`,
  chordWins: (s, action, chord, owner) =>
    `El atajo ${s} para «${action}» no tiene efecto: es el comienzo de ${chord} («${owner}»).`,
  extraInvalid: (label, shortcut) => `${label}: el atajo «${shortcut}» no es válido.`,
  extraTaken: (label, shortcut, owner) => `${label}: el atajo ${shortcut} ya lo usa «${owner}».`,
  comingIn: (label, prompt) => `${label} – llegará en el prompt ${prompt}.`,
  failed: (label, message) => `${label}: ${message}`,
  loadFailed: (message) => `No se pudieron cargar los atajos de teclado: ${message}`,
  saveFailed: (message) => `No se pudieron guardar los atajos de teclado: ${message}`,
  menuFailed: (message) => `Menú: ${message}`,
  jobsUnavailable: (message) => `Las tareas no están disponibles: ${message}`,
  themesLoadFailed: (message) => `No se pudieron cargar los esquemas de colores: ${message}`,
  themesSaveFailed: (message) => `No se pudieron guardar los esquemas de colores: ${message}`,
  cancel: 'Cancelar',
};
