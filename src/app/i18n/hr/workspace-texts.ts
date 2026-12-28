import { localeFor, type PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { TEXTS_EN } from '../../features/workspace/texts';
import { files, folders, foldersGen, form } from './words';

/**
 * User-facing texts of the window skeleton, kept in one place so that prompt
 * 015 (i18n) can translate them.
 */
export const workspace: PartialTranslation<typeof TEXTS_EN> = {
  sideName: (side) => (side === 'left' ? 'Lijevi panel' : 'Desni panel'),
  pathLabel: (side) => (side === 'left' ? 'Putanja, lijevi panel' : 'Putanja, desni panel'),
  tabsLabel: (side) => (side === 'left' ? 'Kartice, lijevi panel' : 'Kartice, desni panel'),
  homeFolder: 'osobna mapa',
  homeTitle: 'Osobna mapa',
  favoriteAdd: 'Dodaj u favorite',
  favoriteRemove: 'Ukloni iz favorita',
  newTab: 'Dupliciraj karticu',
  closeTab: 'Zatvori karticu',
  tabMenu: {
    reload: 'Ponovno učitaj',
    close: 'Zatvori karticu',
    moveToOther: (side) =>
      side === 'left' ? 'Premjesti karticu u desni panel' : 'Premjesti karticu u lijevi panel',
    cloneToOther: (side) =>
      side === 'left' ? 'Dupliciraj karticu u desni panel' : 'Dupliciraj karticu u lijevi panel',
    moveLeft: 'Pomakni karticu ulijevo',
    moveRight: 'Pomakni karticu udesno',
    history: 'Povijest',
  },
  /** Dragging tabs (design 031 E2–E4). */
  tabDrag: {
    label: (copy, title, side, position) =>
      `${copy ? 'Kopiraj' : 'Premjesti'} karticu ${title} → ${side === 'left' ? 'lijevo' : 'desno'}, položaj ${position}`,
    noTarget: (title) => `Kartica ${title} – ovdje nema odredišta`,
    lastTab: (isMac) => `Posljednja kartica strane ostaje – ${isMac ? '⌥' : 'Ctrl'}: kopiraj je`,
    full: 'Ta strana već ima najveći broj kartica',
    hint: (isMac) => `${isMac ? '⌥' : 'Ctrl'}: kopiraj · Esc: odustani`,
  },
  splitter: 'Razdjelnik panela (dvostruki klik: 50 / 50)',
  dismiss: 'Zatvori',
  /** A folder that is not there (a favourite, a recent folder): ways out in the error banner. */
  missing: {
    volume: (name) => `Pogon „${name}” nije povezan.`,
    network: 'Mapa nije pronađena na mrežnom pogonu – možda samo trenutačno nije dostupna.',
    removeFavorite: 'Ukloni iz favorita',
    goTo: (name) => `Idi na „${name}”`,
    retry: 'Pokušaj ponovno',
  },
  sessionLoadFailed: 'Spremljena sesija nije se mogla učitati.',
  sessionSaveFailed: 'Sesija se nije mogla spremiti:',
  /** Design 027: `folder-memory.json`. */
  folderMemoryBroken: (bad) =>
    bad
      ? `Pamćenje mapa (folder-memory.json) nije bilo valjano i sačuvano je kao ${bad}; počinje prazno.`
      : 'Pamćenje mapa (folder-memory.json) nije bilo valjano; počinje prazno i u ovoj se sesiji ne sprema.',
  folderMemoryUnreadable:
    'Pamćenje mapa (folder-memory.json) nije se moglo pročitati; u ovoj se sesiji ne sprema.',
  folderMemorySaveFailed: 'Pamćenje mapa nije se moglo spremiti:',
  folderReplaced: (from, to) => `Mapa više ne postoji: ${from} – umjesto nje prikazuje se ${to}.`,
  comingIn: (prompt) => `U pripremi (prompt ${prompt})`,
  loading: 'Učitavanje…',
  /** Design 029 E4/E5: a folder that is slow to open. */
  slowFolder: 'Mapa sporo odgovara…',
  cancelLoading: 'Prekini',
  cancelHint: 'Esc',
  openCancelled: 'Otvaranje mape je prekinuto.',
  retry: 'Pokušaj ponovno',
  refreshing: 'osvježavanje…',
  /** Design 030 E3/E4: a listing from the cache, not checked yet. */
  cachedAt: (at) =>
    `stanje u ${at.toLocaleTimeString(localeFor('hr'), { hour: '2-digit', minute: '2-digit' })} · provjera…`,
  cachedTitle: (at) =>
    `Prikazano iz memorije (${at.toLocaleString(localeFor('hr'))}) – mapa se ponovno čita. Brisanje, premještanje i preimenovanje dotad čekaju.`,
  cachedAnnounce: 'Prikazano iz memorije, mapa se provjerava.',
  unchecked: 'mapa se još provjerava – pokušajte ponovno za koji trenutak',
  unreadable: (n) => `nečitljivo: ${n}`,
  /** Folder watching (design 012 E2). */
  notWatched: (reason) =>
    reason === 'network'
      ? 'ne osvježava se automatski (mrežni pogon)'
      : 'ne osvježava se automatski',
  slowWatched: 'automatsko osvježavanje povremenom provjerom',
  watchHint: 'Ponovno učitajte radnjom Ponovno učitaj (Ctrl+R / ⌘R)',
  calculating: (n) =>
    n === 1 ? 'Izračunavanje veličine mape…' : `Izračunavanje veličina ${foldersGen(n)}…`,
  hiddenMarked: (n) =>
    `+${n} ${form(n, { one: 'označena, ali skrivena filtrom', few: 'označene, ali skrivene filtrom', other: 'označenih, ali skrivenih filtrom' })}`,
  removing: 'Uklanja se…',
  /** The row of a file a download is writing (setting `view.downloadRows`). */
  arriving: {
    row: 'Preuzima se – još nije datoteka',
    processing: 'Preuzeto – obrađuje se…',
    of: (done, total) => `${done} od ${total}`,
    sofar: (done) => `dosad ${done}`,
  },
  runProgramTitle: 'Pokrenuti program?',
  runProgramMessage: 'Ova je datoteka program. Pokrenite ga samo ako mu vjerujete.',
  runProgramConfirm: 'Pokreni',
  pathInput: 'Idi na putanju',
  /** Placeholder of the path field (079): what Enter does with a file path. */
  pathPlaceholder: 'Mapa ili datoteka – datoteka se otvara (Shift+Enter: samo idi tamo)',
  /** Tooltip of the path field (079). */
  pathFieldHint:
    'Enter: idi u mapu; putanja datoteke uz to otvara datoteku kao dvostruki klik.\nShift+Enter: samo idi tamo, ništa se ne otvara.\nEsc: odustani.',
  enterPathHint: (shortcut) =>
    (shortcut
      ? `Kliknite da biste unijeli putanju (${shortcut})`
      : 'Kliknite da biste unijeli putanju') + ' – putanja datoteke otvara datoteku',
  folderMenu: 'Mape: osobna mapa, pogoni, kartice drugog panela, favoriti, nedavno',
  showHidden: 'Prikaži skrivene datoteke',
  filter: 'Filtar',
  filterPlaceholder: '*.txt -skica',
  /** Total Commander-style Quick Search bar at the bottom of the file list. */
  quickSearch: {
    label: 'Brzo traženje',
    placeholder: 'Brzo traženje…',
    prevMatch: 'Prethodno podudaranje (↑)',
    nextMatch: 'Sljedeće podudaranje (↓)',
    toggleFilter: (isMac) =>
      isMac ? 'Filtriraj prikaz (Ctrl+S / ⌘S)' : 'Filtriraj prikaz (Ctrl+S)',
    close: 'Zatvori brzo traženje (Esc)',
    noMatch: 'Nema podudaranja',
    count: (current, total) => (current > 0 ? `${current} / ${total}` : `${total}`),
  },
  folderMenuFilter: 'Filtriraj mape…',
  folderMenuNoMatch: 'Nema podudaranja',
  menuHome: 'Osobna mapa',
  menuOtherTabs: (side) => (side === 'left' ? 'Kartice lijevog panela' : 'Kartice desnog panela'),
  menuFavorites: 'Favoriti',
  menuRecent: 'Nedavno',
  menuConnected: 'povezano',
  menuUnreachable: 'nedostupno',
  menuEmpty: '(ništa)',
  emptyFolder: 'Ova je mapa prazna.',
  noHits: '(Još) nema rezultata.',
  /** Screen-reader prefix of a marked row. */
  marked: 'označeno, ',
  lossyName: 'Naziv sadrži nevaljane znakove – navigacija još nije podržana',
  columns: {
    name: 'Naziv',
    ext: 'Nast.',
    size: 'Veličina',
    modified: 'Izmijenjeno',
    folder: 'Mapa',
    path: 'Putanja',
    group: 'Grupa',
    created: 'Stvoreno',
    accessed: 'Pristup',
    attrs: 'Atrib.',
    type: 'Vrsta',
  },
  /** The "Type" column (design 041 E2). */
  types: { folder: 'Mapa', link: 'Poveznica', file: 'Datoteka' },
  bytesTitle: (marked, total) =>
    `${formatCount(marked)} / ${formatCount(total)} ${form(total, { one: 'bajt', few: 'bajta', other: 'bajtova' })}`,
  status: {
    in: 'u',
    files: (n) => files(n),
    folders: (n) => folders(n),
  },
};
