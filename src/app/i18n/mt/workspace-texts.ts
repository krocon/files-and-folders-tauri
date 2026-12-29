import { localeFor, type PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { TEXTS_EN } from '../../features/workspace/texts';
import { counted, files, folders } from './words';

const folderSizes = counted('daqs ta’ folder', 'daqsijiet ta’ folders');

export const workspace: PartialTranslation<typeof TEXTS_EN> = {
  sideName: (side: 'left' | 'right') =>
    side === 'left' ? 'Pannell tax-xellug' : 'Pannell tal-lemin',
  pathLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Mogħdija, pannell tax-xellug' : 'Mogħdija, pannell tal-lemin',
  tabsLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Tabs, pannell tax-xellug' : 'Tabs, pannell tal-lemin',
  homeFolder: 'folder personali',
  homeTitle: 'Folder personali',
  favoriteAdd: 'Żid mal-favoriti',
  favoriteRemove: 'Neħħi mill-favoriti',
  newTab: 'Idduplika t-tab',
  closeTab: 'Agħlaq it-tab',
  tabMenu: {
    reload: 'Erġa’ għabbi',
    close: 'Agħlaq it-tab',
    moveToOther: (side: 'left' | 'right') =>
      side === 'left' ? 'Mexxi t-tab fil-pannell tal-lemin' : 'Mexxi t-tab fil-pannell tax-xellug',
    cloneToOther: (side: 'left' | 'right') =>
      side === 'left'
        ? 'Idduplika t-tab fil-pannell tal-lemin'
        : 'Idduplika t-tab fil-pannell tax-xellug',
    moveLeft: 'Mexxi t-tab lejn ix-xellug',
    moveRight: 'Mexxi t-tab lejn il-lemin',
    history: 'Storja',
  },
  tabDrag: {
    label: (copy: boolean, title: string, side: 'left' | 'right', position: number) =>
      `${copy ? 'Ikkopja' : 'Mexxi'} t-tab ${title} → ${side === 'left' ? 'xellug' : 'lemin'}, pożizzjoni ${position}`,
    noTarget: (title: string) => `Tab ${title} – l-ebda destinazzjoni hawn`,
    lastTab: (isMac: boolean) => `L-aħħar tab ta’ naħa tibqa’ – ${isMac ? '⌥' : 'Ctrl'}: ikkopjaha`,
    full: 'Dik in-naħa diġà għandha l-għadd massimu ta’ tabs',
    hint: (isMac: boolean) => `${isMac ? '⌥' : 'Ctrl'}: ikkopja · Esc: ikkanċella`,
  },
  splitter: 'Separatur tal-pannelli (klikk doppju: 50 / 50)',
  dismiss: 'Warrab',
  missing: {
    volume: (name: string) => `Id-drive “${name}” mhuwiex konness.`,
    network:
      'Il-folder ma nstabx fuq id-drive tan-netwerk – jista’ jkun li bħalissa biss mhux disponibbli.',
    removeFavorite: 'Neħħi mill-favoriti',
    goTo: (name: string) => `Mur fi “${name}”`,
    retry: 'Erġa’ pprova',
  },
  sessionLoadFailed: 'Is-sessjoni ssejvjata ma setgħetx titgħabba.',
  sessionSaveFailed: 'Is-sessjoni ma setgħetx tiġi ssejvjata:',
  folderMemoryBroken: (bad: string | null) =>
    bad
      ? `Il-memorja tal-folders (folder-memory.json) ma kinitx valida u nżammet bħala ${bad}; tibda vojta.`
      : 'Il-memorja tal-folders (folder-memory.json) ma kinitx valida; tibda vojta u ma tiġix issejvjata f’din is-sessjoni.',
  folderMemoryUnreadable:
    'Il-memorja tal-folders (folder-memory.json) ma setgħetx tinqara; ma tiġix issejvjata f’din is-sessjoni.',
  folderMemorySaveFailed: 'Il-memorja tal-folders ma setgħetx tiġi ssejvjata:',
  folderReplaced: (from: string, to: string) =>
    `Il-folder m’għadux jeżisti: ${from} – minflok qed jintwera ${to}.`,
  comingIn: (prompt: string) => `Ġej fil-prompt ${prompt}`,
  loading: 'Qed jitgħabba…',
  slowFolder: 'Il-folder qed idum biex jirrispondi…',
  cancelLoading: 'Ikkanċella',
  cancelHint: 'Esc',
  openCancelled: 'Il-ftuħ tal-folder ġie kkanċellat.',
  retry: 'Erġa’ pprova',
  refreshing: 'qed jiġi aġġornat…',
  cachedAt: (at: Date) =>
    `stat ta’ ${at.toLocaleTimeString(localeFor('mt'), { hour: '2-digit', minute: '2-digit' })} · qed jiċċekkja…`,
  cachedTitle: (at: Date) =>
    `Muri mill-memorja (${at.toLocaleString(localeFor('mt'))}) – il-folder qed jerġa’ jinqara. It-tħassir, it-trasferiment u l-bdil tal-isem jistennew sa dak il-ħin.`,
  cachedAnnounce: 'Muri mill-memorja, il-folder qed jiġi ċċekkjat.',
  unchecked: 'il-folder għadu qed jiġi ċċekkjat – erġa’ pprova ftit ieħor',
  unreadable: (n: number) => (n === 1 ? '1 ma jinqarax' : `${n} ma jinqrawx`),
  notWatched: (reason: string | null) =>
    reason === 'network'
      ? 'ma jiġix aġġornat awtomatikament (drive tan-netwerk)'
      : 'ma jiġix aġġornat awtomatikament',
  slowWatched: 'aġġornament awtomatiku b’polling',
  watchHint: 'Erġa’ għabbi bl-azzjoni Erġa’ għabbi (Ctrl+R / ⌘R)',
  calculating: (n: number) =>
    n === 1 ? 'Qed jikkalkula d-daqs tal-folder…' : `Qed jikkalkula ${folderSizes(n)}…`,
  hiddenMarked: (n: number) =>
    n === 1 ? '+1 immarkat iżda moħbi mill-filtru' : `+${n} immarkati iżda moħbija mill-filtru`,
  removing: 'Qed jitneħħa…',
  arriving: {
    row: 'Qed jitniżżel – għadu mhux fajl',
    processing: 'Imniżżel – qed jiġi pproċessat…',
    of: (done: string, total: string) => `${done} minn ${total}`,
    sofar: (done: string) => `${done} s’issa`,
  },
  runProgramTitle: 'Tħaddem il-programm?',
  runProgramMessage: 'Dan il-fajl huwa programm. Ħaddmu biss jekk tafdah.',
  runProgramConfirm: 'Ħaddem',
  pathInput: 'Mur f’mogħdija',
  pathPlaceholder: 'Folder jew fajl – fajl jinfetaħ (Shift+Enter: mur hemm biss)',
  pathFieldHint:
    'Enter: mur fil-folder; mogħdija ta’ fajl tiftaħ ukoll il-fajl bħal klikk doppju.\nShift+Enter: mur hemm biss, ma jinfetaħ xejn.\nEsc: ikkanċella.',
  enterPathHint: (shortcut: string) =>
    (shortcut
      ? `Ikklikkja biex iddaħħal mogħdija (${shortcut})`
      : 'Ikklikkja biex iddaħħal mogħdija') + ' – mogħdija ta’ fajl tiftaħ il-fajl',
  folderMenu: 'Folders: personali, drives, tabs tal-pannell l-ieħor, favoriti, riċenti',
  showHidden: 'Uri l-fajls moħbija',
  filter: 'Filtru',
  filterPlaceholder: '*.txt -draft',
  quickSearch: {
    label: 'Tiftix rapidu',
    placeholder: 'Tiftix rapidu…',
    prevMatch: 'Riżultat preċedenti (↑)',
    nextMatch: 'Riżultat li jmiss (↓)',
    toggleFilter: (isMac: boolean) =>
      isMac ? 'Iffiltra d-dehra (Ctrl+S / ⌘S)' : 'Iffiltra d-dehra (Ctrl+S)',
    close: 'Agħlaq it-tiftix rapidu (Esc)',
    noMatch: 'L-ebda riżultat',
    count: (current: number, total: number) => (current > 0 ? `${current} / ${total}` : `${total}`),
  },
  folderMenuFilter: 'Iffiltra l-folders…',
  folderMenuNoMatch: 'L-ebda riżultat',
  menuHome: 'Folder personali',
  menuOtherTabs: (side: 'left' | 'right') =>
    side === 'left' ? 'Tabs tal-pannell tax-xellug' : 'Tabs tal-pannell tal-lemin',
  menuFavorites: 'Favoriti',
  menuRecent: 'Riċenti',
  menuConnected: 'konness',
  menuUnreachable: 'ma jistax jintlaħaq',
  menuEmpty: '(xejn)',
  emptyFolder: 'Dan il-folder huwa vojt.',
  noHits: '(Għad) m’hemmx riżultati.',
  marked: 'immarkat, ',
  lossyName: 'L-isem fih karattri mhux validi – in-navigazzjoni għadha mhux appoġġjata',
  columns: {
    name: 'Isem',
    ext: 'Est',
    size: 'Daqs',
    modified: 'Immodifikat',
    folder: 'Folder',
    path: 'Mogħdija',
    group: 'Grupp',
    created: 'Maħluq',
    accessed: 'Aċċessat',
    attrs: 'Attr',
    type: 'Tip',
  },
  types: { folder: 'Folder', link: 'Link', file: 'Fajl' },
  bytesTitle: (marked: number, total: number) =>
    `${formatCount(marked)} / ${formatCount(total)} bytes`,
  status: {
    in: 'fi',
    files: (n: number) => files(n),
    folders: (n: number) => folders(n),
  },
};
