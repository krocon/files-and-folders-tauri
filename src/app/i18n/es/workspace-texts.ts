import { localeFor, type PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { TEXTS_EN } from '../../features/workspace/texts';

/** Textos en español de la estructura de la ventana (design 015). */
export const workspace: PartialTranslation<typeof TEXTS_EN> = {
  sideName: (side) => (side === 'left' ? 'Panel izquierdo' : 'Panel derecho'),
  pathLabel: (side) => (side === 'left' ? 'Ruta, panel izquierdo' : 'Ruta, panel derecho'),
  tabsLabel: (side) => (side === 'left' ? 'Pestañas, panel izquierdo' : 'Pestañas, panel derecho'),
  homeFolder: 'carpeta personal',
  homeTitle: 'Inicio',
  favoriteAdd: 'Añadir a favoritos',
  favoriteRemove: 'Quitar de favoritos',
  newTab: 'Clonar pestaña',
  closeTab: 'Cerrar pestaña',
  tabMenu: {
    reload: 'Recargar',
    close: 'Cerrar pestaña',
    moveToOther: (side) =>
      side === 'left' ? 'Mover pestaña al panel derecho' : 'Mover pestaña al panel izquierdo',
    cloneToOther: (side) =>
      side === 'left'
        ? 'Clonar pestaña en el panel derecho'
        : 'Clonar pestaña en el panel izquierdo',
    moveLeft: 'Mover pestaña a la izquierda',
    moveRight: 'Mover pestaña a la derecha',
    history: 'Historial',
  },
  tabDrag: {
    label: (copy, title, side, position) =>
      `${copy ? 'Copiar' : 'Mover'} pestaña ${title} → ${side === 'left' ? 'izquierda' : 'derecha'}, posición ${position}`,
    noTarget: (title) => `Pestaña ${title} – aquí no hay destino`,
    lastTab: (isMac) => `La última pestaña de un lado permanece – ${isMac ? '⌥' : 'Ctrl'}: copiar`,
    full: 'Ese lado ya tiene el máximo de pestañas',
    hint: (isMac) => `${isMac ? '⌥' : 'Ctrl'}: copiar · Esc: cancelar`,
  },
  splitter: 'Divisor de paneles (doble clic: 50 / 50)',
  dismiss: 'Descartar',
  missing: {
    volume: (name) => `La unidad «${name}» no está conectada.`,
    network:
      'No se encontró la carpeta en la unidad de red – puede que solo no esté disponible ahora mismo.',
    removeFavorite: 'Quitar de favoritos',
    goTo: (name) => `Ir a «${name}»`,
    retry: 'Reintentar',
  },
  sessionLoadFailed: 'No se pudo cargar la sesión guardada.',
  sessionSaveFailed: 'No se pudo guardar la sesión:',
  folderMemoryBroken: (bad) =>
    bad
      ? `La memoria de carpetas (folder-memory.json) no era válida y se conservó como ${bad}; comienza vacía.`
      : 'La memoria de carpetas (folder-memory.json) no era válida; comienza vacía y no se guarda en esta sesión.',
  folderMemoryUnreadable:
    'No se pudo leer la memoria de carpetas (folder-memory.json); no se guarda en esta sesión.',
  folderMemorySaveFailed: 'No se pudo guardar la memoria de carpetas:',
  folderReplaced: (from, to) => `La carpeta ya no existe: ${from} – mostrando ${to} en su lugar.`,
  comingIn: (prompt) => `Disponible en el prompt ${prompt}`,
  loading: 'Cargando…',
  slowFolder: 'La carpeta tarda en responder…',
  cancelLoading: 'Cancelar',
  cancelHint: 'Esc',
  openCancelled: 'Se canceló la apertura de la carpeta.',
  retry: 'Reintentar',
  refreshing: 'actualizando…',
  cachedAt: (at) =>
    `desde las ${at.toLocaleTimeString(localeFor('es'), { hour: '2-digit', minute: '2-digit' })} · comprobando…`,
  cachedTitle: (at) =>
    `Mostrado desde la memoria (${at.toLocaleString(localeFor('es'))}) – la carpeta se está leyendo de nuevo. Eliminar, mover y renombrar esperan hasta entonces.`,
  cachedAnnounce: 'Mostrado desde la memoria, comprobando la carpeta.',
  unchecked: 'la carpeta aún se está comprobando – vuelve a intentarlo en un momento',
  unreadable: (n) => `${n} ${n === 1 ? 'ilegible' : 'ilegibles'}`,
  notWatched: (reason) =>
    reason === 'network'
      ? 'sin actualización automática (unidad de red)'
      : 'sin actualización automática',
  slowWatched: 'actualización automática mediante sondeo',
  watchHint: 'Recarga con la acción Recargar (Ctrl+R / ⌘R)',
  calculating: (n) =>
    n === 1 ? 'Calculando tamaño de la carpeta…' : `Calculando tamaño de ${n} carpetas…`,
  hiddenMarked: (n) => `+${n} ${n === 1 ? 'marcado pero filtrado' : 'marcados pero filtrados'}`,
  removing: 'Eliminando…',
  arriving: {
    row: 'Descargando – aún no es un archivo',
    processing: 'Descargado – procesando…',
    of: (done, total) => `${done} de ${total}`,
    sofar: (done) => `${done} hasta ahora`,
  },
  runProgramTitle: '¿Ejecutar programa?',
  runProgramMessage: 'Este archivo es un programa. Ejecútalo solo si confías en él.',
  runProgramConfirm: 'Ejecutar',
  pathInput: 'Ir a ruta',
  pathPlaceholder: 'Carpeta o archivo – un archivo se abre (Mayús+Intro: solo ir allí)',
  pathFieldHint:
    'Intro: ir a la carpeta; una ruta de archivo también abre el archivo como un doble clic.\nMayús+Intro: solo ir allí, no se abre nada.\nEsc: cancelar.',
  enterPathHint: (shortcut) =>
    (shortcut ? `Clic para introducir una ruta (${shortcut})` : 'Clic para introducir una ruta') +
    ' – una ruta de archivo abre el archivo',
  folderMenu: 'Carpetas: inicio, unidades, pestañas del otro panel, favoritos, recientes',
  showHidden: 'Mostrar archivos ocultos',
  filter: 'Filtro',
  filterPlaceholder: '*.txt -borrador',
  quickSearch: {
    label: 'Búsqueda rápida',
    placeholder: 'Búsqueda rápida…',
    prevMatch: 'Coincidencia anterior (↑)',
    nextMatch: 'Coincidencia siguiente (↓)',
    toggleFilter: (isMac) => (isMac ? 'Filtrar vista (Ctrl+S / ⌘S)' : 'Filtrar vista (Ctrl+S)'),
    close: 'Cerrar búsqueda rápida (Esc)',
    noMatch: 'Sin coincidencias',
    count: (current, total) => (current > 0 ? `${current} / ${total}` : `${total}`),
  },
  folderMenuFilter: 'Filtrar carpetas…',
  folderMenuNoMatch: 'Sin coincidencias',
  menuHome: 'Inicio',
  menuOtherTabs: (side) =>
    side === 'left' ? 'Pestañas del panel izquierdo' : 'Pestañas del panel derecho',
  menuFavorites: 'Favoritos',
  menuRecent: 'Recientes',
  menuConnected: 'conectado',
  menuUnreachable: 'inaccesible',
  menuEmpty: '(ninguno)',
  emptyFolder: 'Esta carpeta está vacía.',
  noHits: 'Sin resultados (por ahora).',
  marked: 'marcado, ',
  lossyName: 'El nombre contiene caracteres no válidos – navegación aún no compatible',
  columns: {
    name: 'Nombre',
    ext: 'Ext',
    size: 'Tamaño',
    modified: 'Modificado',
    folder: 'Carpeta',
    path: 'Ruta',
    group: 'Grupo',
    created: 'Creado',
    accessed: 'Accedido',
    attrs: 'Atr',
    type: 'Tipo',
  },
  types: { folder: 'Carpeta', link: 'Enlace', file: 'Archivo' },
  bytesTitle: (marked, total) => `${formatCount(marked)} / ${formatCount(total)} bytes`,
  status: {
    in: 'en',
    files: (n) => (n === 1 ? '1 archivo' : `${n} archivos`),
    folders: (n) => (n === 1 ? '1 carpeta' : `${n} carpetas`),
  },
};
