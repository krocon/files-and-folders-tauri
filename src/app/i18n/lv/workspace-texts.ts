import { localeFor, type PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { TEXTS_EN } from '../../features/workspace/texts';
import { files, folders, form } from './words';

export const workspace: PartialTranslation<typeof TEXTS_EN> = {
  sideName: (side: 'left' | 'right') => (side === 'left' ? 'Kreisais panelis' : 'Labais panelis'),
  pathLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Ceļš, kreisais panelis' : 'Ceļš, labais panelis',
  tabsLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Cilnes, kreisais panelis' : 'Cilnes, labais panelis',
  homeFolder: 'mājas mape',
  homeTitle: 'Mājas',
  favoriteAdd: 'Pievienot izlasei',
  favoriteRemove: 'Noņemt no izlases',
  newTab: 'Dublēt cilni',
  closeTab: 'Aizvērt cilni',
  tabMenu: {
    reload: 'Pārlādēt',
    close: 'Aizvērt cilni',
    moveToOther: (side: 'left' | 'right') =>
      side === 'left' ? 'Pārvietot cilni uz labo paneli' : 'Pārvietot cilni uz kreiso paneli',
    cloneToOther: (side: 'left' | 'right') =>
      side === 'left' ? 'Dublēt cilni labajā panelī' : 'Dublēt cilni kreisajā panelī',
    moveLeft: 'Pārvietot cilni pa kreisi',
    moveRight: 'Pārvietot cilni pa labi',
    history: 'Vēsture',
  },
  tabDrag: {
    label: (copy: boolean, title: string, side: 'left' | 'right', position: number) =>
      `${copy ? 'Kopēt' : 'Pārvietot'} cilni ${title} → ${side === 'left' ? 'kreisā puse' : 'labā puse'}, ${position}. vieta`,
    noTarget: (title: string) => `Cilne ${title} – šeit nav mērķa`,
    lastTab: (isMac: boolean) => `Puses pēdējā cilne paliek – ${isMac ? '⌥' : 'Ctrl'}: kopēt to`,
    full: 'Tajā pusē jau ir maksimālais ciļņu skaits',
    hint: (isMac: boolean) => `${isMac ? '⌥' : 'Ctrl'}: kopēt · Esc: atcelt`,
  },
  splitter: 'Paneļu dalītājs (dubultklikšķis: 50 / 50)',
  dismiss: 'Paslēpt',
  missing: {
    volume: (name: string) => `Disks „${name}” nav pievienots.`,
    network: 'Mape tīkla diskā nav atrasta – iespējams, tā tikai pašlaik nav pieejama.',
    removeFavorite: 'Noņemt no izlases',
    goTo: (name: string) => `Pāriet uz „${name}”`,
    retry: 'Mēģināt vēlreiz',
  },
  sessionLoadFailed: 'Saglabāto sesiju nevarēja ielādēt.',
  sessionSaveFailed: 'Sesiju nevarēja saglabāt:',
  folderMemoryBroken: (bad: string | null) =>
    bad
      ? `Mapju atmiņa (folder-memory.json) nebija derīga un ir saglabāta kā ${bad}; tā sākas tukša.`
      : 'Mapju atmiņa (folder-memory.json) nebija derīga; tā sākas tukša un šajā sesijā netiek saglabāta.',
  folderMemoryUnreadable:
    'Mapju atmiņu (folder-memory.json) nevarēja nolasīt; šajā sesijā tā netiek saglabāta.',
  folderMemorySaveFailed: 'Mapju atmiņu nevarēja saglabāt:',
  folderReplaced: (from: string, to: string) =>
    `Mape vairs nepastāv: ${from} – tās vietā tiek rādīta ${to}.`,
  comingIn: (prompt: string) => `Būs pieejams ar uzvedni ${prompt}`,
  loading: 'Ielādē…',
  slowFolder: 'Mape atbild lēni…',
  cancelLoading: 'Atcelt',
  cancelHint: 'Esc',
  openCancelled: 'Mapes atvēršana tika atcelta.',
  retry: 'Mēģināt vēlreiz',
  refreshing: 'atsvaidzina…',
  cachedAt: (at: Date) =>
    `stāvoklis plkst. ${at.toLocaleTimeString(localeFor('lv'), { hour: '2-digit', minute: '2-digit' })} · pārbauda…`,
  cachedTitle: (at: Date) =>
    `Parādīts no atmiņas (${at.toLocaleString(localeFor('lv'))}) – mape tiek nolasīta vēlreiz. Dzēst, pārvietot un pārdēvēt varēs tikai pēc tam.`,
  cachedAnnounce: 'Parādīts no atmiņas, mape tiek pārbaudīta.',
  unchecked: 'mape vēl tiek pārbaudīta – mēģiniet vēlreiz pēc brīža',
  unreadable: (n: number) =>
    `${n} ${form(n, { zero: 'nenolasāmu', one: 'nenolasāms', other: 'nenolasāmi' })}`,
  notWatched: (reason: string | null) =>
    reason === 'network'
      ? 'netiek automātiski atsvaidzināta (tīkla disks)'
      : 'netiek automātiski atsvaidzināta',
  slowWatched: 'automātiska atsvaidzināšana ar regulāru pārbaudi',
  watchHint: 'Pārlādējiet ar darbību „Pārlādēt” (Ctrl+R / ⌘R)',
  calculating: (n: number) =>
    n === 1
      ? 'Aprēķina mapes lielumu…'
      : `Aprēķina ${n} ${form(n, { one: 'mapes', other: 'mapju' })} lielumu…`,
  hiddenMarked: (n: number) =>
    `+${n} ${form(n, {
      zero: 'atzīmētu, bet filtrā neredzamu',
      one: 'atzīmēts, bet filtrā neredzams',
      other: 'atzīmēti, bet filtrā neredzami',
    })}`,
  removing: 'Tiek noņemts…',
  arriving: {
    row: 'Tiek lejupielādēts – vēl nav fails',
    processing: 'Lejupielādēts – tiek apstrādāts…',
    of: (done: string, total: string) => `${done} no ${total}`,
    sofar: (done: string) => `līdz šim ${done}`,
  },
  runProgramTitle: 'Vai palaist programmu?',
  runProgramMessage: 'Šis fails ir programma. Palaidiet to tikai tad, ja tai uzticaties.',
  runProgramConfirm: 'Palaist',
  pathInput: 'Pāriet uz ceļu',
  pathPlaceholder: 'Mape vai fails – fails tiek atvērts (Shift+Enter: tikai pāriet uz to)',
  pathFieldHint:
    'Enter: pāriet uz mapi; faila ceļš failu arī atver, tāpat kā dubultklikšķis.\nShift+Enter: tikai pāriet uz to, nekas netiek atvērts.\nEsc: atcelt.',
  enterPathHint: (shortcut: string) =>
    (shortcut
      ? `Noklikšķiniet, lai ievadītu ceļu (${shortcut})`
      : 'Noklikšķiniet, lai ievadītu ceļu') + ' – faila ceļš atver failu',
  folderMenu: 'Mapes: mājas, diski, otra paneļa cilnes, izlase, nesenās',
  showHidden: 'Rādīt slēptos failus',
  filter: 'Filtrs',
  filterPlaceholder: '*.txt -melnraksts',
  quickSearch: {
    label: 'Ātrā meklēšana',
    placeholder: 'Ātrā meklēšana…',
    prevMatch: 'Iepriekšējā atbilstība (↑)',
    nextMatch: 'Nākamā atbilstība (↓)',
    toggleFilter: (isMac: boolean) =>
      isMac ? 'Filtrēt skatu (Ctrl+S / ⌘S)' : 'Filtrēt skatu (Ctrl+S)',
    close: 'Aizvērt ātro meklēšanu (Esc)',
    noMatch: 'Nav atbilstību',
    count: (current: number, total: number) => (current > 0 ? `${current} / ${total}` : `${total}`),
  },
  folderMenuFilter: 'Filtrēt mapes…',
  folderMenuNoMatch: 'Nav atbilstību',
  menuHome: 'Mājas',
  menuOtherTabs: (side: 'left' | 'right') =>
    side === 'left' ? 'Kreisā paneļa cilnes' : 'Labā paneļa cilnes',
  menuFavorites: 'Izlase',
  menuRecent: 'Nesenās',
  menuConnected: 'savienots',
  menuUnreachable: 'nav sasniedzams',
  menuEmpty: '(nav)',
  emptyFolder: 'Šī mape ir tukša.',
  noHits: 'Rezultātu (vēl) nav.',
  /** Screen-reader prefix of a marked row. */
  marked: 'atzīmēts, ',
  lossyName: 'Nosaukumā ir nederīgas rakstzīmes – atvēršana vēl netiek atbalstīta',
  columns: {
    name: 'Nosaukums',
    ext: 'Papl.',
    size: 'Lielums',
    modified: 'Modificēts',
    folder: 'Mape',
    path: 'Ceļš',
    group: 'Grupa',
    created: 'Izveidots',
    accessed: 'Piekļuve',
    attrs: 'Atrib.',
    type: 'Tips',
  },
  types: { folder: 'Mape', link: 'Saite', file: 'Fails' },
  bytesTitle: (marked: number, total: number) =>
    `${formatCount(marked)} / ${formatCount(total)} ${form(total, {
      zero: 'baitu',
      one: 'baits',
      other: 'baiti',
    })}`,
  status: {
    in: '·',
    files: (n: number) => files(n),
    folders: (n: number) => folders(n),
  },
};
