import type { PartialTranslation } from '../../core/i18n/i18n';
import { formatCount, formatSize } from '../../shared/format';
import type { PV_EN } from '../../features/preview/preview-texts';

const plForm = (n: number, one: string, few: string, many: string): string => {
  const abs = Math.abs(n);
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  if (abs === 1) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
};

/** Polskie teksty podglądu, szybkiego podglądu i właściwości (design 015). */
export const preview: PartialTranslation<typeof PV_EN> = {
  viewTitle: (name) => `Podgląd – ${name}`,
  propertiesTitle: (name) => `Właściwości – ${name}`,
  position: (i, n) => `${i} / ${n}`,
  previous: 'Poprzedni plik (←)',
  next: 'Następny plik (→)',
  encoding: 'Kodowanie',
  auto: (detected) => (detected ? `Auto (${detected})` : 'Auto'),
  mode: 'Pokaż jako',
  modes: { auto: 'Automatycznie', text: 'Tekst', hex: 'Hex' },
  wrap: 'Zawijaj wiersze',
  find: 'Znajdź',
  findPlaceholder: 'Znajdź w tekście',
  findPrev: 'Poprzednie trafienie (Shift+Enter)',
  findNext: 'Następne trafienie (Enter)',
  matches: (current, count, capped) =>
    count === 0 ? 'Brak trafień' : `${current} / ${count}${capped ? '+' : ''}`,
  fit: 'Dopasuj',
  actual: '100 %',
  zoomIn: 'Powiększ (+)',
  zoomOut: 'Pomniejsz (−)',
  close: 'Zamknij',
  copy: 'Kopiuj',
  copied: 'Skopiowano do schowka.',
  loading: 'Ładowanie…',
  noFile: 'Ustaw kursor na pliku, aby go wyświetlić.',
  noFolder: 'Folderów nie można podglądać – użyj Właściwości (Alt+Enter).',
  folder: 'Folder',
  other: 'Plik specjalny (urządzenie, potok lub gniazdo) – nie otwarto.',
  quickViewLabel: 'Szybki podgląd',
  quickViewEmpty: 'Brak pliku pod kursorem.',
  quickViewClose: 'Zamknij szybki podgląd',
  mismatch: (label, ext) =>
    ext ? `Zawartość to ${label}, mimo że rozszerzenie wskazuje .${ext}` : `Zawartość to ${label}`,
  truncated: (shown, total) => `Wyświetlono pierwsze ${formatSize(shown)} z ${formatSize(total)}`,
  lossy: 'Niektóre bajty są nieprawidłowe w tym kodowaniu (wyświetlone jako \uFFFD).',
  imageSize: (w, h) => `${w} × ${h} px`,
  imageFailed: 'Nie udało się wyświetlić obrazu.',
  metaPane: 'Metadane',
  tabGeneral: 'Ogólne',
  tabMetadata: 'Metadane',
  metaTable: 'Metadane',
  metaFilter: 'Filtruj metadane',
  metaOrderFile: 'Kolejność: jak w pliku',
  metaOrderName: 'Kolejność: tag A–Z',
  metaGroup: 'Grupa',
  metaTag: 'Tag',
  metaValue: 'Wartość',
  metaBinary: '(binarne)',
  metaCut: (value) => `${value} … (skrócone)`,
  metaNone: 'Ten plik nie ma metadanych.',
  metaUnreadable: 'Nie udało się odczytać metadanych tego pliku.',
  metaUnavailable: 'Metadane nie są tutaj dostępne.',
  metaCopyValue: 'Kopiuj wartość',
  metaCopyPlaceholder: (placeholder) =>
    placeholder ? `Kopiuj jako symbol zastępczy: ${placeholder}` : 'Kopiuj jako symbol zastępczy',
  name: 'Nazwa',
  path: 'Ścieżka',
  type: 'Typ',
  size: 'Rozmiar',
  bytes: (n) => `${formatCount(n)} ${plForm(n, 'bajt', 'bajty', 'bajtów')}`,
  created: 'Utworzono',
  modified: 'Zmodyfikowano',
  accessed: 'Ostatni dostęp',
  permissions: 'Uprawnienia',
  owner: 'Właściciel',
  attributes: 'Atrybuty',
  linkTarget: 'Cel dowiązania',
  dangling: '(brak celu)',
  readonly: 'Tylko do odczytu',
  hidden: 'Ukryty',
  system: 'Systemowy',
  archive: 'Archiwalny',
  yes: 'tak',
  no: 'nie',
  unknown: '–',
  calcSize: 'Oblicz',
  calculating: 'Obliczanie…',
  cancel: 'Anuluj',
  dirSizeSoFar: (bytes, files, dirs) =>
    `${formatSize(bytes)}\nw ${formatCount(files)} ${plForm(files, 'pliku', 'plikach', 'plikach')}, ${formatCount(dirs)} ${plForm(dirs, 'folderze', 'folderach', 'folderach')} …`,
  dirSize: (bytes, files, dirs, unreadable) =>
    `${formatSize(bytes)} (${formatCount(bytes)} ${plForm(bytes, 'bajt', 'bajty', 'bajtów')})\n` +
    `w ${formatCount(files)} ${plForm(files, 'pliku', 'plikach', 'plikach')}, ${formatCount(dirs)} ${plForm(dirs, 'folderze', 'folderach', 'folderach')}` +
    (unreadable
      ? `, ${formatCount(unreadable)} ${plForm(unreadable, 'nieczytelny', 'nieczytelne', 'nieczytelnych')}`
      : ''),
  kinds: {
    file: 'Plik',
    directory: 'Folder',
    symlink: 'Dowiązanie symboliczne',
    unknown: 'Nieznany',
  },
  changeAttributes: 'Zmień…',
  changeAttributesHint: 'Zmień uprawnienia, atrybuty i czasy',
};
