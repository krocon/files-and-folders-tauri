import type { PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { IMAGE_OVERVIEW_EN } from '../../features/imageoverview/image-overview-texts';

function pl(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n);
  if (a === 1) {
    return one;
  }
  const mod10 = a % 10;
  const mod100 = a % 100;
  return mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14) ? few : many;
}

const images = (n: number) => `${formatCount(n)} ${pl(n, 'obraz', 'obrazy', 'obrazów')}`;

/** Polskie teksty przeglądu obrazów (design 074). */
export const imageOverview: PartialTranslation<typeof IMAGE_OVERVIEW_EN> = {
  region: 'Przegląd obrazów',
  gridLabel: (folder) => `Obrazy w ${folder}`,
  back: 'Zamknij',
  backTitle: 'Powrót do paneli (Mod+Shift+I lub Esc)',
  tree: 'Drzewo folderów',
  treeTitle: 'Pokaż lub ukryj drzewo folderów',
  treeLabel: 'Foldery',
  treeResize: 'Szerokość drzewa folderów',
  up: 'Folder nadrzędny',
  subfolders: 'Uwzględnij podfoldery',
  sortLabel: 'Kolejność',
  sorts: { name: 'Nazwa', date: 'Data', size: 'Rozmiar', type: 'Typ' },
  filter: 'Filtr',
  filterPlaceholder: 'Nazwa zawiera…',
  clearFilter: 'Wyczyść filtr',
  sizeLabel: 'Rozmiar kafelków',
  smaller: 'Mniejsze kafelki (Mod+-)',
  larger: 'Większe kafelki (Mod+=)',
  count: (shown, total, size) =>
    shown === total
      ? `${images(total)} (${size})`
      : `${formatCount(shown)} z ${formatCount(total)} ${pl(total, 'obrazu', 'obrazów', 'obrazów')}`,
  marked: (n, size) =>
    `${formatCount(n)} ${pl(n, 'zaznaczony', 'zaznaczone', 'zaznaczonych')} (${size})`,
  focused: (name, i, n, marked) =>
    `${name}, ${formatCount(i)} z ${formatCount(n)}${marked ? ', zaznaczony' : ''}`,
  loading: 'Szukanie obrazów…',
  empty: 'Brak obrazów w tym folderze.',
  emptyRecursive: 'Brak obrazów w tym folderze ani w jego podfolderach.',
  emptyFilter: 'Żaden obraz nie pasuje do filtra.',
  truncated: (n) =>
    n === 1 ? 'tylko pierwszy obraz – limit' : `tylko pierwsze ${images(n)} – limit`,
  unreadable: (n) =>
    `nie udało się odczytać ${formatCount(n)} ${pl(n, 'folderu', 'folderów', 'folderów')}`,
  failed: (why) => `Nie można wyświetlić folderu: ${why}`,
  notLocal: 'Przegląd obrazów działa tylko dla folderów lokalnych.',
  notHere: 'Niedostępne w przeglądzie obrazów',
  noPreview: 'brak podglądu',
  largeLabel: (name) => `Obraz ${name}`,
  close: 'Zamknij (Esc)',
  modeWindow: 'W oknie',
  modeScreen: 'Pełny ekran',
  toggleMode: 'Okno lub pełny ekran (F)',
  fit: 'Dopasuj (Z)',
  actual: '100 % (Z)',
  previous: 'Poprzedni obraz (←)',
  next: 'Następny obraz (→)',
  position: (i, n) => `${formatCount(i)} / ${formatCount(n)}`,
  cannotShow: 'Nie można wyświetlić tego obrazu.',
  dimensions: (w, h) => `${formatCount(w)} × ${formatCount(h)}`,
};
