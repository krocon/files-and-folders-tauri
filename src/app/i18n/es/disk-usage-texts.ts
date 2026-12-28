import type { PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { USAGE_EN } from '../../features/diskusage/disk-usage-texts';

const es = (n: number, one: string, many: string) => `${formatCount(n)} ${n === 1 ? one : many}`;

/** Textos en español del uso del disco (design 033). */
export const diskUsage: PartialTranslation<typeof USAGE_EN> = {
  header: 'Uso del disco',
  tabLabel: (name) => `Uso del disco: ${name}`,
  chartTabLabel: (name) => `Gráfico: ${name}`,
  showChart: 'Gráfico',
  showChartTitle: 'Muestra los anillos o los bloques y la cesta en una pestaña propia',
  chartGone: 'Este análisis ya no está en memoria – inicia Uso del disco de nuevo.',
  noChartTab:
    'No hay espacio para la pestaña de gráfico en el otro lado – cierra allí una pestaña.',
  selection: 'Selección',
  headerTitle: 'Uso del disco – Intro abre una carpeta, Retroceso sube un nivel, F8 elimina',
  objects: (n) => es(n, 'objeto', 'objetos'),
  scanning: (entries, size) => `analizando… ${es(entries, 'elemento', 'elementos')}, ${size}`,
  scanned: (entries, seconds) => `${es(entries, 'elemento', 'elementos')} en ${seconds} s`,
  asOf: (time) => `a las ${time}`,
  incomplete: 'incompleto (detenido)',
  unreadable: (n) => es(n, 'ilegible', 'ilegibles'),
  simplified: 'simplificado (muchísimos elementos)',
  stop: 'Detener',
  rescan: 'Analizar de nuevo',
  rescanTitle: 'Vuelve a analizar la carpeta mostrada (Ctrl/⌘+R)',
  everything: 'Todo',
  largest: 'Archivos más grandes',
  smallFiles: (n) => es(n, 'archivo más pequeño', 'archivos más pequeños'),
  rest: (n) => es(n, 'elemento más pequeño', 'elementos más pequeños'),
  shareColumn: 'Cuota',
  itemsColumn: 'Objetos',
  chartLabel: 'Gráfico',
  sunburst: 'Anillos',
  treemap: 'Bloques',
  chartAria: (name, parts) => `Uso del disco de ${name}: ${parts}`,
  up: 'Subir un nivel',
  tipSize: (allocated, logical) => `${allocated} en disco · ${logical} de tamaño`,
  tipShare: (pct) => `${pct} de la carpeta mostrada`,
  tipObjects: (files, dirs) =>
    `${es(files, 'archivo', 'archivos')}, ${es(dirs, 'carpeta', 'carpetas')}`,
  mountNote: 'otra unidad – no analizada',
  unreadableNote: 'no se pudo leer',
  basketTitle: 'Marcados para eliminar',
  basketEmpty:
    'Marca elementos con Espacio o Insert – en todas las carpetas – para reunirlos aquí.',
  basketSum: (n, size) => `${es(n, 'elemento', 'elementos')} · ${size}`,
  remove: 'Eliminar…',
  basketRemoving: (n) => (n === 1 ? '1 eliminándose' : `${formatCount(n)} eliminándose`),
  removeTitle:
    'Mueve los elementos marcados a la papelera (F8; Mayús+F8 elimina de forma permanente)',
  clear: 'Desmarcar todo',
  unmark: (name) => `Desmarcar ${name}`,
  inMarkedFolder: 'en una carpeta marcada',
  volumeUsed: 'analizado',
  volumeUncounted: 'no contado',
  volumeFree: 'libre',
  volumeTitle: (scanned, uncounted, free, total) =>
    `${scanned} analizado · ${uncounted} no contado (sin acceso, instantáneas, sistema) · ${free} libre de ${total}`,
  noFolder: 'Marca carpetas o coloca el cursor sobre una carpeta.',
  filesIgnored: 'Los archivos marcados se omiten – solo se analizan carpetas.',
  notInArchive: 'El uso del disco funciona en carpetas reales, no dentro de un archivo comprimido.',
  notInResult: 'No en una pestaña de resultados – abre primero una carpeta.',
  notHere: 'No en la vista de uso del disco.',
  network: 'Unidad de red – el análisis puede tardar un poco.',
  tooManyTabs: 'Demasiadas pestañas – cierra primero una.',
  mountNotScanned: 'Esta es otra unidad – no se ha analizado. Analízala por separado.',
  unreadableFolder: 'No se pudo leer esta carpeta.',
  scanAge: (minutes) =>
    minutes < 1
      ? 'El análisis tiene menos de un minuto.'
      : `El análisis tiene ${es(minutes, 'minuto', 'minutos')} – las carpetas pueden haber cambiado desde entonces.`,
  cancelled: 'El análisis se detuvo antes de empezar.',
};
