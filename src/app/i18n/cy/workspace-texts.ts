import { localeFor, type PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { TEXTS_EN } from '../../features/workspace/texts';
import { files, folders } from './words';

export const workspace: PartialTranslation<typeof TEXTS_EN> = {
  sideName: (side: 'left' | 'right') => (side === 'left' ? 'Panel chwith' : 'Panel de'),
  pathLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Llwybr, panel chwith' : 'Llwybr, panel de',
  tabsLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Tabiau, panel chwith' : 'Tabiau, panel de',
  homeFolder: 'ffolder gartref',
  homeTitle: 'Cartref',
  favoriteAdd: 'Ychwanegu at y ffefrynnau',
  favoriteRemove: 'Tynnu o’r ffefrynnau',
  newTab: 'Clonio’r tab',
  closeTab: 'Cau’r tab',
  tabMenu: {
    reload: 'Ail-lwytho',
    close: 'Cau’r tab',
    moveToOther: (side: 'left' | 'right') =>
      side === 'left' ? 'Symud y tab i’r panel de' : 'Symud y tab i’r panel chwith',
    cloneToOther: (side: 'left' | 'right') =>
      side === 'left' ? 'Clonio’r tab i’r panel de' : 'Clonio’r tab i’r panel chwith',
    moveLeft: 'Symud y tab i’r chwith',
    moveRight: 'Symud y tab i’r dde',
    history: 'Hanes',
  },
  tabDrag: {
    label: (copy: boolean, title: string, side: 'left' | 'right', position: number) =>
      `${copy ? 'Copïo’r' : 'Symud y'} tab ${title} → ${side === 'left' ? 'chwith' : 'de'}, safle ${position}`,
    noTarget: (title: string) => `Tab ${title} – dim targed yma`,
    lastTab: (isMac: boolean) => `Mae tab olaf ochr yn aros – ${isMac ? '⌥' : 'Ctrl'}: ei gopïo`,
    full: 'Mae’r nifer mwyaf o dabiau eisoes ar yr ochr honno',
    hint: (isMac: boolean) => `${isMac ? '⌥' : 'Ctrl'}: copïo · Esc: canslo`,
  },
  splitter: 'Rhannwr paneli (clic dwbl: 50 / 50)',
  dismiss: 'Diystyru',
  missing: {
    volume: (name: string) => `Nid yw’r gyriant “${name}” wedi’i gysylltu.`,
    network:
      'Ni chanfuwyd y ffolder ar y gyriant rhwydwaith – efallai nad yw ar gael ar hyn o bryd yn unig.',
    removeFavorite: 'Tynnu o’r ffefrynnau',
    goTo: (name: string) => `Mynd i “${name}”`,
    retry: 'Ailgynnig',
  },
  sessionLoadFailed: 'Methwyd llwytho’r sesiwn a gadwyd.',
  sessionSaveFailed: 'Methwyd cadw’r sesiwn:',
  folderMemoryBroken: (bad: string | null) =>
    bad
      ? `Roedd cof y ffolderi (folder-memory.json) yn annilys ac fe’i cadwyd fel ${bad}; mae’n dechrau’n wag.`
      : 'Roedd cof y ffolderi (folder-memory.json) yn annilys; mae’n dechrau’n wag ac ni chaiff ei gadw yn y sesiwn hon.',
  folderMemoryUnreadable:
    'Methwyd darllen cof y ffolderi (folder-memory.json); ni chaiff ei gadw yn y sesiwn hon.',
  folderMemorySaveFailed: 'Methwyd cadw cof y ffolderi:',
  folderReplaced: (from: string, to: string) =>
    `Nid yw’r ffolder yn bodoli mwyach: ${from} – dangosir ${to} yn lle hynny.`,
  comingIn: (prompt: string) => `Yn dod ym mhrompt ${prompt}`,
  loading: 'Yn llwytho…',
  slowFolder: 'Mae’r ffolder yn araf yn ymateb…',
  cancelLoading: 'Canslo',
  cancelHint: 'Esc',
  openCancelled: 'Canslwyd agor y ffolder.',
  retry: 'Rhoi cynnig arall arni',
  refreshing: 'yn adnewyddu…',
  cachedAt: (at: Date) =>
    `fel yr oedd am ${at.toLocaleTimeString(localeFor('cy'), { hour: '2-digit', minute: '2-digit' })} · yn gwirio…`,
  cachedTitle: (at: Date) =>
    `Dangosir o’r cof (${at.toLocaleString(localeFor('cy'))}) – mae’r ffolder yn cael ei darllen eto. Bydd dileu, symud ac ailenwi’n aros tan hynny.`,
  cachedAnnounce: 'Dangosir o’r cof, yn gwirio’r ffolder.',
  unchecked: 'mae’r ffolder yn dal i gael ei gwirio – rhowch gynnig arall arni ymhen eiliad',
  unreadable: (n: number) => `${n} annarllenadwy`,
  notWatched: (reason: string | null) =>
    reason === 'network'
      ? 'ddim yn adnewyddu’n awtomatig (gyriant rhwydwaith)'
      : 'ddim yn adnewyddu’n awtomatig',
  slowWatched: 'adnewyddu’n awtomatig drwy bolio',
  watchHint: 'Ail-lwythwch â’r weithred Ail-lwytho (Ctrl+R / ⌘R)',
  calculating: (n: number) =>
    n === 1 ? 'Yn cyfrifo maint y ffolder…' : `Yn cyfrifo maint ${folders(n)}…`,
  hiddenMarked: (n: number) => `+${n} wedi’u marcio ond wedi’u hidlo allan`,
  removing: 'Yn cael ei dynnu…',
  arriving: {
    row: 'Yn cael ei lawrlwytho – nid ffeil eto',
    processing: 'Wedi’i lawrlwytho – yn cael ei phrosesu…',
    of: (done: string, total: string) => `${done} o ${total}`,
    sofar: (done: string) => `${done} hyd yma`,
  },
  runProgramTitle: 'Rhedeg y rhaglen?',
  runProgramMessage:
    'Rhaglen yw’r ffeil hon. Peidiwch â’i rhedeg oni bai eich bod yn ymddiried ynddi.',
  runProgramConfirm: 'Rhedeg',
  pathInput: 'Mynd i lwybr',
  pathPlaceholder: 'Ffolder neu ffeil – caiff ffeil ei hagor (Shift+Enter: dim ond mynd yno)',
  pathFieldHint:
    'Enter: mynd i’r ffolder; mae llwybr ffeil hefyd yn agor y ffeil fel clic dwbl.\nShift+Enter: dim ond mynd yno, nid agorir dim.\nEsc: canslo.',
  enterPathHint: (shortcut: string) =>
    (shortcut ? `Cliciwch i roi llwybr (${shortcut})` : 'Cliciwch i roi llwybr') +
    ' – mae llwybr ffeil yn agor y ffeil',
  folderMenu: 'Ffolderi: cartref, gyriannau, tabiau’r panel arall, ffefrynnau, diweddar',
  showHidden: 'Dangos ffeiliau cudd',
  filter: 'Hidlydd',
  filterPlaceholder: '*.txt -drafft',
  quickSearch: {
    label: 'Chwiliad cyflym',
    placeholder: 'Chwiliad cyflym…',
    prevMatch: 'Cyfatebiad blaenorol (↑)',
    nextMatch: 'Cyfatebiad nesaf (↓)',
    toggleFilter: (isMac: boolean) =>
      isMac ? 'Hidlo’r olwg (Ctrl+S / ⌘S)' : 'Hidlo’r olwg (Ctrl+S)',
    close: 'Cau’r chwiliad cyflym (Esc)',
    noMatch: 'Dim cyfatebiad',
    count: (current: number, total: number) => (current > 0 ? `${current} / ${total}` : `${total}`),
  },
  folderMenuFilter: 'Hidlo ffolderi…',
  folderMenuNoMatch: 'Dim cyfatebiadau',
  menuHome: 'Cartref',
  menuOtherTabs: (side: 'left' | 'right') =>
    side === 'left' ? 'Tabiau’r panel chwith' : 'Tabiau’r panel de',
  menuFavorites: 'Ffefrynnau',
  menuRecent: 'Diweddar',
  menuConnected: 'wedi cysylltu',
  menuUnreachable: 'ni ellir ei gyrraedd',
  menuEmpty: '(dim)',
  emptyFolder: 'Mae’r ffolder hon yn wag.',
  noHits: 'Dim canlyniadau (eto).',
  marked: 'wedi’i farcio, ',
  lossyName: 'Mae’r enw’n cynnwys nodau annilys – ni chefnogir llywio eto',
  columns: {
    name: 'Enw',
    ext: 'Est',
    size: 'Maint',
    modified: 'Newidiwyd',
    folder: 'Ffolder',
    path: 'Llwybr',
    group: 'Grŵp',
    created: 'Crëwyd',
    accessed: 'Cyrchwyd',
    attrs: 'Priod',
    type: 'Math',
  },
  types: { folder: 'Ffolder', link: 'Dolen', file: 'Ffeil' },
  bytesTitle: (marked: number, total: number) =>
    `${formatCount(marked)} / ${formatCount(total)} beit`,
  status: {
    in: 'mewn',
    files: (n: number) => files(n),
    folders: (n: number) => folders(n),
  },
};
