import { localeFor, type PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { TEXTS_EN } from '../../features/workspace/texts';

/**
 * User-facing texts of the window skeleton, kept in one place so that prompt
 * 015 (i18n) can translate them.
 */
export const workspace: PartialTranslation<typeof TEXTS_EN> = {
  sideName: (side: 'left' | 'right') => (side === 'left' ? 'Lénks Säit' : 'Riets Säit'),
  pathLabel: (side: 'left' | 'right') => (side === 'left' ? 'Pad, lénks Säit' : 'Pad, riets Säit'),
  tabsLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Tabs, lénks Säit' : 'Tabs, riets Säit',
  homeFolder: 'Home-Dossier',
  homeTitle: 'Home',
  favoriteAdd: 'Bei d’Favoritten dobäisetzen',
  favoriteRemove: 'Aus de Favoritten ewechhuelen',
  newTab: 'Tab duplizéieren',
  closeTab: 'Tab zoumaachen',
  tabMenu: {
    reload: 'Nei lueden',
    close: 'Tab zoumaachen',
    moveToOther: (side: 'left' | 'right') =>
      side === 'left' ? 'Tab op déi riets Säit réckelen' : 'Tab op déi lénks Säit réckelen',
    cloneToOther: (side: 'left' | 'right') =>
      side === 'left'
        ? 'Tab fir déi riets Säit duplizéieren'
        : 'Tab fir déi lénks Säit duplizéieren',
    moveLeft: 'Tab no lénks réckelen',
    moveRight: 'Tab no riets réckelen',
    history: 'Verlaf',
  },
  /** Dragging tabs (design 031 E2–E4). */
  tabDrag: {
    label: (copy: boolean, title: string, side: 'left' | 'right', position: number) =>
      `Tab ${copy ? 'kopéieren' : 'réckelen'}: ${title} → ${side === 'left' ? 'lénks' : 'riets'}, Positioun ${position}`,
    noTarget: (title: string) => `Tab ${title} – hei ass keen Zil`,
    lastTab: (isMac: boolean) =>
      `De leschten Tab vun enger Säit bleift – ${isMac ? '⌥' : 'Ctrl'}: kopéieren`,
    full: 'Déi Säit huet schonn d’Maximum un Tabs',
    hint: (isMac: boolean) => `${isMac ? '⌥' : 'Ctrl'}: kopéieren · Esc: ofbriechen`,
  },
  splitter: 'Trennbalken tëscht de Säiten (Duebelklick: 50 / 50)',
  dismiss: 'Verstoppen',
  /** A folder that is not there (a favourite, a recent folder): ways out in the error banner. */
  missing: {
    volume: (name: string) => `D’Lafwierk „${name}“ ass net ugeschloss.`,
    network:
      'Den Dossier gouf um Netzlafwierk net fonnt – vläicht ass en nëmmen elo grad net disponibel.',
    removeFavorite: 'Aus de Favoritten ewechhuelen',
    goTo: (name: string) => `Op „${name}“ goen`,
    retry: 'Nach eng Kéier probéieren',
  },
  sessionLoadFailed: 'Déi gespäichert Sessioun konnt net geluede ginn.',
  sessionSaveFailed: 'D’Sessioun konnt net gespäichert ginn:',
  /** Design 027: `folder-memory.json`. */
  folderMemoryBroken: (bad: string | null) =>
    bad
      ? `De Verlaf vun den Dossieren (folder-memory.json) war net valabel a gouf als ${bad} behalen; e fänkt eidel un.`
      : 'De Verlaf vun den Dossieren (folder-memory.json) war net valabel; e fänkt eidel un a gëtt an dëser Sessioun net gespäichert.',
  folderMemoryUnreadable:
    'De Verlaf vun den Dossieren (folder-memory.json) konnt net gelies ginn; e gëtt an dëser Sessioun net gespäichert.',
  folderMemorySaveFailed: 'De Verlaf vun den Dossiere konnt net gespäichert ginn:',
  folderReplaced: (from: string, to: string) =>
    `Den Dossier existéiert net méi: ${from} – amplaz gëtt ${to} gewisen.`,
  comingIn: (prompt: string) => `Kënnt mam Prompt ${prompt}`,
  loading: 'Gëtt gelueden…',
  /** Design 029 E4/E5: a folder that is slow to open. */
  slowFolder: 'Den Dossier äntwert lues…',
  cancelLoading: 'Ofbriechen',
  cancelHint: 'Esc',
  openCancelled: 'D’Opmaache vum Dossier gouf ofgebrach.',
  retry: 'Nach eng Kéier probéieren',
  refreshing: 'gëtt aktualiséiert…',
  /** Design 030 E3/E4: a listing from the cache, not checked yet. */
  cachedAt: (at: Date) =>
    `Stand ${at.toLocaleTimeString(localeFor('lb'), { hour: '2-digit', minute: '2-digit' })} · gëtt kontrolléiert…`,
  cachedTitle: (at: Date) =>
    `Aus dem Aarbechtsspäicher gewisen (${at.toLocaleString(localeFor('lb'))}) – den Dossier gëtt nei gelies. Läschen, Réckelen an Ëmbenenne waarden esou laang.`,
  cachedAnnounce: 'Aus dem Aarbechtsspäicher gewisen, den Dossier gëtt kontrolléiert.',
  unchecked: 'den Dossier gëtt nach kontrolléiert – probéiert et an engem Moment nach eng Kéier',
  unreadable: (n: number) => `${n} net liesbar`,
  /** Folder watching (design 012 E2). */
  notWatched: (reason: string | null) =>
    reason === 'network'
      ? 'gëtt net automatesch aktualiséiert (Netzlafwierk)'
      : 'gëtt net automatesch aktualiséiert',
  slowWatched: 'automatesch Aktualiséierung duerch reegelméissegt Nokucken',
  watchHint: 'Mat der Aktioun „Nei lueden“ aktualiséieren (Ctrl+R / ⌘R)',
  calculating: (n: number) =>
    n === 1
      ? 'D’Gréisst vum Dossier gëtt ausgerechent…'
      : `D’Gréisst vun ${n} Dossiere gëtt ausgerechent…`,
  hiddenMarked: (n: number) => `+${n} markéiert, awer erausgefiltert`,
  removing: 'Gëtt ewechgeholl…',
  /** The row of a file a download is writing (setting `view.downloadRows`). */
  arriving: {
    row: 'Gëtt erofgelueden – nach kee Fichier',
    processing: 'Erofgelueden – gëtt verschafft…',
    of: (done: string, total: string) => `${done} vun ${total}`,
    sofar: (done: string) => `${done} bis elo`,
  },
  runProgramTitle: 'Programm ausféieren?',
  runProgramMessage: 'Dëse Fichier ass e Programm. Féiert en nëmmen aus, wann Dir em vertraut.',
  runProgramConfirm: 'Ausféieren',
  pathInput: 'Op e Pad goen',
  /** Tooltip of the breadcrumbs' free area (053). */
  /** Placeholder of the path field (079): what Enter does with a file path. */
  pathPlaceholder:
    'Dossier oder Fichier – e Fichier gëtt opgemaach (Shift+Enter: nëmmen dohinner goen)',
  /** Tooltip of the path field (079). */
  pathFieldHint:
    'Enter: an den Dossier goen; bei engem Pad vun engem Fichier gëtt de Fichier och opgemaach, wéi beim Duebelklick.\nShift+Enter: nëmmen dohinner goen, näischt gëtt opgemaach.\nEsc: ofbriechen.',
  enterPathHint: (shortcut: string) =>
    (shortcut ? `Klickt, fir e Pad anzeginn (${shortcut})` : 'Klickt, fir e Pad anzeginn') +
    ' – de Pad vun engem Fichier mécht de Fichier op',
  folderMenu: 'Dossieren: Home, Lafwierker, Tabs vun der anerer Säit, Favoritten, zulescht benotzt',
  showHidden: 'Verstoppt Fichiere weisen',
  filter: 'Filter',
  filterPlaceholder: '*.txt -draft',
  /** Total Commander-style Quick Search bar at the bottom of the file list. */
  quickSearch: {
    label: 'Schnellsich',
    placeholder: 'Schnellsich…',
    prevMatch: 'Viregen Treffer (↑)',
    nextMatch: 'Nächsten Treffer (↓)',
    toggleFilter: (isMac: boolean) =>
      isMac ? 'Usiicht filteren (Ctrl+S / ⌘S)' : 'Usiicht filteren (Ctrl+S)',
    close: 'Schnellsich zoumaachen (Esc)',
    noMatch: 'Keen Treffer',
    count: (current: number, total: number) => (current > 0 ? `${current} / ${total}` : `${total}`),
  },
  folderMenuFilter: 'Dossiere filteren…',
  folderMenuNoMatch: 'Keng Treffer',
  menuHome: 'Home',
  menuOtherTabs: (side: 'left' | 'right') =>
    side === 'left' ? 'Tabs vun der lénkser Säit' : 'Tabs vun der rietser Säit',
  menuFavorites: 'Favoritten',
  menuRecent: 'Zulescht benotzt',
  menuConnected: 'verbonnen',
  menuUnreachable: 'net z’erreechen',
  menuEmpty: '(keng)',
  emptyFolder: 'Dësen Dossier ass eidel.',
  noHits: '(Nach) keng Treffer.',
  /** Screen-reader prefix of a marked row. */
  marked: 'markéiert, ',
  lossyName:
    'Den Numm enthält net valabel Zeechen – Navigatioun dohinner gëtt nach net ënnerstëtzt',
  columns: {
    name: 'Numm',
    ext: 'Ext.',
    size: 'Gréisst',
    modified: 'Geännert',
    folder: 'Dossier',
    path: 'Pad',
    group: 'Grupp',
    created: 'Ugeluecht',
    accessed: 'Zougrëff',
    attrs: 'Attr.',
    type: 'Typ',
  },
  /** The "Type" column (design 041 E2). */
  types: { folder: 'Dossier', link: 'Link', file: 'Fichier' },
  bytesTitle: (marked: number, total: number) =>
    `${formatCount(marked)} / ${formatCount(total)} Bytes`,
  status: {
    in: 'an',
    files: (n: number) => (n === 1 ? '1 Fichier' : `${n} Fichieren`),
    folders: (n: number) => (n === 1 ? '1 Dossier' : `${n} Dossieren`),
  },
};
