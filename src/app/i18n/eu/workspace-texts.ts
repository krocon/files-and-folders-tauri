import { localeFor, type PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { TEXTS_EN } from '../../features/workspace/texts';

export const workspace: PartialTranslation<typeof TEXTS_EN> = {
  sideName: (side: 'left' | 'right') => (side === 'left' ? 'Ezkerreko panela' : 'Eskuineko panela'),
  pathLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Bide-izena, ezkerreko panela' : 'Bide-izena, eskuineko panela',
  tabsLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Fitxak, ezkerreko panela' : 'Fitxak, eskuineko panela',
  homeFolder: 'karpeta nagusia',
  homeTitle: 'Karpeta nagusia',
  favoriteAdd: 'Gehitu gogokoetara',
  favoriteRemove: 'Kendu gogokoetatik',
  newTab: 'Bikoiztu fitxa',
  closeTab: 'Itxi fitxa',
  tabMenu: {
    reload: 'Birkargatu',
    close: 'Itxi fitxa',
    moveToOther: (side: 'left' | 'right') =>
      side === 'left' ? 'Eraman fitxa eskuineko panelera' : 'Eraman fitxa ezkerreko panelera',
    cloneToOther: (side: 'left' | 'right') =>
      side === 'left' ? 'Bikoiztu fitxa eskuineko panelean' : 'Bikoiztu fitxa ezkerreko panelean',
    moveLeft: 'Eraman fitxa ezkerrera',
    moveRight: 'Eraman fitxa eskuinera',
    history: 'Historia',
  },
  /** Dragging tabs (design 031 E2–E4). */
  tabDrag: {
    label: (copy: boolean, title: string, side: 'left' | 'right', position: number) =>
      `${copy ? 'Kopiatu' : 'Eraman'} fitxa: ${title} → ${side === 'left' ? 'ezkerra' : 'eskuina'}, posizioa: ${position}`,
    noTarget: (title: string) => `Fitxa: ${title} – hemen ez dago helbururik`,
    lastTab: (isMac: boolean) =>
      `Alde bateko azken fitxa geratu egiten da – ${isMac ? '⌥' : 'Ctrl'}: kopiatu`,
    full: 'Alde horrek badu dagoeneko gehieneko fitxa kopurua',
    hint: (isMac: boolean) => `${isMac ? '⌥' : 'Ctrl'}: kopiatu · Esc: utzi`,
  },
  splitter: 'Panelen bereizlea (klik bikoitza: 50 / 50)',
  dismiss: 'Baztertu',
  /** A folder that is not there (a favourite, a recent folder): ways out in the error banner. */
  missing: {
    volume: (name: string) => `“${name}” unitatea ez dago konektatuta.`,
    network:
      'Ez da karpeta aurkitu sareko unitatean – baliteke une honetan bakarrik ez egotea erabilgarri.',
    removeFavorite: 'Kendu gogokoetatik',
    goTo: (name: string) => `Joan hona: “${name}”`,
    retry: 'Saiatu berriro',
  },
  sessionLoadFailed: 'Ezin izan da gordetako saioa kargatu.',
  sessionSaveFailed: 'Ezin izan da saioa gorde:',
  /** Design 027: `folder-memory.json`. */
  folderMemoryBroken: (bad: string | null) =>
    bad
      ? `Karpeten memoria (folder-memory.json) baliogabea zen eta izen honekin gorde da: ${bad}; hutsik hasten da.`
      : 'Karpeten memoria (folder-memory.json) baliogabea zen; hutsik hasten da eta ez da saio honetan gordeko.',
  folderMemoryUnreadable:
    'Ezin izan da karpeten memoria (folder-memory.json) irakurri; ez da saio honetan gordeko.',
  folderMemorySaveFailed: 'Ezin izan da karpeten memoria gorde:',
  folderReplaced: (from: string, to: string) =>
    `Karpeta ez da jada existitzen: ${from} – horren ordez hau erakusten da: ${to}.`,
  comingIn: (prompt: string) => `Geroago iritsiko da (prompt: ${prompt})`,
  loading: 'Kargatzen…',
  /** Design 029 E4/E5: a folder that is slow to open. */
  slowFolder: 'Karpetak motel erantzuten du…',
  cancelLoading: 'Utzi',
  cancelHint: 'Esc',
  openCancelled: 'Karpeta irekitzea bertan behera utzi da.',
  retry: 'Saiatu berriro',
  refreshing: 'freskatzen…',
  /** Design 030 E3/E4: a listing from the cache, not checked yet. */
  cachedAt: (at: Date) =>
    `azken irakurketa: ${at.toLocaleTimeString(localeFor('eu'), { hour: '2-digit', minute: '2-digit' })} · egiaztatzen…`,
  cachedTitle: (at: Date) =>
    `Memoriatik erakutsita (${at.toLocaleString(localeFor('eu'))}) – karpeta berriro irakurtzen ari da. Ezabatzeak, eramateak eta berrizendatzeak ordura arte itxaroten dute.`,
  cachedAnnounce: 'Memoriatik erakutsita, karpeta egiaztatzen.',
  unchecked: 'karpeta oraindik egiaztatzen ari da – saiatu berriro une bat barru',
  unreadable: (n: number) => `irakurri ezin direnak: ${n}`,
  /** Folder watching (design 012 E2). */
  notWatched: (reason: string | null) =>
    reason === 'network'
      ? 'ez da automatikoki freskatzen (sareko unitatea)'
      : 'ez da automatikoki freskatzen',
  slowWatched: 'freskatze automatikoa galdeketa bidez',
  watchHint: 'Erabili Birkargatu ekintza (Ctrl+R / ⌘R)',
  calculating: (n: number) =>
    n === 1 ? 'Karpetaren tamaina kalkulatzen…' : `${n} karpetaren tamainak kalkulatzen…`,
  hiddenMarked: (n: number) => `+${n} markatuta, baina iragazkiak ezkutatuta`,
  removing: 'Kentzen…',
  /** The row of a file a download is writing (setting `view.downloadRows`). */
  arriving: {
    row: 'Deskargatzen – oraindik ez da fitxategi bat',
    processing: 'Deskargatuta – prozesatzen…',
    of: (done: string, total: string) => `${done} / ${total}`,
    sofar: (done: string) => `${done} orain arte`,
  },
  runProgramTitle: 'Programa exekutatu?',
  runProgramMessage: 'Fitxategi hau programa bat da. Exekutatu bakarrik fidatzen bazara.',
  runProgramConfirm: 'Exekutatu',
  pathInput: 'Joan bide-izenera',
  /** Placeholder of the path field (079): what Enter does with a file path. */
  pathPlaceholder:
    'Karpeta edo fitxategia – fitxategia ireki egiten da (Shift+Enter: joan bakarrik)',
  /** Tooltip of the path field (079). */
  pathFieldHint:
    'Enter: joan karpetara; fitxategi baten bide-izenak fitxategia ere irekitzen du, klik bikoitz batek bezala.\nShift+Enter: joan bakarrik, ez da ezer irekitzen.\nEsc: utzi.',
  enterPathHint: (shortcut: string) =>
    (shortcut
      ? `Egin klik bide-izen bat idazteko (${shortcut})`
      : 'Egin klik bide-izen bat idazteko') +
    ' – fitxategi baten bide-izenak fitxategia irekitzen du',
  folderMenu: 'Karpetak: karpeta nagusia, unitateak, beste paneleko fitxak, gogokoak, azkenak',
  showHidden: 'Erakutsi ezkutuko fitxategiak',
  filter: 'Iragazkia',
  filterPlaceholder: '*.txt -draft',
  /** Total Commander-style Quick Search bar at the bottom of the file list. */
  quickSearch: {
    label: 'Bilaketa bizkorra',
    placeholder: 'Bilaketa bizkorra…',
    prevMatch: 'Aurreko emaitza (↑)',
    nextMatch: 'Hurrengo emaitza (↓)',
    toggleFilter: (isMac: boolean) =>
      isMac ? 'Iragazi ikuspegia (Ctrl+S / ⌘S)' : 'Iragazi ikuspegia (Ctrl+S)',
    close: 'Itxi bilaketa bizkorra (Esc)',
    noMatch: 'Emaitzarik ez',
    count: (current: number, total: number) => (current > 0 ? `${current} / ${total}` : `${total}`),
  },
  folderMenuFilter: 'Iragazi karpetak…',
  folderMenuNoMatch: 'Emaitzarik ez',
  menuHome: 'Karpeta nagusia',
  menuOtherTabs: (side: 'left' | 'right') =>
    side === 'left' ? 'Ezkerreko paneleko fitxak' : 'Eskuineko paneleko fitxak',
  menuFavorites: 'Gogokoak',
  menuRecent: 'Azkenak',
  menuConnected: 'konektatuta',
  menuUnreachable: 'ezin da iritsi',
  menuEmpty: '(bat ere ez)',
  emptyFolder: 'Karpeta hau hutsik dago.',
  noHits: 'Ez dago emaitzarik (oraindik).',
  /** Screen-reader prefix of a marked row. */
  marked: 'markatuta, ',
  lossyName: 'Izenak karaktere baliogabeak ditu – nabigazioa ez da oraindik onartzen',
  columns: {
    name: 'Izena',
    ext: 'Luz.',
    size: 'Tamaina',
    modified: 'Aldatua',
    folder: 'Karpeta',
    path: 'Bide-izena',
    group: 'Taldea',
    created: 'Sortua',
    accessed: 'Atzitua',
    attrs: 'Atrib.',
    type: 'Mota',
  },
  /** The "Type" column (design 041 E2). */
  types: { folder: 'Karpeta', link: 'Esteka', file: 'Fitxategia' },
  bytesTitle: (marked: number, total: number) =>
    `${formatCount(marked)} / ${formatCount(total)} byte`,
  status: {
    in: '·',
    files: (n: number) => (n === 1 ? 'fitxategi 1' : `${n} fitxategi`),
    folders: (n: number) => (n === 1 ? 'karpeta 1' : `${n} karpeta`),
  },
};
