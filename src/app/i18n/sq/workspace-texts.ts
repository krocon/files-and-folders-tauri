import { localeFor, type PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { TEXTS_EN } from '../../features/workspace/texts';

export const workspace: PartialTranslation<typeof TEXTS_EN> = {
  sideName: (side: 'left' | 'right') => (side === 'left' ? 'Paneli i majtë' : 'Paneli i djathtë'),
  pathLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Shtegu, paneli i majtë' : 'Shtegu, paneli i djathtë',
  tabsLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Skedat, paneli i majtë' : 'Skedat, paneli i djathtë',
  homeFolder: 'dosja personale',
  homeTitle: 'Dosja personale',
  favoriteAdd: 'Shto te të preferuarat',
  favoriteRemove: 'Hiq nga të preferuarat',
  newTab: 'Klono skedën',
  closeTab: 'Mbyll skedën',
  tabMenu: {
    reload: 'Ringarko',
    close: 'Mbyll skedën',
    moveToOther: (side: 'left' | 'right') =>
      side === 'left'
        ? 'Zhvendos skedën në panelin e djathtë'
        : 'Zhvendos skedën në panelin e majtë',
    cloneToOther: (side: 'left' | 'right') =>
      side === 'left' ? 'Klono skedën për panelin e djathtë' : 'Klono skedën për panelin e majtë',
    moveLeft: 'Zhvendos skedën majtas',
    moveRight: 'Zhvendos skedën djathtas',
    history: 'Historiku',
  },
  tabDrag: {
    label: (copy: boolean, title: string, side: 'left' | 'right', position: number) =>
      `${copy ? 'Kopjo' : 'Zhvendos'} skedën ${title} → ${side === 'left' ? 'majtas' : 'djathtas'}, pozicioni ${position}`,
    noTarget: (title: string) => `Skeda ${title} – këtu nuk ka destinacion`,
    lastTab: (isMac: boolean) =>
      `Skeda e fundit e një ane mbetet – ${isMac ? '⌥' : 'Ctrl'}: kopjoje`,
    full: 'Ajo anë ka tashmë numrin maksimal të skedave',
    hint: (isMac: boolean) => `${isMac ? '⌥' : 'Ctrl'}: kopjo · Esc: anulo`,
  },
  splitter: 'Ndarësi i paneleve (klikim i dyfishtë: 50 / 50)',
  dismiss: 'Mbyll',
  missing: {
    volume: (name: string) => `Disku „${name}“ nuk është i lidhur.`,
    network:
      'Dosja nuk u gjet në diskun e rrjetit – mund të jetë vetëm përkohësisht e padisponueshme.',
    removeFavorite: 'Hiq nga të preferuarat',
    goTo: (name: string) => `Shko te „${name}“`,
    retry: 'Provo përsëri',
  },
  sessionLoadFailed: 'Sesioni i ruajtur nuk u ngarkua dot.',
  sessionSaveFailed: 'Sesioni nuk u ruajt dot:',
  folderMemoryBroken: (bad: string | null) =>
    bad
      ? `Kujtesa e dosjeve (folder-memory.json) ishte e pavlefshme dhe u ruajt si ${bad}; ajo nis bosh.`
      : 'Kujtesa e dosjeve (folder-memory.json) ishte e pavlefshme; ajo nis bosh dhe nuk ruhet në këtë sesion.',
  folderMemoryUnreadable:
    'Kujtesa e dosjeve (folder-memory.json) nuk u lexua dot; ajo nuk ruhet në këtë sesion.',
  folderMemorySaveFailed: 'Kujtesa e dosjeve nuk u ruajt dot:',
  folderReplaced: (from: string, to: string) =>
    `Dosja nuk ekziston më: ${from} – në vend të saj shfaqet ${to}.`,
  comingIn: (prompt: string) => `Vjen me prompt-in ${prompt}`,
  loading: 'Po ngarkohet…',
  slowFolder: 'Dosja po përgjigjet ngadalë…',
  cancelLoading: 'Anulo',
  cancelHint: 'Esc',
  openCancelled: 'Hapja e dosjes u anulua.',
  retry: 'Provo përsëri',
  refreshing: 'po rifreskohet…',
  cachedAt: (at: Date) =>
    `gjendja në ${at.toLocaleTimeString(localeFor('sq'), { hour: '2-digit', minute: '2-digit' })} · po kontrollohet…`,
  cachedTitle: (at: Date) =>
    `Shfaqet nga memoria (${at.toLocaleString(localeFor('sq'))}) – dosja po lexohet përsëri. Fshirja, zhvendosja dhe riemërtimi presin deri atëherë.`,
  cachedAnnounce: 'Shfaqet nga memoria, dosja po kontrollohet.',
  unchecked: 'dosja po kontrollohet ende – provoni përsëri pas pak',
  unreadable: (n: number) => (n === 1 ? '1 nuk lexohet' : `${n} nuk lexohen`),
  notWatched: (reason: string | null) =>
    reason === 'network'
      ? 'nuk rifreskohet automatikisht (disk rrjeti)'
      : 'nuk rifreskohet automatikisht',
  slowWatched: 'rifreskim automatik me kontrolle periodike',
  watchHint: 'Ringarkoni me veprimin Ringarko (Ctrl+R / ⌘R)',
  calculating: (n: number) =>
    n === 1 ? 'Po llogaritet madhësia e dosjes…' : `Po llogariten madhësitë e ${n} dosjeve…`,
  hiddenMarked: (n: number) =>
    n === 1 ? '+1 i shënuar, por i filtruar' : `+${n} të shënuara, por të filtruara`,
  removing: 'Po hiqet…',
  arriving: {
    row: 'Po shkarkohet – ende nuk është skedar',
    processing: 'U shkarkua – po përpunohet…',
    of: (done: string, total: string) => `${done} nga ${total}`,
    sofar: (done: string) => `${done} deri tani`,
  },
  runProgramTitle: 'Të ekzekutohet programi?',
  runProgramMessage: 'Ky skedar është program. Ekzekutojeni vetëm nëse i besoni.',
  runProgramConfirm: 'Ekzekuto',
  pathInput: 'Shko te shtegu',
  pathPlaceholder: 'Dosje ose skedar – një skedar hapet (Shift+Enter: vetëm shko atje)',
  pathFieldHint:
    'Enter: shko te dosja; shtegu i një skedari e hap edhe skedarin, si klikimi i dyfishtë.\nShift+Enter: vetëm shko atje, nuk hapet asgjë.\nEsc: anulo.',
  enterPathHint: (shortcut: string) =>
    (shortcut
      ? `Klikoni për të shkruar një shteg (${shortcut})`
      : 'Klikoni për të shkruar një shteg') + ' – shtegu i një skedari e hap skedarin',
  folderMenu: 'Dosjet: dosja personale, disqet, skedat e panelit tjetër, të preferuarat, të fundit',
  showHidden: 'Shfaq skedarët e fshehur',
  filter: 'Filtri',
  filterPlaceholder: '*.txt -draft',
  quickSearch: {
    label: 'Kërkim i shpejtë',
    placeholder: 'Kërkim i shpejtë…',
    prevMatch: 'Përputhja e mëparshme (↑)',
    nextMatch: 'Përputhja tjetër (↓)',
    toggleFilter: (isMac: boolean) =>
      isMac ? 'Filtro pamjen (Ctrl+S / ⌘S)' : 'Filtro pamjen (Ctrl+S)',
    close: 'Mbyll kërkimin e shpejtë (Esc)',
    noMatch: 'Asnjë përputhje',
    count: (current: number, total: number) => (current > 0 ? `${current} / ${total}` : `${total}`),
  },
  folderMenuFilter: 'Filtro dosjet…',
  folderMenuNoMatch: 'Asnjë përputhje',
  menuHome: 'Dosja personale',
  menuOtherTabs: (side: 'left' | 'right') =>
    side === 'left' ? 'Skedat e panelit të majtë' : 'Skedat e panelit të djathtë',
  menuFavorites: 'Të preferuarat',
  menuRecent: 'Të fundit',
  menuConnected: 'i lidhur',
  menuUnreachable: 'nuk arrihet',
  menuEmpty: '(asnjë)',
  emptyFolder: 'Kjo dosje është bosh.',
  noHits: 'Nuk ka rezultate (ende).',
  marked: 'i shënuar, ',
  lossyName: 'Emri përmban karaktere të pavlefshme – lundrimi ende nuk mbështetet',
  columns: {
    name: 'Emri',
    ext: 'Prap.',
    size: 'Madhësia',
    modified: 'Ndryshuar',
    folder: 'Dosja',
    path: 'Shtegu',
    group: 'Grupi',
    created: 'Krijuar',
    accessed: 'Qasja',
    attrs: 'Atr.',
    type: 'Lloji',
  },
  types: { folder: 'Dosje', link: 'Lidhje', file: 'Skedar' },
  bytesTitle: (marked: number, total: number) =>
    `${formatCount(marked)} / ${formatCount(total)} bajte`,
  status: {
    in: 'në',
    files: (n: number) => (n === 1 ? '1 skedar' : `${n} skedarë`),
    folders: (n: number) => `${n} dosje`,
  },
};
