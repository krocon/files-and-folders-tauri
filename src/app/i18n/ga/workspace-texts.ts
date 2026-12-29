import { localeFor, type PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { TEXTS_EN } from '../../features/workspace/texts';
import { bytes, dirs, files } from './words';

export const workspace: PartialTranslation<typeof TEXTS_EN> = {
  sideName: (side: 'left' | 'right') => (side === 'left' ? 'Painéal clé' : 'Painéal deas'),
  pathLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Conair, painéal clé' : 'Conair, painéal deas',
  tabsLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Cluaisíní, painéal clé' : 'Cluaisíní, painéal deas',
  homeFolder: 'fillteán baile',
  homeTitle: 'Baile',
  favoriteAdd: 'Cuir leis na ceanáin',
  favoriteRemove: 'Bain de na ceanáin',
  newTab: 'Clónáil an cluaisín',
  closeTab: 'Dún an cluaisín',
  tabMenu: {
    reload: 'Athlódáil',
    close: 'Dún an cluaisín',
    moveToOther: (side: 'left' | 'right') =>
      side === 'left'
        ? 'Bog an cluaisín go dtí an painéal deas'
        : 'Bog an cluaisín go dtí an painéal clé',
    cloneToOther: (side: 'left' | 'right') =>
      side === 'left'
        ? 'Clónáil an cluaisín don phainéal deas'
        : 'Clónáil an cluaisín don phainéal clé',
    moveLeft: 'Bog an cluaisín ar chlé',
    moveRight: 'Bog an cluaisín ar dheis',
    history: 'Stair',
  },
  tabDrag: {
    label: (copy: boolean, title: string, side: 'left' | 'right', position: number) =>
      `${copy ? 'Cóipeáil' : 'Bog'} an cluaisín ${title} → ${side === 'left' ? 'clé' : 'deas'}, ionad ${position}`,
    noTarget: (title: string) => `Cluaisín ${title} – níl aon sprioc anseo`,
    lastTab: (isMac: boolean) =>
      `Fanann an cluaisín deireanach ar thaobh – ${isMac ? '⌥' : 'Ctrl'}: cóipeáil é`,
    full: 'Tá uaslíon na gcluaisíní ar an taobh sin cheana',
    hint: (isMac: boolean) => `${isMac ? '⌥' : 'Ctrl'}: cóipeáil · Esc: cealaigh`,
  },
  splitter: 'Roinnteoir na bpainéal (déchliceáil: 50 / 50)',
  dismiss: 'Folaigh',
  missing: {
    volume: (name: string) => `Níl an tiomántán “${name}” ceangailte.`,
    network:
      'Níor aimsíodh an fillteán ar an tiomántán líonra – seans nach bhfuil sé ar fáil faoi láthair amháin.',
    removeFavorite: 'Bain de na ceanáin',
    goTo: (name: string) => `Téigh go “${name}”`,
    retry: 'Atriail',
  },
  sessionLoadFailed: 'Níorbh fhéidir an seisiún sábháilte a lódáil.',
  sessionSaveFailed: 'Níorbh fhéidir an seisiún a shábháil:',
  folderMemoryBroken: (bad: string | null) =>
    bad
      ? `Bhí cuimhne na bhfillteán (folder-memory.json) neamhbhailí agus coinníodh í mar ${bad}; tosaíonn sí folamh.`
      : 'Bhí cuimhne na bhfillteán (folder-memory.json) neamhbhailí; tosaíonn sí folamh agus ní shábháiltear í sa seisiún seo.',
  folderMemoryUnreadable:
    'Níorbh fhéidir cuimhne na bhfillteán (folder-memory.json) a léamh; ní shábháiltear í sa seisiún seo.',
  folderMemorySaveFailed: 'Níorbh fhéidir cuimhne na bhfillteán a shábháil:',
  folderReplaced: (from: string, to: string) =>
    `Níl an fillteán ann a thuilleadh: ${from} – tá ${to} ar taispeáint ina ionad.`,
  comingIn: (prompt: string) => `Le teacht i leid ${prompt}`,
  loading: 'Á lódáil…',
  slowFolder: 'Tá an fillteán mall ag freagairt…',
  cancelLoading: 'Cealaigh',
  cancelHint: 'Esc',
  openCancelled: 'Cealaíodh oscailt an fhillteáin.',
  retry: 'Atriail',
  refreshing: 'á athnuachan…',
  cachedAt: (at: Date) =>
    `amhail ${at.toLocaleTimeString(localeFor('ga'), { hour: '2-digit', minute: '2-digit' })} · á sheiceáil…`,
  cachedTitle: (at: Date) =>
    `Ar taispeáint ón gcuimhne (${at.toLocaleString(localeFor('ga'))}) – tá an fillteán á léamh arís. Ní féidir scriosadh, bogadh ná athainmniú go dtí go mbeidh sé sin déanta.`,
  cachedAnnounce: 'Ar taispeáint ón gcuimhne, an fillteán á sheiceáil.',
  unchecked: 'tá an fillteán fós á sheiceáil – bain triail eile as ar ball beag',
  unreadable: (n: number) => `${n} doléite`,
  notWatched: (reason: string | null) =>
    reason === 'network'
      ? 'gan athnuachan uathoibríoch (tiomántán líonra)'
      : 'gan athnuachan uathoibríoch',
  slowWatched: 'athnuachan uathoibríoch trí phobalbhreith',
  watchHint: 'Athlódáil leis an ngníomh “Athlódáil” (Ctrl+R / ⌘R)',
  calculating: (n: number) =>
    n === 1 ? 'Méid an fhillteáin á ríomh…' : `Méid á ríomh: ${dirs(n)}…`,
  hiddenMarked: (n: number) => `+${n} marcáilte ach scagtha amach`,
  removing: 'Á bhaint…',
  arriving: {
    row: 'Á íoslódáil – ní comhad é go fóill',
    processing: 'Íoslódáilte – á phróiseáil…',
    of: (done: string, total: string) => `${done} as ${total}`,
    sofar: (done: string) => `${done} go dtí seo`,
  },
  runProgramTitle: 'An clár a rith?',
  runProgramMessage: 'Is clár é an comhad seo. Ná rith é ach amháin má tá muinín agat as.',
  runProgramConfirm: 'Rith',
  pathInput: 'Téigh go conair',
  pathPlaceholder: 'Fillteán nó comhad – osclaítear comhad (Shift+Enter: téigh ann amháin)',
  pathFieldHint:
    'Enter: téigh go dtí an fillteán; le conair comhaid, osclaítear an comhad freisin mar a dhéanfadh déchliceáil.\nShift+Enter: téigh ann amháin, ní osclaítear aon rud.\nEsc: cealaigh.',
  enterPathHint: (shortcut: string) =>
    (shortcut
      ? `Cliceáil chun conair a chur isteach (${shortcut})`
      : 'Cliceáil chun conair a chur isteach') + ' – osclaíonn conair comhaid an comhad',
  folderMenu: 'Fillteáin: baile, tiomántáin, cluaisíní an phainéil eile, ceanáin, le déanaí',
  showHidden: 'Taispeáin comhaid fholaithe',
  filter: 'Scagaire',
  filterPlaceholder: '*.txt -dréacht',
  quickSearch: {
    label: 'Mearchuardach',
    placeholder: 'Mearchuardach…',
    prevMatch: 'An toradh roimhe seo (↑)',
    nextMatch: 'An chéad toradh eile (↓)',
    toggleFilter: (isMac: boolean) =>
      isMac ? 'Scag an t-amharc (Ctrl+S / ⌘S)' : 'Scag an t-amharc (Ctrl+S)',
    close: 'Dún an mearchuardach (Esc)',
    noMatch: 'Gan toradh',
    count: (current: number, total: number) => (current > 0 ? `${current} / ${total}` : `${total}`),
  },
  folderMenuFilter: 'Scag fillteáin…',
  folderMenuNoMatch: 'Gan toradh',
  menuHome: 'Baile',
  menuOtherTabs: (side: 'left' | 'right') =>
    side === 'left' ? 'Cluaisíní an phainéil chlé' : 'Cluaisíní an phainéil dheis',
  menuFavorites: 'Ceanáin',
  menuRecent: 'Le déanaí',
  menuConnected: 'ceangailte',
  menuUnreachable: 'gan teacht air',
  menuEmpty: '(gan aon cheann)',
  emptyFolder: 'Tá an fillteán seo folamh.',
  noHits: 'Níl aon toradh ann (go fóill).',
  marked: 'marcáilte, ',
  lossyName: 'Tá carachtair neamhbhailí san ainm – ní thacaítear le nascleanúint chuige go fóill',
  columns: {
    name: 'Ainm',
    ext: 'Iarm.',
    size: 'Méid',
    modified: 'Athraithe',
    folder: 'Fillteán',
    path: 'Conair',
    group: 'Grúpa',
    created: 'Cruthaithe',
    accessed: 'Rochtain',
    attrs: 'Tréith.',
    type: 'Cineál',
  },
  types: { folder: 'Fillteán', link: 'Nasc', file: 'Comhad' },
  bytesTitle: (marked: number, total: number) =>
    `${formatCount(marked)} / ${bytes(total, formatCount(total))}`,
  status: {
    in: 'i',
    files: (n: number) => files(n),
    folders: (n: number) => dirs(n),
  },
};
