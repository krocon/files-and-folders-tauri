import { localeFor, type PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { TEXTS_EN } from '../../features/workspace/texts';
import { dirs, form } from './words';

export const workspace: PartialTranslation<typeof TEXTS_EN> = {
  sideName: (side: 'left' | 'right') => (side === 'left' ? 'Lijevi panel' : 'Desni panel'),
  pathLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Putanja, lijevi panel' : 'Putanja, desni panel',
  tabsLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Kartice, lijevi panel' : 'Kartice, desni panel',
  homeFolder: 'lična fascikla',
  homeTitle: 'Lična fascikla',
  favoriteAdd: 'Dodaj u favorite',
  favoriteRemove: 'Ukloni iz favorita',
  newTab: 'Kloniraj karticu',
  closeTab: 'Zatvori karticu',
  tabMenu: {
    reload: 'Učitaj ponovo',
    close: 'Zatvori karticu',
    moveToOther: (side: 'left' | 'right') =>
      side === 'left' ? 'Premjesti karticu u desni panel' : 'Premjesti karticu u lijevi panel',
    cloneToOther: (side: 'left' | 'right') =>
      side === 'left' ? 'Kloniraj karticu u desni panel' : 'Kloniraj karticu u lijevi panel',
    moveLeft: 'Premjesti karticu ulijevo',
    moveRight: 'Premjesti karticu udesno',
    history: 'Historija',
  },
  /** Dragging tabs (design 031 E2–E4). */
  tabDrag: {
    label: (copy: boolean, title: string, side: 'left' | 'right', position: number) =>
      `${copy ? 'Kopiraj' : 'Premjesti'} karticu ${title} → ${side === 'left' ? 'lijevo' : 'desno'}, položaj ${position}`,
    noTarget: (title: string) => `Kartica ${title} – ovdje nema odredišta`,
    lastTab: (isMac: boolean) =>
      `Posljednja kartica strane ostaje – ${isMac ? '⌥' : 'Ctrl'}: kopiraj je`,
    full: 'Ta strana već ima najveći broj kartica',
    hint: (isMac: boolean) => `${isMac ? '⌥' : 'Ctrl'}: kopiraj · Esc: otkaži`,
  },
  splitter: 'Razdjelnik panela (dvostruki klik: 50 / 50)',
  dismiss: 'Zatvori',
  /** A folder that is not there (a favourite, a recent folder): ways out in the error banner. */
  missing: {
    volume: (name: string) => `Disk „${name}” nije povezan.`,
    network: 'Fascikla nije pronađena na mrežnom disku – možda je samo trenutno nedostupna.',
    removeFavorite: 'Ukloni iz favorita',
    goTo: (name: string) => `Idi na „${name}”`,
    retry: 'Pokušaj ponovo',
  },
  sessionLoadFailed: 'Sačuvanu sesiju nije moguće učitati.',
  sessionSaveFailed: 'Sesiju nije moguće sačuvati:',
  /** Design 027: `folder-memory.json`. */
  folderMemoryBroken: (bad: string | null) =>
    bad
      ? `Memorija fascikli (folder-memory.json) bila je neispravna i sačuvana je kao ${bad}; počinje prazna.`
      : 'Memorija fascikli (folder-memory.json) bila je neispravna; počinje prazna i u ovoj sesiji se ne čuva.',
  folderMemoryUnreadable:
    'Memoriju fascikli (folder-memory.json) nije moguće pročitati; u ovoj sesiji se ne čuva.',
  folderMemorySaveFailed: 'Memoriju fascikli nije moguće sačuvati:',
  folderReplaced: (from: string, to: string) =>
    `Fascikla više ne postoji: ${from} – umjesto nje prikazuje se ${to}.`,
  comingIn: (prompt: string) => `Dolazi u promptu ${prompt}`,
  loading: 'Učitavanje…',
  /** Design 029 E4/E5: a folder that is slow to open. */
  slowFolder: 'Fascikla sporo odgovara…',
  cancelLoading: 'Otkaži',
  cancelHint: 'Esc',
  openCancelled: 'Otvaranje fascikle je otkazano.',
  retry: 'Pokušaj ponovo',
  refreshing: 'osvježavanje…',
  /** Design 030 E3/E4: a listing from the cache, not checked yet. */
  cachedAt: (at: Date) =>
    `stanje u ${at.toLocaleTimeString(localeFor('bs'), { hour: '2-digit', minute: '2-digit' })} · provjera…`,
  cachedTitle: (at: Date) =>
    `Prikazano iz memorije (${at.toLocaleString(localeFor('bs'))}) – fascikla se ponovo čita. Brisanje, premještanje i preimenovanje do tada čekaju.`,
  cachedAnnounce: 'Prikazano iz memorije, fascikla se provjerava.',
  unchecked: 'fascikla se još provjerava – pokušajte ponovo za trenutak',
  unreadable: (n: number) => `nečitljivo: ${n}`,
  /** Folder watching (design 012 E2). */
  notWatched: (reason: string | null) =>
    reason === 'network'
      ? 'ne osvježava se automatski (mrežni disk)'
      : 'ne osvježava se automatski',
  slowWatched: 'automatsko osvježavanje redovnim provjeravanjem',
  watchHint: 'Osvježite akcijom Učitaj ponovo (Ctrl+R / ⌘R)',
  calculating: (n: number) =>
    n === 1 ? 'Izračunavanje veličine fascikle…' : `Izračunavanje veličine (${dirs(n)})…`,
  hiddenMarked: (n: number) => `+${n} označeno, ali skriveno filterom`,
  removing: 'Uklanja se…',
  /** The row of a file a download is writing (setting `view.downloadRows`). */
  arriving: {
    row: 'Preuzima se – još nije datoteka',
    processing: 'Preuzeto – obrađuje se…',
    of: (done: string, total: string) => `${done} od ${total}`,
    sofar: (done: string) => `dosad ${done}`,
  },
  runProgramTitle: 'Pokrenuti program?',
  runProgramMessage: 'Ova datoteka je program. Pokrenite ga samo ako mu vjerujete.',
  runProgramConfirm: 'Pokreni',
  pathInput: 'Idi na putanju',
  /** Placeholder of the path field (079): what Enter does with a file path. */
  pathPlaceholder: 'Fascikla ili datoteka – datoteka se otvara (Shift+Enter: samo idi tamo)',
  /** Tooltip of the path field (079). */
  pathFieldHint:
    'Enter: idi u fasciklu; putanja datoteke je i otvara, kao dvostruki klik.\nShift+Enter: samo idi tamo, ništa se ne otvara.\nEsc: otkaži.',
  enterPathHint: (shortcut: string) =>
    (shortcut ? `Kliknite da unesete putanju (${shortcut})` : 'Kliknite da unesete putanju') +
    ' – putanja datoteke otvara datoteku',
  folderMenu: 'Fascikle: lična, diskovi, kartice drugog panela, favoriti, nedavno',
  showHidden: 'Prikaži skrivene datoteke',
  filter: 'Filter',
  filterPlaceholder: '*.txt -skica',
  /** Total Commander-style Quick Search bar at the bottom of the file list. */
  quickSearch: {
    label: 'Brza pretraga',
    placeholder: 'Brza pretraga…',
    prevMatch: 'Prethodno podudaranje (↑)',
    nextMatch: 'Sljedeće podudaranje (↓)',
    toggleFilter: (isMac: boolean) =>
      isMac ? 'Filtriraj prikaz (Ctrl+S / ⌘S)' : 'Filtriraj prikaz (Ctrl+S)',
    close: 'Zatvori brzu pretragu (Esc)',
    noMatch: 'Nema podudaranja',
    count: (current: number, total: number) => (current > 0 ? `${current} / ${total}` : `${total}`),
  },
  folderMenuFilter: 'Filtriraj fascikle…',
  folderMenuNoMatch: 'Nema podudaranja',
  menuHome: 'Lična fascikla',
  menuOtherTabs: (side: 'left' | 'right') =>
    side === 'left' ? 'Kartice lijevog panela' : 'Kartice desnog panela',
  menuFavorites: 'Favoriti',
  menuRecent: 'Nedavno',
  menuConnected: 'povezano',
  menuUnreachable: 'nije dostupno',
  menuEmpty: '(nema)',
  emptyFolder: 'Ova fascikla je prazna.',
  noHits: '(Još) nema rezultata.',
  /** Screen-reader prefix of a marked row. */
  marked: 'označeno, ',
  lossyName: 'Ime sadrži neispravne znakove – navigacija još nije podržana',
  columns: {
    name: 'Ime',
    ext: 'Ekst.',
    size: 'Veličina',
    modified: 'Izmijenjeno',
    folder: 'Fascikla',
    path: 'Putanja',
    group: 'Grupa',
    created: 'Kreirano',
    accessed: 'Pristupljeno',
    attrs: 'Atr.',
    type: 'Vrsta',
  },
  /** The "Type" column (design 041 E2). */
  types: { folder: 'Fascikla', link: 'Link', file: 'Datoteka' },
  bytesTitle: (marked: number, total: number) =>
    `${formatCount(marked)} / ${formatCount(total)} ${form(total, {
      one: 'bajt',
      few: 'bajta',
      other: 'bajtova',
    })}`,
  status: {
    in: 'u',
    // after „u” (locative)
    files: (n: number) =>
      `${n} ${form(n, { one: 'datoteci', few: 'datoteke', other: 'datoteka' })}`,
    folders: (n: number) =>
      `${n} ${form(n, { one: 'fascikli', few: 'fascikle', other: 'fascikli' })}`,
  },
};
