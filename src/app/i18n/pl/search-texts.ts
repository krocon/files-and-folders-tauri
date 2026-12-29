import type { PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { SEARCH_EN } from '../../features/search/search-texts';

function pl(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n);
  if (a === 1) return one;
  const m10 = a % 10;
  const m100 = a % 100;
  return m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? few : many;
}

/** Polskie teksty wyszukiwania (design 015). */
export const search: PartialTranslation<typeof SEARCH_EN> = {
  header: (label) => `Wyszukiwanie: „${label}”`,
  headerTitle: 'Podwójne kliknięcie: zmień wyszukiwanie',
  inRoots: (roots) => (roots.length === 1 ? `w ${roots[0]}` : `w ${roots.length} folderach`),
  hits: (n) => `${formatCount(n)} ${pl(n, 'wynik', 'wyniki', 'wyników')}`,
  searching: 'Wyszukiwanie…',
  scanned: (dirs, ms) =>
    `${formatCount(dirs)} ${pl(dirs, 'folder', 'foldery', 'folderów')} · ${(ms / 1000).toFixed(1).replace('.', ',')} s`,
  truncated: (n) =>
    `zatrzymano przy ${formatCount(n)} ${Math.abs(n) === 1 ? 'wyniku' : 'wynikach'}`,
  unreadable: (n) =>
    `${n} ${pl(n, 'nieczytelny folder', 'nieczytelne foldery', 'nieczytelnych folderów')}`,
  cancelled: 'zatrzymano',
  stop: 'Zatrzymaj',
  again: 'Szukaj ponownie',
  gotoFile: 'Przejdź do pliku',
  finished: (hits, unreadable) =>
    `Wyszukiwanie zakończone: ${hits} ${pl(hits, 'wynik', 'wyniki', 'wyników')}` +
    (unreadable > 0
      ? `, ${unreadable} ${pl(unreadable, 'nieczytelny folder', 'nieczytelne foldery', 'nieczytelnych folderów')}`
      : ''),
  failed: (msg) => `Wyszukiwanie nie powiodło się: ${msg}`,
  title: 'Znajdź pliki',
  searchIn: 'Szukaj w',
  currentFolder: 'Bieżący folder',
  markedFolders: (n) =>
    `${n} ${pl(n, 'zaznaczony folder', 'zaznaczone foldery', 'zaznaczonych folderów')}`,
  name: 'Nazwa',
  namePlaceholder: '*.mp3;*.flac  (puste = wszystkie)',
  mode: 'Wzorzec',
  modes: { glob: 'Glob', regex: 'Regex', text: 'Tekst' },
  template: 'Szablon',
  templateNone: '– szablon –',
  caseSensitive: 'Uwzględniaj wielkość liter',
  wholeName: 'Cała nazwa',
  kinds: 'Rodzaje',
  files: 'Pliki',
  folders: 'Foldery',
  links: 'Łącza',
  size: 'Rozmiar',
  min: 'min.',
  max: 'maks.',
  modified: 'Zmodyfikowano',
  anyTime: 'kiedykolwiek',
  lastDays: 'w ciągu ostatnich',
  days: 'dni',
  between: 'między',
  and: 'a',
  content: 'Zawierające tekst',
  contentPlaceholder: 'tekst w pliku (opcjonalnie)',
  maxFileSize: 'maks. rozmiar pliku (MB)',
  hidden: 'Ukryte pozycje',
  followLinks: 'Podążaj za łączami',
  depth: 'Maks. głębokość',
  depthPlaceholder: 'wszystkie',
  excludes: 'Wyklucz',
  maxHits: 'Maks. wyników',
  newTab: 'Otwórz w nowej karcie',
  saveTemplate: 'Zapisz jako szablon…',
  templateName: 'Nazwa szablonu',
  deleteTemplate: (label) => `Usuń szablon „${label}”`,
  templatesFull: (max) =>
    `Maksymalnie ${max} ${pl(max, 'własny szablon', 'własne szablony', 'własnych szablonów')} – najpierw usuń jeden.`,
  templateSaved: (label) => `Zapisano szablon „${label}”.`,
  recent: 'Ostatnie wyszukiwania',
  find: 'Szukaj',
  cancel: 'Anuluj',
  noFolder: 'Brak folderu do przeszukania.',
  tooManyTabs: 'Otwarto zbyt wiele kart – najpierw zamknij kilka.',
  invalidNumber: 'Podaj liczbę.',
  tooLarge: (max) => `Maksymalnie ${formatCount(max)}.`,
  noKind: 'Wybierz co najmniej jeden rodzaj.',
  finderTitle: (root) => `Znajdź folder – ${root}`,
  filter: 'Filtr',
  filterPlaceholder: 'wpisz, aby filtrować (rozmyte)',
  folderColumn: 'Folder',
  open: 'Otwórz',
  finderCount: (shown, all) =>
    shown === all
      ? `${formatCount(all)} ${pl(all, 'folder', 'foldery', 'folderów')}`
      : `${formatCount(shown)} z ${formatCount(all)} ${Math.abs(all) === 1 ? 'folderu' : 'folderów'}`,
  depthAll: '∞',
  own: 'Własne',
  metaSection: 'Metadane (ExifTool)',
  metaTag: 'Znacznik',
  metaOperator: 'Operator',
  metaValue: 'Wartość',
  metaOperators: {
    exists: 'istnieje',
    missing: 'brakuje',
    equals: 'jest równe',
    contains: 'zawiera',
    regex: 'pasuje (wyrażenie regularne)',
    gt: 'większe niż',
    lt: 'mniejsze niż',
    before: 'przed',
    after: 'po',
  },
  metaDatePlaceholder: 'RRRR-MM-DD',
  metaHelp: 'Pasować mogą tylko pliki. Wiersz bez znacznika nie jest używany.',
  metaBlocked: 'Te warunki wymagają ExifTool. Zainstaluj go lub usuń warunki.',
  metaClear: 'Usuń warunki',
  metaSeeSection: 'Zobacz „Metadane (ExifTool)” powyżej.',
  metaProblems: {
    invalidKey: 'Wpisz znacznik, np. Artist, EXIF:Model lub @taken.',
    barredGroup: 'Tej grupy nie można użyć w warunku.',
    emptyValue: 'Wpisz wartość.',
    metaNumber: 'Wpisz liczbę.',
    invalidDate: 'Wpisz prawidłową datę w formacie RRRR-MM-DD.',
  },
  metaChecked: (n) => `Pliki sprawdzone pod kątem metadanych: ${formatCount(n)}`,
  metaLimit: (max) =>
    `zatrzymano po sprawdzeniu metadanych w ${formatCount(max)} plikach – zawęź wyszukiwanie`,
};
