import { localeFor, type PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { TEXTS_EN } from '../../features/workspace/texts';
import { counted, filesLoc, foldersGen, foldersLoc, form } from './words';

export const workspace: PartialTranslation<typeof TEXTS_EN> = {
  sideName: (side) => (side === 'left' ? 'Levo podokno' : 'Desno podokno'),
  pathLabel: (side) => (side === 'left' ? 'Pot, levo podokno' : 'Pot, desno podokno'),
  tabsLabel: (side) => (side === 'left' ? 'Zavihki, levo podokno' : 'Zavihki, desno podokno'),
  homeFolder: 'domača mapa',
  homeTitle: 'Domov',
  favoriteAdd: 'Dodaj med priljubljene',
  favoriteRemove: 'Odstrani iz priljubljenih',
  newTab: 'Podvoji zavihek',
  closeTab: 'Zapri zavihek',
  tabMenu: {
    reload: 'Osveži',
    close: 'Zapri zavihek',
    moveToOther: (side) =>
      side === 'left' ? 'Premakni zavihek v desno podokno' : 'Premakni zavihek v levo podokno',
    cloneToOther: (side) =>
      side === 'left' ? 'Podvoji zavihek v desno podokno' : 'Podvoji zavihek v levo podokno',
    moveLeft: 'Premakni zavihek na levo',
    moveRight: 'Premakni zavihek na desno',
    history: 'Zgodovina',
  },
  tabDrag: {
    label: (copy, title, side, position) =>
      `${copy ? 'Kopiraj' : 'Premakni'} zavihek ${title} → ${side === 'left' ? 'levo' : 'desno'}, mesto ${position}`,
    noTarget: (title) => `Zavihek ${title} – tukaj ni cilja`,
    lastTab: (isMac) => `Zadnji zavihek strani ostane – ${isMac ? '⌥' : 'Ctrl'}: kopiraj ga`,
    full: 'Na tej strani je že največje dovoljeno število zavihkov',
    hint: (isMac) => `${isMac ? '⌥' : 'Ctrl'}: kopiraj · Esc: prekliči`,
  },
  splitter: 'Ločilnik podoken (dvoklik: 50 / 50)',
  dismiss: 'Skrij',
  missing: {
    volume: (name) => `Pogon »${name}« ni priklopljen.`,
    network: 'Mapa na omrežnem pogonu ni bila najdena – morda le trenutno ni na voljo.',
    removeFavorite: 'Odstrani iz priljubljenih',
    goTo: (name) => `Pojdi na »${name}«`,
    retry: 'Poskusi znova',
  },
  sessionLoadFailed: 'Shranjene seje ni bilo mogoče naložiti.',
  sessionSaveFailed: 'Seje ni bilo mogoče shraniti:',
  folderMemoryBroken: (bad) =>
    bad
      ? `Pomnilnik map (folder-memory.json) ni bil veljaven in je shranjen kot ${bad}; začne se prazen.`
      : 'Pomnilnik map (folder-memory.json) ni bil veljaven; začne se prazen in se v tej seji ne shrani.',
  folderMemoryUnreadable:
    'Pomnilnika map (folder-memory.json) ni bilo mogoče prebrati; v tej seji se ne shrani.',
  folderMemorySaveFailed: 'Pomnilnika map ni bilo mogoče shraniti:',
  folderReplaced: (from, to) => `Mapa ne obstaja več: ${from} – namesto nje je prikazana ${to}.`,
  comingIn: (prompt) => `V pripravi (prompt ${prompt})`,
  loading: 'Nalaganje…',
  slowFolder: 'Mapa se odziva počasi…',
  cancelLoading: 'Prekliči',
  cancelHint: 'Esc',
  openCancelled: 'Odpiranje mape je bilo preklicano.',
  retry: 'Poskusi znova',
  refreshing: 'osveževanje…',
  cachedAt: (at) =>
    `stanje ob ${at.toLocaleTimeString(localeFor('sl'), { hour: '2-digit', minute: '2-digit' })} · preverjanje…`,
  cachedTitle: (at) =>
    `Prikazano iz pomnilnika (${at.toLocaleString(localeFor('sl'))}) – mapa se znova bere. Brisanje, premikanje in preimenovanje počakajo do takrat.`,
  cachedAnnounce: 'Prikazano iz pomnilnika, mapa se preverja.',
  unchecked: 'mapa se še preverja – čez trenutek poskusite znova',
  unreadable: (n) => `neberljivih: ${n}`,
  notWatched: (reason) =>
    reason === 'network'
      ? 'brez samodejnega osveževanja (omrežni pogon)'
      : 'brez samodejnega osveževanja',
  slowWatched: 'samodejno osveževanje s poizvedovanjem',
  watchHint: 'Osvežite z dejanjem Osveži (Ctrl+R / ⌘R)',
  calculating: (n) =>
    n === 1 ? 'Računanje velikosti mape…' : `Računanje velikosti ${foldersGen(n)}…`,
  hiddenMarked: (n) =>
    `+${counted({
      one: 'označen, a skrit s filtrom',
      two: 'označena, a skrita s filtrom',
      few: 'označeni, a skriti s filtrom',
      other: 'označenih, a skritih s filtrom',
    })(n)}`,
  removing: 'Se odstranjuje…',
  arriving: {
    row: 'Se prenaša – še ni datoteka',
    processing: 'Preneseno – poteka obdelava…',
    of: (done, total) => `${done} od ${total}`,
    sofar: (done) => `doslej ${done}`,
  },
  runProgramTitle: 'Želite zagnati program?',
  runProgramMessage: 'Ta datoteka je program. Zaženite ga samo, če mu zaupate.',
  runProgramConfirm: 'Zaženi',
  pathInput: 'Pojdi na pot',
  pathPlaceholder: 'Mapa ali datoteka – datoteka se odpre (Shift+Enter: samo pojdi tja)',
  pathFieldHint:
    'Enter: pojdi v mapo; pot do datoteke datoteko tudi odpre kot dvoklik.\nShift+Enter: samo pojdi tja, nič se ne odpre.\nEsc: prekliči.',
  enterPathHint: (shortcut) =>
    (shortcut ? `Kliknite za vnos poti (${shortcut})` : 'Kliknite za vnos poti') +
    ' – pot do datoteke odpre datoteko',
  folderMenu: 'Mape: domov, pogoni, zavihki drugega podokna, priljubljene, nedavne',
  showHidden: 'Pokaži skrite datoteke',
  filter: 'Filter',
  filterPlaceholder: '*.txt -osnutek',
  quickSearch: {
    label: 'Hitro iskanje',
    placeholder: 'Hitro iskanje…',
    prevMatch: 'Prejšnji zadetek (↑)',
    nextMatch: 'Naslednji zadetek (↓)',
    toggleFilter: (isMac) =>
      isMac ? 'Filtriraj pogled (Ctrl+S / ⌘S)' : 'Filtriraj pogled (Ctrl+S)',
    close: 'Zapri hitro iskanje (Esc)',
    noMatch: 'Ni zadetka',
    count: (current, total) => (current > 0 ? `${current} / ${total}` : `${total}`),
  },
  folderMenuFilter: 'Filtriraj mape…',
  folderMenuNoMatch: 'Ni zadetkov',
  menuHome: 'Domov',
  menuOtherTabs: (side) => (side === 'left' ? 'Zavihki levega podokna' : 'Zavihki desnega podokna'),
  menuFavorites: 'Priljubljene',
  menuRecent: 'Nedavne',
  menuConnected: 'povezano',
  menuUnreachable: 'ni dosegljivo',
  menuEmpty: '(brez)',
  emptyFolder: 'Ta mapa je prazna.',
  noHits: 'Ni zadetkov (zaenkrat).',
  marked: 'označeno, ',
  lossyName: 'Ime vsebuje neveljavne znake – krmarjenje še ni podprto',
  columns: {
    name: 'Ime',
    ext: 'Konč.',
    size: 'Velikost',
    modified: 'Spremenjeno',
    folder: 'Mapa',
    path: 'Pot',
    group: 'Skupina',
    created: 'Ustvarjeno',
    accessed: 'Dostop',
    attrs: 'Atrib.',
    type: 'Vrsta',
  },
  types: { folder: 'Mapa', link: 'Povezava', file: 'Datoteka' },
  bytesTitle: (marked, total) =>
    `${formatCount(marked)} / ${formatCount(total)} ${form(total, { one: 'bajt', two: 'bajta', few: 'bajti', other: 'bajtov' })}`,
  // "12 MB v 3 / 5 datotekah, 0 / 2 mapah"
  status: {
    in: 'v',
    files: (n) => filesLoc(n),
    folders: (n) => foldersLoc(n),
  },
};
