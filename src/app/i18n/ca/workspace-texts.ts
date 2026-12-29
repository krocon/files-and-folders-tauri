import { localeFor, type PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { TEXTS_EN } from '../../features/workspace/texts';

export const workspace: PartialTranslation<typeof TEXTS_EN> = {
  sideName: (side: 'left' | 'right') => (side === 'left' ? 'Panell esquerre' : 'Panell dret'),
  pathLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Camí, panell esquerre' : 'Camí, panell dret',
  tabsLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Pestanyes, panell esquerre' : 'Pestanyes, panell dret',
  homeFolder: 'carpeta personal',
  homeTitle: 'Carpeta personal',
  favoriteAdd: 'Afegeix als preferits',
  favoriteRemove: 'Elimina dels preferits',
  newTab: 'Duplica la pestanya',
  closeTab: 'Tanca la pestanya',
  tabMenu: {
    reload: 'Recarrega',
    close: 'Tanca la pestanya',
    moveToOther: (side: 'left' | 'right') =>
      side === 'left' ? 'Mou la pestanya al panell dret' : 'Mou la pestanya al panell esquerre',
    cloneToOther: (side: 'left' | 'right') =>
      side === 'left'
        ? 'Duplica la pestanya al panell dret'
        : 'Duplica la pestanya al panell esquerre',
    moveLeft: 'Mou la pestanya a l’esquerra',
    moveRight: 'Mou la pestanya a la dreta',
    history: 'Historial',
  },
  tabDrag: {
    label: (copy: boolean, title: string, side: 'left' | 'right', position: number) =>
      `${copy ? 'Copia' : 'Mou'} la pestanya ${title} → ${side === 'left' ? 'esquerra' : 'dreta'}, posició ${position}`,
    noTarget: (title: string) => `Pestanya ${title} – aquí no hi ha cap destinació`,
    lastTab: (isMac: boolean) =>
      `L’última pestanya d’un costat s’hi queda – ${isMac ? '⌥' : 'Ctrl'}: copia-la`,
    full: 'Aquell costat ja té el màxim de pestanyes',
    hint: (isMac: boolean) => `${isMac ? '⌥' : 'Ctrl'}: copia · Esc: cancel·la`,
  },
  splitter: 'Divisor dels panells (doble clic: 50 / 50)',
  dismiss: 'Amaga',
  missing: {
    volume: (name: string) => `La unitat «${name}» no està connectada.`,
    network:
      'No s’ha trobat la carpeta a la unitat de xarxa; potser només no està disponible ara mateix.',
    removeFavorite: 'Elimina dels preferits',
    goTo: (name: string) => `Ves a «${name}»`,
    retry: 'Torna-ho a provar',
  },
  sessionLoadFailed: 'No s’ha pogut carregar la sessió desada.',
  sessionSaveFailed: 'No s’ha pogut desar la sessió:',
  folderMemoryBroken: (bad: string | null) =>
    bad
      ? `La memòria de carpetes (folder-memory.json) no era vàlida i s’ha conservat com a ${bad}; comença buida.`
      : 'La memòria de carpetes (folder-memory.json) no era vàlida; comença buida i no es desa en aquesta sessió.',
  folderMemoryUnreadable:
    'No s’ha pogut llegir la memòria de carpetes (folder-memory.json); no es desa en aquesta sessió.',
  folderMemorySaveFailed: 'No s’ha pogut desar la memòria de carpetes:',
  folderReplaced: (from: string, to: string) =>
    `La carpeta ja no existeix: ${from} – es mostra ${to} en lloc seu.`,
  comingIn: (prompt: string) => `Arribarà amb el prompt ${prompt}`,
  loading: 'S’està carregant…',
  slowFolder: 'La carpeta triga a respondre…',
  cancelLoading: 'Cancel·la',
  cancelHint: 'Esc',
  openCancelled: 'S’ha cancel·lat l’obertura de la carpeta.',
  retry: 'Torna-ho a provar',
  refreshing: 's’està actualitzant…',
  cachedAt: (at: Date) =>
    `dades de: ${at.toLocaleTimeString(localeFor('ca'), { hour: '2-digit', minute: '2-digit' })} · s’està comprovant…`,
  cachedTitle: (at: Date) =>
    `Es mostra des de la memòria (${at.toLocaleString(localeFor('ca'))}): la carpeta s’està tornant a llegir. Suprimir, moure i canviar el nom esperen fins llavors.`,
  cachedAnnounce: 'Es mostra des de la memòria, s’està comprovant la carpeta.',
  unchecked: 'encara s’està comprovant la carpeta: torneu-ho a provar d’aquí a un moment',
  unreadable: (n: number) => (n === 1 ? '1 no llegible' : `${n} no llegibles`),
  notWatched: (reason: string | null) =>
    reason === 'network'
      ? 'sense actualització automàtica (unitat de xarxa)'
      : 'sense actualització automàtica',
  slowWatched: 'actualització automàtica amb consultes periòdiques',
  watchHint: 'Actualitzeu-la amb l’acció Recarrega (Ctrl+R / ⌘R)',
  calculating: (n: number) =>
    n === 1
      ? 'S’està calculant la mida de la carpeta…'
      : `S’estan calculant les mides de ${n} carpetes…`,
  hiddenMarked: (n: number) =>
    n === 1 ? '+1 marcat, però amagat pel filtre' : `+${n} marcats, però amagats pel filtre`,
  removing: 'S’està suprimint…',
  arriving: {
    row: 'S’està baixant – encara no és un fitxer',
    processing: 'Baixat – s’està processant…',
    of: (done: string, total: string) => `${done} de ${total}`,
    sofar: (done: string) => `${done} fins ara`,
  },
  runProgramTitle: 'Voleu executar el programa?',
  runProgramMessage: 'Aquest fitxer és un programa. Executeu-lo només si hi confieu.',
  runProgramConfirm: 'Executa',
  pathInput: 'Ves al camí',
  pathPlaceholder: 'Carpeta o fitxer – un fitxer s’obre (Shift+Enter: només hi va)',
  pathFieldHint:
    'Enter: va a la carpeta; amb el camí d’un fitxer, també obre el fitxer com un doble clic.\nShift+Enter: només hi va, no s’obre res.\nEsc: cancel·la.',
  enterPathHint: (shortcut: string) =>
    (shortcut
      ? `Feu clic per a introduir un camí (${shortcut})`
      : 'Feu clic per a introduir un camí') + ' – el camí d’un fitxer obre el fitxer',
  folderMenu: 'Carpetes: personal, unitats, pestanyes de l’altre panell, preferits, recents',
  showHidden: 'Mostra els fitxers ocults',
  filter: 'Filtre',
  filterPlaceholder: '*.txt -esborrany',
  quickSearch: {
    label: 'Cerca ràpida',
    placeholder: 'Cerca ràpida…',
    prevMatch: 'Coincidència anterior (↑)',
    nextMatch: 'Coincidència següent (↓)',
    toggleFilter: (isMac: boolean) =>
      isMac ? 'Filtra la vista (Ctrl+S / ⌘S)' : 'Filtra la vista (Ctrl+S)',
    close: 'Tanca la cerca ràpida (Esc)',
    noMatch: 'Cap coincidència',
    count: (current: number, total: number) => (current > 0 ? `${current} / ${total}` : `${total}`),
  },
  folderMenuFilter: 'Filtra les carpetes…',
  folderMenuNoMatch: 'Cap coincidència',
  menuHome: 'Carpeta personal',
  menuOtherTabs: (side: 'left' | 'right') =>
    side === 'left' ? 'Pestanyes del panell esquerre' : 'Pestanyes del panell dret',
  menuFavorites: 'Preferits',
  menuRecent: 'Recents',
  menuConnected: 'connectat',
  menuUnreachable: 'no accessible',
  menuEmpty: '(cap)',
  emptyFolder: 'Aquesta carpeta és buida.',
  noHits: 'No hi ha cap resultat (encara).',
  marked: 'marcat, ',
  lossyName: 'El nom conté caràcters no vàlids – encara no s’hi pot navegar',
  columns: {
    name: 'Nom',
    ext: 'Ext',
    size: 'Mida',
    modified: 'Modificació',
    folder: 'Carpeta',
    path: 'Camí',
    group: 'Grup',
    created: 'Creació',
    accessed: 'Accés',
    attrs: 'Atr',
    type: 'Tipus',
  },
  types: { folder: 'Carpeta', link: 'Enllaç', file: 'Fitxer' },
  bytesTitle: (marked: number, total: number) =>
    `${formatCount(marked)} / ${formatCount(total)} bytes`,
  status: {
    in: 'en',
    files: (n: number) => (n === 1 ? '1 fitxer' : `${n} fitxers`),
    folders: (n: number) => (n === 1 ? '1 carpeta' : `${n} carpetes`),
  },
};
