import type { Translation } from '../../core/i18n/i18n';
import type { MR_EN } from './multirename-texts';

/** Textos en español del diálogo de renombrado múltiple (design 015). */
export const MR_ES: Translation<typeof MR_EN> = {
  title: (n) =>
    n === 1 ? 'Renombrado múltiple – 1 elemento' : `Renombrado múltiple – ${n} elementos`,
  pattern: 'Nuevo nombre',
  patternHelp:
    '[N] nombre · [E] extensión · [N2-5] parte (base 0, fin exclusivo) · [C] contador · [P] [Q] [R] carpetas superiores · [D] fecha · [T] hora · [[ ]] corchetes',
  insertToken: (t) => `Insertar ${t}`,
  unknownTokens: (list) => `Desconocidos, conservados como texto: ${list}`,
  capitalize: 'Mayúsculas/minúsculas',
  capitalizeModes: {
    none: 'sin cambios',
    upper: 'MAYÚSCULAS',
    lower: 'minúsculas',
    firstLetter: 'Primera letra en mayúscula',
    words: 'Iniciales En Mayúscula',
    chicago: 'Título (estilo Chicago)',
  },
  counterStart: 'Contador desde',
  counterStep: 'Paso',
  counterDigits: 'Dígitos',
  protectExtension: 'Proteger extensión',
  compoundExtensions: 'Extensiones dobles (.tar.gz)',
  umlauts: 'Sustituir diéresis alemanas (ä → ae)',
  riskyChars: 'Eliminar caracteres problemáticos',
  spaceToUnderscore: 'Espacios → _',
  removeParent: 'Quitar el nombre de la carpeta superior',
  replaceEnabled: 'Buscar y reemplazar',
  rowEnabled: (i) => `Reemplazo ${i + 1} activado`,
  find: (i) => `Buscar ${i + 1}`,
  replaceWith: (i) => `Reemplazar ${i + 1} por`,
  regex: 'Regex',
  onlyIf: 'solo si',
  condition: (i) => `Condición ${i + 1} (/regex/ o texto)`,
  macros: 'Macros',
  macrosFor: (i) => `Macros para el reemplazo ${i + 1}`,
  show: 'Mostrar',
  filterAll: 'todos',
  filterChanged: 'modificados',
  filterErrors: 'errores',
  presets: 'Preajuste:',
  presetLast: 'Último usado',
  presetSave: 'Guardar como…',
  presetName: 'Nombre del preajuste',
  presetSaveConfirm: 'Guardar',
  presetDelete: 'Eliminar preajuste',
  presetReset: 'Restablecer',
  cancel: 'Cancelar',
  rename: 'Renombrar',
  renameCount: (n) => (n > 0 ? `Renombrar (${n})` : 'Renombrar'),
  statusOk: 'OK',
  statusUnchanged: 'sin cambios',
  statusPending: 'comprobando…',
  ruleError: 'Corrige primero las reglas',
  summary: (ok, unchanged, errors) =>
    `${ok} para renombrar · ${unchanged} sin cambios · ${errors} ${errors === 1 ? 'error' : 'errores'}`,
  checking: 'comprobando…',
  preview: 'Vista previa',
  colNr: 'N.º',
  colOld: 'Nombre anterior',
  colInfo: 'Info',
  colNew: 'Nuevo nombre',
  noFolder: 'Este panel no muestra ninguna carpeta.',
  nothingSelected: 'Nada seleccionado – marca elementos o sitúa el cursor sobre uno.',
  done: (n) =>
    n === 1
      ? '1 elemento renombrado – Deshacer está en la lista de tareas y en la paleta de comandos.'
      : `${n} elementos renombrados – Deshacer está en la lista de tareas y en la paleta de comandos.`,
  failed: (msg) => `Error en el renombrado múltiple: ${msg}`,
  withErrors: (n) =>
    `Renombrado múltiple finalizado con ${n} ${n === 1 ? 'error' : 'errores'} – consulta Tareas.`,
  undoFailed: (msg) => `Error al deshacer: ${msg}`,
  planFailed: (msg) => `No se pudieron comprobar los nombres: ${msg}`,
  rangeBackwards: (body) => `[${body}]: el final del rango es anterior a su inicio`,
  invalidExpression: (re) => `Expresión no válida: ${re}`,
  macroNames: {
    'Replace characters': 'Reemplazar caracteres',
    'Extract words': 'Extraer palabras',
    'Reorder words': 'Reordenar palabras',
    'Pseudo delimiters ._- → space': 'Pseudodelimitadores ._- → espacio',
    'Movies with a year': 'Películas con año',
    'first last - title → last, first - title':
      'nombre apellido - título → apellido, nombre - título',
    'title - first last → last, first - title':
      'título - nombre apellido → apellido, nombre - título',
    'title - last, first → last, first - title':
      'título - apellido, nombre → apellido, nombre - título',
  },
};
