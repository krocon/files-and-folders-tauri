import { localeFor, type PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { TEXTS_EN } from '../../features/workspace/texts';

function pl(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n);
  if (a === 1) return one;
  const m10 = a % 10;
  const m100 = a % 100;
  return m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? few : many;
}

/** Polskie teksty szkieletu okna (design 015). */
export const workspace: PartialTranslation<typeof TEXTS_EN> = {
  sideName: (side) => (side === 'left' ? 'Lewy panel' : 'Prawy panel'),
  pathLabel: (side) => (side === 'left' ? 'Ścieżka, lewy panel' : 'Ścieżka, prawy panel'),
  tabsLabel: (side) => (side === 'left' ? 'Karty, lewy panel' : 'Karty, prawy panel'),
  homeFolder: 'folder domowy',
  homeTitle: 'Start',
  favoriteAdd: 'Dodaj do ulubionych',
  favoriteRemove: 'Usuń z ulubionych',
  newTab: 'Klonuj kartę',
  closeTab: 'Zamknij kartę',
  tabMenu: {
    reload: 'Odśwież',
    close: 'Zamknij kartę',
    moveToOther: (side) =>
      side === 'left' ? 'Przenieś kartę na prawy panel' : 'Przenieś kartę na lewy panel',
    cloneToOther: (side) =>
      side === 'left' ? 'Klonuj kartę na prawy panel' : 'Klonuj kartę na lewy panel',
    moveLeft: 'Przenieś kartę w lewo',
    moveRight: 'Przenieś kartę w prawo',
    history: 'Historia',
  },
  tabDrag: {
    label: (copy, title, side, position) =>
      `${copy ? 'Kopiuj' : 'Przenieś'} kartę ${title} → ${side === 'left' ? 'lewa' : 'prawa'}, pozycja ${position}`,
    noTarget: (title) => `Karta ${title} – tutaj brak celu`,
    lastTab: (isMac) =>
      `Ostatnia karta po jednej stronie pozostaje – ${isMac ? '⌥' : 'Ctrl'}: kopiuj`,
    full: 'Ta strona ma już maksymalną liczbę kart',
    hint: (isMac) => `${isMac ? '⌥' : 'Ctrl'}: kopiuj · Esc: anuluj`,
  },
  splitter: 'Rozdzielacz paneli (podwójne kliknięcie: 50 / 50)',
  dismiss: 'Zamknij',
  missing: {
    volume: (name) => `Dysk „${name}” nie jest podłączony.`,
    network:
      'Nie znaleziono folderu na dysku sieciowym – być może jest tylko chwilowo niedostępny.',
    removeFavorite: 'Usuń z ulubionych',
    goTo: (name) => `Przejdź do „${name}”`,
    retry: 'Ponów',
  },
  sessionLoadFailed: 'Nie udało się wczytać zapisanej sesji.',
  sessionSaveFailed: 'Nie udało się zapisać sesji:',
  folderMemoryBroken: (bad) =>
    bad
      ? `Pamięć folderów (folder-memory.json) była nieprawidłowa i została zachowana jako ${bad}; zaczyna się pusta.`
      : 'Pamięć folderów (folder-memory.json) była nieprawidłowa; zaczyna się pusta i nie jest zapisywana w tej sesji.',
  folderMemoryUnreadable:
    'Nie udało się odczytać pamięci folderów (folder-memory.json); nie jest zapisywana w tej sesji.',
  folderMemorySaveFailed: 'Nie udało się zapisać pamięci folderów:',
  folderReplaced: (from, to) => `Folder już nie istnieje: ${from} – pokazano ${to}.`,
  comingIn: (prompt) => `Pojawi się w prompcie ${prompt}`,
  loading: 'Wczytywanie…',
  slowFolder: 'Folder wolno odpowiada…',
  cancelLoading: 'Anuluj',
  cancelHint: 'Esc',
  openCancelled: 'Otwieranie folderu zostało anulowane.',
  retry: 'Spróbuj ponownie',
  refreshing: 'odświeżanie…',
  cachedAt: (at) =>
    `stan z ${at.toLocaleTimeString(localeFor('pl'), { hour: '2-digit', minute: '2-digit' })} · sprawdzanie…`,
  cachedTitle: (at) =>
    `Wyświetlono z pamięci (${at.toLocaleString(localeFor('pl'))}) – folder jest ponownie odczytywany. Usuwanie, przenoszenie i zmiana nazw zaczekają do tego czasu.`,
  cachedAnnounce: 'Wyświetlono z pamięci, trwa sprawdzanie folderu.',
  unchecked: 'folder jest jeszcze sprawdzany – spróbuj ponownie za chwilę',
  unreadable: (n) => `${n} ${pl(n, 'nieczytelny', 'nieczytelne', 'nieczytelnych')}`,
  notWatched: (reason) =>
    reason === 'network'
      ? 'brak automatycznego odświeżania (dysk sieciowy)'
      : 'brak automatycznego odświeżania',
  slowWatched: 'automatyczne odświeżanie przez odpytywanie',
  watchHint: 'Odśwież za pomocą akcji Odśwież (Ctrl+R / ⌘R)',
  calculating: (n) =>
    n === 1 ? 'Obliczanie rozmiaru folderu…' : `Obliczanie rozmiaru ${n} folderów…`,
  hiddenMarked: (n) =>
    `+${n} ${pl(n, 'zaznaczony, lecz odfiltrowany', 'zaznaczone, lecz odfiltrowane', 'zaznaczonych, lecz odfiltrowanych')}`,
  removing: 'Usuwanie…',
  arriving: {
    row: 'Pobieranie – jeszcze nie jest plikiem',
    processing: 'Pobrano – przetwarzanie…',
    of: (done, total) => `${done} z ${total}`,
    sofar: (done) => `dotąd ${done}`,
  },
  runProgramTitle: 'Uruchomić program?',
  runProgramMessage: 'Ten plik jest programem. Uruchom go tylko, jeśli mu ufasz.',
  runProgramConfirm: 'Uruchom',
  pathInput: 'Przejdź do ścieżki',
  pathPlaceholder: 'Folder lub plik – plik zostanie otwarty (Shift+Enter: tylko przejdź)',
  pathFieldHint:
    'Enter: przejdź do folderu; ścieżka do pliku również go otwiera jak podwójne kliknięcie.\nShift+Enter: tylko przejdź, nic nie zostanie otwarte.\nEsc: anuluj.',
  enterPathHint: (shortcut) =>
    (shortcut ? `Kliknij, aby wpisać ścieżkę (${shortcut})` : 'Kliknij, aby wpisać ścieżkę') +
    ' – ścieżka do pliku otwiera plik',
  folderMenu: 'Foldery: domowy, dyski, karty drugiego panelu, ulubione, ostatnie',
  showHidden: 'Pokaż ukryte pliki',
  filter: 'Filtr',
  filterPlaceholder: '*.txt -szkic',
  quickSearch: {
    label: 'Szybkie wyszukiwanie',
    placeholder: 'Szybkie wyszukiwanie…',
    prevMatch: 'Poprzednie dopasowanie (↑)',
    nextMatch: 'Następne dopasowanie (↓)',
    toggleFilter: (isMac) => (isMac ? 'Filtruj widok (Ctrl+S / ⌘S)' : 'Filtruj widok (Ctrl+S)'),
    close: 'Zamknij szybkie wyszukiwanie (Esc)',
    noMatch: 'Brak dopasowań',
    count: (current, total) => (current > 0 ? `${current} / ${total}` : `${total}`),
  },
  folderMenuFilter: 'Filtruj foldery…',
  folderMenuNoMatch: 'Brak dopasowań',
  menuHome: 'Domowy',
  menuOtherTabs: (side) => (side === 'left' ? 'Karty lewego panelu' : 'Karty prawego panelu'),
  menuFavorites: 'Ulubione',
  menuRecent: 'Ostatnie',
  menuConnected: 'podłączony',
  menuUnreachable: 'nieosiągalny',
  menuEmpty: '(brak)',
  emptyFolder: 'Ten folder jest pusty.',
  noHits: 'Brak wyników (jak dotąd).',
  marked: 'zaznaczono, ',
  lossyName: 'Nazwa zawiera nieprawidłowe znaki – nawigacja nie jest jeszcze obsługiwana',
  columns: {
    name: 'Nazwa',
    ext: 'Rozsz.',
    size: 'Rozmiar',
    modified: 'Zmodyfikowano',
    folder: 'Folder',
    path: 'Ścieżka',
    group: 'Grupa',
    created: 'Utworzono',
    accessed: 'Dostęp',
    attrs: 'Atryb.',
    type: 'Typ',
  },
  types: { folder: 'Folder', link: 'Łącze', file: 'Plik' },
  bytesTitle: (marked, total) =>
    `${formatCount(marked)} / ${formatCount(total)} ${pl(total, 'bajt', 'bajty', 'bajtów')}`,
  status: {
    in: 'w',
    files: (n) => (Math.abs(n) === 1 ? `${n} pliku` : `${n} plikach`),
    folders: (n) => (Math.abs(n) === 1 ? `${n} folderze` : `${n} folderach`),
  },
};
