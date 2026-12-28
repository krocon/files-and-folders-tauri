import type { PartialTranslation } from '../../core/i18n/i18n';
import type { OS_EN } from '../../features/osintegration/os-texts';

/** Textos en español de la integración con el sistema (design 015). */
export const os: PartialTranslation<typeof OS_EN> = {
  drives: 'Unidades',
  readingDrives: 'Leyendo unidades…',
  noDrives: '(no se encontró ninguna)',
  notReachable: 'no accesible',
  nothingSelected: 'Nada seleccionado – marca elementos o sitúa el cursor sobre uno.',
  noFolder: 'Este panel no muestra ninguna carpeta.',
  noEditTool: 'No hay ninguna herramienta «edit» configurada (tools.json).',
  copied: (n, what, json) =>
    `${n} ${what === 'names' ? (n === 1 ? 'nombre copiado' : 'nombres copiados') : n === 1 ? 'ruta copiada' : 'rutas copiadas'}${json ? ' como JSON' : ''}.`,
  pasteNoFiles: 'El portapapeles no contiene archivos – cópialos primero en el gestor de archivos.',
  pasteGone: 'Los archivos del portapapeles ya no existen.',
  pasteSameFolder: 'Los archivos del portapapeles ya están en esta carpeta.',
  pasteMissing: (n) =>
    `${n} ${n === 1 ? 'elemento del portapapeles no existe y se omitió' : 'elementos del portapapeles no existen y se omitieron'}.`,
  toolStarted: (label, n) => (n === 1 ? `${label} iniciado.` : `${label} iniciado ${n} veces.`),
  toolsHeading: 'Herramientas',
  toolsPalette: 'Abrir con herramienta',
  configTitle: 'Configuración de herramientas',
  configIntro:
    'Las herramientas se configuran en un archivo JSON (programa + lista de argumentos, marcadores {file}, {files}, {name}, {stem}, {ext}, {dir}, {targetDir} por argumento; nada pasa por un shell). Las entradas en el formato antiguo de files-and-folders (cmd, para, $file, $dir) se convierten al cargar.',
  configFile: 'Archivo',
  configNoFile: '(carpeta de configuración de la aplicación no disponible)',
  openFile: 'Abrir tools.json',
  reload: 'Recargar',
  close: 'Cerrar',
  warnings: 'Problemas',
  perFile: (limit) => `una ejecución por elemento, máx. ${limit}`,
  allFiles: (limit) => `todos los elementos en una ejecución, máx. ${limit}`,
  noFiles: 'no necesita elementos',
  reloaded: (n) => `${n} ${n === 1 ? 'herramienta cargada' : 'herramientas cargadas'}.`,
  freeOf: (free, total) => `${free} libres de ${total}`,
};
