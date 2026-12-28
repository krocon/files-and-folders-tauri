import { localeFor, type PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { TEXTS_EN } from '../../features/workspace/texts';
import { form } from './words';

export const workspace: PartialTranslation<typeof TEXTS_EN> = {
  sideName: (side: 'left' | 'right') => (side === 'left' ? 'Lijevi panel' : 'Desni panel'),
  pathLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Putanja, lijevi panel' : 'Putanja, desni panel',
  tabsLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Kartice, lijevi panel' : 'Kartice, desni panel',
  homeFolder: 'lična fascikla',
  homeTitle: 'Lična fascikla',
  favoriteAdd: 'Dodaj u omiljene',
  favoriteRemove: 'Ukloni iz omiljenih',
  newTab: 'Dupliraj karticu',
  closeTab: 'Zatvori karticu',
  tabMenu: {
    reload: 'Osvježi',
    close: 'Zatvori karticu',
    moveToOther: (side: 'left' | 'right') =>
      side === 'left' ? 'Premjesti karticu u desni panel' : 'Premjesti karticu u lijevi panel',
    cloneToOther: (side: 'left' | 'right') =>
      side === 'left' ? 'Dupliraj karticu u desni panel' : 'Dupliraj karticu u lijevi panel',
    moveLeft: 'Pomjeri karticu ulijevo',
    moveRight: 'Pomjeri karticu udesno',
    history: 'Istorija',
  },
  tabDrag: {
    label: (copy: boolean, title: string, side: 'left' | 'right', position: number) =>
      `${copy ? 'Kopiraj' : 'Premjesti'} karticu ${title} → ${side === 'left' ? 'lijevo' : 'desno'}, mjesto ${position}`,
    noTarget: (title: string) => `Kartica ${title} – ovdje nema odredišta`,
    lastTab: (isMac: boolean) =>
      `Posljednja kartica strane ostaje – ${isMac ? '⌥' : 'Ctrl'}: kopiraj je`,
    full: 'Ta strana već ima najveći broj kartica',
    hint: (isMac: boolean) => `${isMac ? '⌥' : 'Ctrl'}: kopiraj · Esc: otkaži`,
  },
  splitter: 'Razdvajač panela (dvoklik: 50 / 50)',
  dismiss: 'Sakrij',
  missing: {
    volume: (name: string) => `Disk „${name}“ nije povezan.`,
    network: 'Fascikla nije pronađena na mrežnom disku – možda samo trenutno nije dostupna.',
    removeFavorite: 'Ukloni iz omiljenih',
    goTo: (name: string) => `Idi na „${name}“`,
    retry: 'Pokušaj ponovo',
  },
  sessionLoadFailed: 'Sačuvanu sesiju nije bilo moguće učitati.',
  sessionSaveFailed: 'Sesiju nije bilo moguće sačuvati:',
  folderMemoryBroken: (bad: string | null) =>
    bad
      ? `Memorija fascikli (folder-memory.json) nije bila ispravna i sačuvana je kao ${bad}; počinje prazna.`
      : 'Memorija fascikli (folder-memory.json) nije bila ispravna; počinje prazna i ne čuva se u ovoj sesiji.',
  folderMemoryUnreadable:
    'Memoriju fascikli (folder-memory.json) nije bilo moguće pročitati; ne čuva se u ovoj sesiji.',
  folderMemorySaveFailed: 'Memoriju fascikli nije bilo moguće sačuvati:',
  folderReplaced: (from: string, to: string) =>
    `Fascikla više ne postoji: ${from} – umjesto nje je prikazano ${to}.`,
  comingIn: (prompt: string) => `Stiže u promptu ${prompt}`,
  loading: 'Učitavanje…',
  slowFolder: 'Fascikla sporo odgovara…',
  cancelLoading: 'Otkaži',
  cancelHint: 'Esc',
  openCancelled: 'Otvaranje fascikle je otkazano.',
  retry: 'Pokušaj ponovo',
  refreshing: 'osvježavanje…',
  cachedAt: (at: Date) =>
    `stanje u ${at.toLocaleTimeString(localeFor('cnr'), { hour: '2-digit', minute: '2-digit' })} · provjeravanje…`,
  cachedTitle: (at: Date) =>
    `Prikazano iz memorije (${at.toLocaleString(localeFor('cnr'))}) – fascikla se ponovo čita. Brisanje, premještanje i preimenovanje čekaju dok se to ne završi.`,
  cachedAnnounce: 'Prikazano iz memorije, fascikla se provjerava.',
  unchecked: 'fascikla se još provjerava – pokušajte ponovo za trenutak',
  unreadable: (n: number) => `nije čitljivo: ${n}`,
  notWatched: (reason: string | null) =>
    reason === 'network'
      ? 'ne osvježava se automatski (mrežni disk)'
      : 'ne osvježava se automatski',
  slowWatched: 'automatsko osvježavanje periodičnom provjerom',
  watchHint: 'Osvježite radnjom „Osvježi“ (Ctrl+R / ⌘R)',
  calculating: (n: number) =>
    n === 1
      ? 'Izračunavanje veličine fascikle…'
      : `Izračunavanje veličine za ${n} ${form(n, {
          one: 'fasciklu',
          few: 'fascikle',
          other: 'fascikli',
        })}…`,
  hiddenMarked: (n: number) => `+${n} označeno, ali sakriveno filterom`,
  removing: 'Uklanja se…',
  arriving: {
    row: 'Preuzima se – još nije datoteka',
    processing: 'Preuzeto – obrađuje se…',
    of: (done: string, total: string) => `${done} od ${total}`,
    sofar: (done: string) => `do sada ${done}`,
  },
  runProgramTitle: 'Pokrenuti program?',
  runProgramMessage: 'Ova datoteka je program. Pokrenite ga samo ako mu vjerujete.',
  runProgramConfirm: 'Pokreni',
  pathInput: 'Idi na putanju',
  pathPlaceholder: 'Fascikla ili datoteka – datoteka se otvara (Shift+Enter: samo idi tamo)',
  pathFieldHint:
    'Enter: idi u fasciklu; putanja datoteke ujedno otvara datoteku kao dvoklik.\nShift+Enter: samo idi tamo, ništa se ne otvara.\nEsc: otkaži.',
  enterPathHint: (shortcut: string) =>
    (shortcut
      ? `Kliknite da biste unijeli putanju (${shortcut})`
      : 'Kliknite da biste unijeli putanju') + ' – putanja datoteke otvara datoteku',
  folderMenu: 'Fascikle: lična, diskovi, kartice drugog panela, omiljene, nedavne',
  showHidden: 'Prikaži skrivene datoteke',
  filter: 'Filter',
  filterPlaceholder: '*.txt -draft',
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
  menuFavorites: 'Omiljeno',
  menuRecent: 'Nedavno',
  menuConnected: 'povezano',
  menuUnreachable: 'nije dostupno',
  menuEmpty: '(nema)',
  emptyFolder: 'Ova fascikla je prazna.',
  noHits: '(Još) nema pogodaka.',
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
    created: 'Napravljeno',
    accessed: 'Pristupljeno',
    attrs: 'Atr.',
    type: 'Tip',
  },
  types: { folder: 'Fascikla', link: 'Veza', file: 'Datoteka' },
  bytesTitle: (marked: number, total: number) =>
    `${formatCount(marked)} / ${formatCount(total)} ${form(total, {
      one: 'bajt',
      few: 'bajta',
      other: 'bajtova',
    })}`,
  status: {
    in: 'u',
    // after "u" (locative)
    files: (n: number) =>
      `${n} ${form(n, { one: 'datoteci', few: 'datoteke', other: 'datoteka' })}`,
    folders: (n: number) =>
      `${n} ${form(n, { one: 'fascikli', few: 'fascikle', other: 'fascikli' })}`,
  },
};
