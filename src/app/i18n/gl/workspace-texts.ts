import { localeFor, type PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { TEXTS_EN } from '../../features/workspace/texts';

export const workspace: PartialTranslation<typeof TEXTS_EN> = {
  sideName: (side: 'left' | 'right') => (side === 'left' ? 'Panel esquerdo' : 'Panel dereito'),
  pathLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Ruta, panel esquerdo' : 'Ruta, panel dereito',
  tabsLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Lapelas, panel esquerdo' : 'Lapelas, panel dereito',
  homeFolder: 'cartafol persoal',
  homeTitle: 'Cartafol persoal',
  favoriteAdd: 'Engadir aos favoritos',
  favoriteRemove: 'Retirar dos favoritos',
  newTab: 'Duplicar a lapela',
  closeTab: 'Pechar a lapela',
  tabMenu: {
    reload: 'Recargar',
    close: 'Pechar a lapela',
    moveToOther: (side: 'left' | 'right') =>
      side === 'left' ? 'Mover a lapela ao panel dereito' : 'Mover a lapela ao panel esquerdo',
    cloneToOther: (side: 'left' | 'right') =>
      side === 'left'
        ? 'Duplicar a lapela no panel dereito'
        : 'Duplicar a lapela no panel esquerdo',
    moveLeft: 'Mover a lapela á esquerda',
    moveRight: 'Mover a lapela á dereita',
    history: 'Historial',
  },
  tabDrag: {
    label: (copy: boolean, title: string, side: 'left' | 'right', position: number) =>
      `${copy ? 'Copiar' : 'Mover'} a lapela ${title} → ${side === 'left' ? 'esquerda' : 'dereita'}, posición ${position}`,
    noTarget: (title: string) => `Lapela ${title} – aquí non hai destino`,
    lastTab: (isMac: boolean) =>
      `A última lapela dun lado queda – ${isMac ? '⌥' : 'Ctrl'}: copiala`,
    full: 'Ese lado xa ten o máximo de lapelas',
    hint: (isMac: boolean) => `${isMac ? '⌥' : 'Ctrl'}: copiar · Esc: cancelar`,
  },
  splitter: 'Divisor dos paneis (dobre clic: 50 / 50)',
  dismiss: 'Pechar',
  missing: {
    volume: (name: string) => `A unidade «${name}» non está conectada.`,
    network:
      'Non se atopou o cartafol na unidade de rede; pode que só non estea dispoñible neste momento.',
    removeFavorite: 'Retirar dos favoritos',
    goTo: (name: string) => `Ir a «${name}»`,
    retry: 'Tentar de novo',
  },
  sessionLoadFailed: 'Non se puido cargar a sesión gardada.',
  sessionSaveFailed: 'Non se puido gardar a sesión:',
  folderMemoryBroken: (bad: string | null) =>
    bad
      ? `A memoria dos cartafoles (folder-memory.json) non era válida e conservouse como ${bad}; comeza baleira.`
      : 'A memoria dos cartafoles (folder-memory.json) non era válida; comeza baleira e non se garda nesta sesión.',
  folderMemoryUnreadable:
    'Non se puido ler a memoria dos cartafoles (folder-memory.json); non se garda nesta sesión.',
  folderMemorySaveFailed: 'Non se puido gardar a memoria dos cartafoles:',
  folderReplaced: (from: string, to: string) =>
    `O cartafol xa non existe: ${from} – no seu lugar móstrase ${to}.`,
  comingIn: (prompt: string) => `Chegará no prompt ${prompt}`,
  loading: 'Cargando…',
  slowFolder: 'O cartafol tarda en responder…',
  cancelLoading: 'Cancelar',
  cancelHint: 'Esc',
  openCancelled: 'Cancelouse a apertura do cartafol.',
  retry: 'Tentar de novo',
  refreshing: 'actualizando…',
  cachedAt: (at: Date) =>
    `datos das ${at.toLocaleTimeString(localeFor('gl'), { hour: '2-digit', minute: '2-digit' })} · comprobando…`,
  cachedTitle: (at: Date) =>
    `Móstrase desde a memoria (${at.toLocaleString(localeFor('gl'))}): o cartafol estase a ler de novo. Eliminar, mover e renomear agardan ata entón.`,
  cachedAnnounce: 'Móstrase desde a memoria, comprobando o cartafol.',
  unchecked: 'o cartafol aínda se está a comprobar: ténteo de novo nun momento',
  unreadable: (n: number) => (n === 1 ? '1 non se pode ler' : `${n} non se poden ler`),
  notWatched: (reason: string | null) =>
    reason === 'network'
      ? 'sen actualización automática (unidade de rede)'
      : 'sen actualización automática',
  slowWatched: 'actualización automática por consulta periódica',
  watchHint: 'Recargue coa acción Recargar (Ctrl+R / ⌘R)',
  calculating: (n: number) =>
    n === 1 ? 'Calculando o tamaño do cartafol…' : `Calculando o tamaño de ${n} cartafoles…`,
  hiddenMarked: (n: number) =>
    n === 1 ? '+1 marcada pero oculta polo filtro' : `+${n} marcadas pero ocultas polo filtro`,
  removing: 'Eliminando…',
  arriving: {
    row: 'Estase a descargar: aínda non é un ficheiro',
    processing: 'Descargado: estase a procesar…',
    of: (done: string, total: string) => `${done} de ${total}`,
    sofar: (done: string) => `${done} ata agora`,
  },
  runProgramTitle: 'Executar o programa?',
  runProgramMessage: 'Este ficheiro é un programa. Execúteo só se confía nel.',
  runProgramConfirm: 'Executar',
  pathInput: 'Ir á ruta',
  pathPlaceholder: 'Cartafol ou ficheiro; un ficheiro ábrese (Shift+Enter: só ir alí)',
  pathFieldHint:
    'Enter: ir ao cartafol; a ruta dun ficheiro tamén abre o ficheiro coma un dobre clic.\nShift+Enter: só ir alí, non se abre nada.\nEsc: cancelar.',
  enterPathHint: (shortcut: string) =>
    (shortcut
      ? `Prema para introducir unha ruta (${shortcut})`
      : 'Prema para introducir unha ruta') + ' – a ruta dun ficheiro abre o ficheiro',
  folderMenu: 'Cartafoles: persoal, unidades, lapelas do outro panel, favoritos, recentes',
  showHidden: 'Mostrar os ficheiros ocultos',
  filter: 'Filtro',
  filterPlaceholder: '*.txt -borrador',
  quickSearch: {
    label: 'Busca rápida',
    placeholder: 'Busca rápida…',
    prevMatch: 'Coincidencia anterior (↑)',
    nextMatch: 'Coincidencia seguinte (↓)',
    toggleFilter: (isMac: boolean) =>
      isMac ? 'Filtrar a vista (Ctrl+S / ⌘S)' : 'Filtrar a vista (Ctrl+S)',
    close: 'Pechar a busca rápida (Esc)',
    noMatch: 'Sen coincidencias',
    count: (current: number, total: number) => (current > 0 ? `${current} / ${total}` : `${total}`),
  },
  folderMenuFilter: 'Filtrar os cartafoles…',
  folderMenuNoMatch: 'Sen coincidencias',
  menuHome: 'Cartafol persoal',
  menuOtherTabs: (side: 'left' | 'right') =>
    side === 'left' ? 'Lapelas do panel esquerdo' : 'Lapelas do panel dereito',
  menuFavorites: 'Favoritos',
  menuRecent: 'Recentes',
  menuConnected: 'conectado',
  menuUnreachable: 'non accesible',
  menuEmpty: '(ningún)',
  emptyFolder: 'Este cartafol está baleiro.',
  noHits: '(Aínda) non hai resultados.',
  marked: 'marcada, ',
  lossyName: 'O nome contén caracteres non válidos: aínda non se pode navegar a el',
  columns: {
    name: 'Nome',
    ext: 'Ext.',
    size: 'Tamaño',
    modified: 'Modificación',
    folder: 'Cartafol',
    path: 'Ruta',
    group: 'Grupo',
    created: 'Creación',
    accessed: 'Acceso',
    attrs: 'Atrib.',
    type: 'Tipo',
  },
  types: { folder: 'Cartafol', link: 'Ligazón', file: 'Ficheiro' },
  bytesTitle: (marked: number, total: number) =>
    `${formatCount(marked)} / ${formatCount(total)} bytes`,
  status: {
    in: 'en',
    files: (n: number) => (n === 1 ? '1 ficheiro' : `${n} ficheiros`),
    folders: (n: number) => (n === 1 ? '1 cartafol' : `${n} cartafoles`),
  },
};
