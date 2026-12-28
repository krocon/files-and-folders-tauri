import type { PartialTranslation } from '../../core/i18n/i18n';
import type { EDITOR_EN } from '../../features/editor/editor-texts';

/** Textos en español del editor integrado (design 090). */
export const editor: PartialTranslation<typeof EDITOR_EN> = {
  text: 'Texto del archivo',
  opening: 'Abriendo el editor…',
  retry: 'Reintentar',
  save: 'Guardar',
  saving: 'Guardando…',
  readOnly: 'Solo lectura',
  lossy: (encoding) =>
    `Algunos bytes de este archivo no significan nada en ${encoding}. Al guardar se perderían, por eso es de solo lectura: elija la codificación en la que se escribió.`,
  changed: 'Otro programa ha modificado este archivo.',
  gone: 'Este archivo ya no existe.',
  reload: 'Recargar',
  keepMine: 'Conservar mi texto',
  dismiss: 'Ocultar mensaje',
  saveAsUtf8: 'Guardar como UTF-8',
  position: (line, column) => `Lín. ${line}, col. ${column}`,
  selected: (chars) => (chars === 1 ? '1 seleccionado' : `${chars} seleccionados`),
  encoding: (name) => `Codificación: ${name}`,
  readAs: 'Volver a leer como',
  saveAs: 'Guardar como',
  lineEnding: 'Finales de línea',
  mixed: (kind) => `${kind} (mezclados)`,
  wrap: 'Ajustar líneas',
  closeTitle: '¿Guardar los cambios?',
  closeMessage: (name) => `«${name}» tiene cambios sin guardar.`,
  dontSave: 'No guardar',
  keepEditing: 'Seguir editando',
  conflictTitle: 'El archivo ha cambiado',
  conflictMessage: (name) =>
    `Otro programa ha modificado o eliminado «${name}» después de abrirlo. Sobrescribir sustituye su versión por la suya; recargar descarta sus cambios.`,
  overwrite: 'Sobrescribir',
  reloadTitle: '¿Descartar sus cambios?',
  reloadMessage: (name) => `Al volver a leer «${name}» se pierden los cambios sin guardar.`,
};
