import type { Translation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { SEARCH_EN } from './search-texts';

/** Textos en español de la búsqueda (design 015). */
export const SEARCH_ES: Translation<typeof SEARCH_EN> = {
  header: (label) => `Búsqueda: «${label}»`,
  headerTitle: 'Doble clic: cambiar la búsqueda',
  inRoots: (roots) => (roots.length === 1 ? `en ${roots[0]}` : `en ${roots.length} carpetas`),
  hits: (n) => (n === 1 ? '1 resultado' : `${formatCount(n)} resultados`),
  searching: 'Buscando…',
  scanned: (dirs, ms) =>
    `${formatCount(dirs)} ${dirs === 1 ? 'carpeta' : 'carpetas'} · ${(ms / 1000).toFixed(1).replace('.', ',')} s`,
  truncated: (n) => `detenida en ${formatCount(n)} ${n === 1 ? 'resultado' : 'resultados'}`,
  unreadable: (n) => (n === 1 ? '1 carpeta ilegible' : `${n} carpetas ilegibles`),
  cancelled: 'detenida',
  stop: 'Detener',
  again: 'Buscar de nuevo',
  gotoFile: 'Ir al archivo',
  finished: (hits, unreadable) =>
    `Búsqueda finalizada: ${hits === 1 ? '1 resultado' : `${hits} resultados`}` +
    (unreadable > 0
      ? `, ${unreadable === 1 ? '1 carpeta ilegible' : `${unreadable} carpetas ilegibles`}`
      : ''),
  failed: (msg) => `Error en la búsqueda: ${msg}`,
  title: 'Buscar archivos',
  searchIn: 'Buscar en',
  currentFolder: 'Carpeta actual',
  markedFolders: (n) => (n === 1 ? '1 carpeta marcada' : `${n} carpetas marcadas`),
  name: 'Nombre',
  namePlaceholder: '*.mp3;*.flac  (vacío = todos)',
  mode: 'Patrón',
  modes: { glob: 'Glob', regex: 'Regex', text: 'Texto' },
  template: 'Plantilla',
  templateNone: '– plantilla –',
  caseSensitive: 'Distinguir mayúsculas',
  wholeName: 'Nombre completo',
  kinds: 'Tipos',
  files: 'Archivos',
  folders: 'Carpetas',
  links: 'Enlaces',
  size: 'Tamaño',
  min: 'mín.',
  max: 'máx.',
  modified: 'Modificado',
  anyTime: 'cualquier fecha',
  lastDays: 'en los últimos',
  days: 'días',
  between: 'entre',
  and: 'y',
  content: 'Que contenga texto',
  contentPlaceholder: 'texto dentro del archivo (opcional)',
  maxFileSize: 'tamaño máx. de archivo (MB)',
  hidden: 'Entradas ocultas',
  followLinks: 'Seguir enlaces',
  depth: 'Profundidad máx.',
  depthPlaceholder: 'todas',
  excludes: 'Excluir',
  maxHits: 'Máx. resultados',
  newTab: 'Abrir en una nueva pestaña',
  saveTemplate: 'Guardar como plantilla…',
  templateName: 'Nombre de la plantilla',
  deleteTemplate: (label) => `Eliminar plantilla «${label}»`,
  templatesFull: (max) => `Como máximo ${max} plantillas propias – elimina una primero.`,
  templateSaved: (label) => `Plantilla «${label}» guardada.`,
  recent: 'Búsquedas recientes',
  find: 'Buscar',
  cancel: 'Cancelar',
  noFolder: 'No hay ninguna carpeta en la que buscar.',
  tooManyTabs: 'Hay demasiadas pestañas abiertas – cierra algunas primero.',
  invalidNumber: 'Introduce un número.',
  tooLarge: (max) => `Como máximo ${formatCount(max)}.`,
  noKind: 'Elige al menos un tipo.',
  finderTitle: (root) => `Buscar carpeta – ${root}`,
  filter: 'Filtro',
  filterPlaceholder: 'escribe para filtrar (aproximado)',
  folderColumn: 'Carpeta',
  open: 'Abrir',
  finderCount: (shown, all) =>
    shown === all
      ? all === 1
        ? '1 carpeta'
        : `${formatCount(all)} carpetas`
      : `${formatCount(shown)} de ${formatCount(all)} carpetas`,
  depthAll: '∞',
  own: 'Propias',
  metaSection: 'Metadatos (ExifTool)',
  metaTag: 'Etiqueta',
  metaOperator: 'Operador',
  metaValue: 'Valor',
  metaOperators: {
    exists: 'existe',
    missing: 'falta',
    equals: 'es igual a',
    contains: 'contiene',
    regex: 'coincide (expresión regular)',
    gt: 'mayor que',
    lt: 'menor que',
    before: 'antes de',
    after: 'después de',
  },
  metaDatePlaceholder: 'AAAA-MM-DD',
  metaHelp: 'Solo pueden coincidir archivos. Una fila sin etiqueta no se usa.',
  metaBlocked: 'Estas condiciones necesitan ExifTool. Instálalo o quítalas.',
  metaClear: 'Quitar condiciones',
  metaSeeSection: 'Consulta «Metadatos (ExifTool)» arriba.',
  metaProblems: {
    invalidKey: 'Introduce una etiqueta como Artist, EXIF:Model o @taken.',
    emptyValue: 'Introduce un valor.',
    metaNumber: 'Introduce un número.',
    invalidDate: 'Introduce una fecha válida con el formato AAAA-MM-DD.',
  },
  metaChecked: (n) =>
    n === 1
      ? '1 archivo comprobado en busca de metadatos'
      : `${formatCount(n)} archivos comprobados en busca de metadatos`,
  metaLimit: (max) =>
    `detenida tras comprobar los metadatos de ${formatCount(max)} archivos – acota la búsqueda`,
};
