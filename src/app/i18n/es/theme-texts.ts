import type { PartialTranslation } from '../../core/i18n/i18n';
import type { THEME_EN } from '../../features/themes/theme-texts';

/** Textos en español del diálogo de esquemas de colores (design 015). */
export const themes: PartialTranslation<typeof THEME_EN> = {
  heading: 'Esquemas de colores',
  followSystem: 'Seguir al sistema',
  lightScheme: 'Sistema claro',
  darkScheme: 'Sistema oscuro',
  schemes: 'Esquemas',
  builtIn: 'integrado',
  name: 'Nombre',
  dark: 'Esquema oscuro',
  more: 'Más (desconocidos para esta versión)',
  pickColor: (label) => `${label}: elegir color`,
  valueOf: (label) => `${label}: valor`,
  invalidValue: 'No es un valor válido – no se aplica.',
  contrastOk: 'Todas las comprobaciones de contraste son correctas (WCAG AA).',
  contrastProblems: (n) =>
    n === 1 ? '1 problema de contraste (WCAG AA):' : `${n} problemas de contraste (WCAG AA):`,
  ratio: (label, ratio, min) =>
    ratio === null
      ? `${label}: no se puede resolver el color`
      : `${label}: ${(Math.floor(ratio * 10) / 10).toFixed(1).replace('.', ',')}:1 (mín. ${String(min).replace('.', ',')}:1)`,
  lowContrast: 'Contraste bajo – ver la lista de arriba',
  save: 'Guardar',
  saveAs: 'Guardar como nuevo',
  delete: 'Eliminar',
  reset: 'Restablecer',
  import: 'Importar',
  export: 'Exportar',
  exportLegacy: 'Exportar (formato antiguo)',
  close: 'Cerrar',
  importHelp:
    'Importar lee el archivo bajo el cursor (también esquemas *.json antiguos); Exportar escribe en la carpeta del panel activo.',
  unsavedFirst: 'Guarda o restablece primero los cambios.',
  builtInReadOnly: 'Los esquemas integrados son de solo lectura – usa «Guardar como nuevo».',
  saved: (name) => `«${name}» guardado.`,
  deleted: (name) => `«${name}» eliminado.`,
  noFile: 'Coloca el cursor sobre un archivo de esquema (*.json) para importarlo.',
  noFolder: 'El panel activo no muestra ninguna carpeta donde exportar.',
  imported: (name, unknown, dropped) =>
    `«${name}» importado.` +
    (unknown
      ? ` ${unknown} ${unknown === 1 ? 'variable es desconocida para esta versión y se conserva.' : 'variables son desconocidas para esta versión y se conservan.'}`
      : '') +
    (dropped
      ? ` ${dropped} ${dropped === 1 ? 'valor fue rechazado.' : 'valores fueron rechazados.'}`
      : ''),
  adjusted: (n) =>
    `${n === 1 ? 'Se ajustó ligeramente 1 color' : `Se ajustaron ligeramente ${n} colores`} por el contraste (WCAG AA).`,
  notSelected: (n) =>
    `No se seleccionó: ${n === 1 ? '1 problema de contraste' : `${n} problemas de contraste`} – corrige los valores y guarda (Guardar también lo selecciona).`,
  noPicker: 'Transparente – escribe un color para reemplazarlo',
  exported: (path) => `Exportado a ${path}`,
  menuLabel: 'Esquema de colores',
  menuEdit: 'Editar esquemas de colores…',
  menuEditLive: 'Editar en vivo…',
  menuFollow: 'Seguir al sistema',
  paletteEntry: (name) => `Esquema de colores: ${name}`,
  pickerTitle: 'Esquema de colores',
  pickerOpen: 'Esquema de colores…',
  pickerFilter: 'Filtro',
  pickerFilterPlaceholder: 'Nombre, claro, oscuro …',
  pickerList: 'Esquemas de colores',
  pickerHint: 'Las flechas prueban un esquema, Intro lo mantiene, Esc vuelve atrás.',
  pickerCountOf: (n, total) => `${n} de ${total} ${total === 1 ? 'esquema' : 'esquemas'}`,
  pickerClear: 'Limpiar el filtro',
  pickerNone: 'Ningún esquema coincide con el filtro.',
  groupOwn: 'Esquemas propios',
  groupBuiltIn: 'Integrados',
  groupClassic: 'Diseños de la versión anterior',
  wordLight: 'claro',
  wordDark: 'oscuro',
  ok: 'OK',
  cancel: 'Cancelar',
};
