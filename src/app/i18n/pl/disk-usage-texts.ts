import type { PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { USAGE_EN } from '../../features/diskusage/disk-usage-texts';

function pl(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n);
  if (a === 1) {
    return one;
  }
  const mod10 = a % 10;
  const mod100 = a % 100;
  return mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14) ? few : many;
}

const counted = (n: number, one: string, few: string, many: string) =>
  `${formatCount(n)} ${pl(n, one, few, many)}`;

/** Polskie teksty widoku użycia dysku (design 033). */
export const diskUsage: PartialTranslation<typeof USAGE_EN> = {
  header: 'Użycie dysku',
  tabLabel: (name) => `Użycie dysku: ${name}`,
  chartTabLabel: (name) => `Wykres: ${name}`,
  showChart: 'Wykres',
  showChartTitle: 'Pokazuje pierścienie lub kafelki oraz koszyk w osobnej karcie',
  chartGone: 'Ten skan nie znajduje się już w pamięci – uruchom Użycie dysku ponownie.',
  noChartTab: 'Brak miejsca na kartę wykresu po drugiej stronie – zamknij tam jedną kartę.',
  selection: 'Zaznaczenie',
  headerTitle: 'Użycie dysku – Enter otwiera folder, Backspace cofa poziom, F8 usuwa',
  objects: (n) => counted(n, 'obiekt', 'obiekty', 'obiektów'),
  scanning: (entries, size) =>
    `skanowanie… ${counted(entries, 'element', 'elementy', 'elementów')}, ${size}`,
  scanned: (entries, seconds) =>
    `${counted(entries, 'element', 'elementy', 'elementów')} w ${seconds} s`,
  asOf: (time) => `stan na ${time}`,
  incomplete: 'niepełny (zatrzymany)',
  unreadable: (n) => counted(n, 'nieczytelny', 'nieczytelne', 'nieczytelnych'),
  simplified: 'uproszczony (bardzo wiele elementów)',
  stop: 'Zatrzymaj',
  rescan: 'Skanuj ponownie',
  rescanTitle: 'Skanuje wyświetlany folder ponownie (Ctrl/⌘+R)',
  everything: 'Wszystko',
  largest: 'Największe pliki',
  smallFiles: (n) => counted(n, 'mniejszy plik', 'mniejsze pliki', 'mniejszych plików'),
  rest: (n) => counted(n, 'mniejszy element', 'mniejsze elementy', 'mniejszych elementów'),
  shareColumn: 'Udział',
  itemsColumn: 'Obiekty',
  chartLabel: 'Wykres',
  sunburst: 'Pierścienie',
  treemap: 'Kafelki',
  chartAria: (name, parts) => `Użycie dysku dla ${name}: ${parts}`,
  up: 'Poziom wyżej',
  tipSize: (allocated, logical) => `${allocated} na dysku · ${logical} rozmiaru`,
  tipShare: (pct) => `${pct} wyświetlanego folderu`,
  tipObjects: (files, dirs) =>
    `${counted(files, 'plik', 'pliki', 'plików')}, ${counted(dirs, 'folder', 'foldery', 'folderów')}`,
  mountNote: 'inny dysk – niezeskanowany',
  unreadableNote: 'nie można odczytać',
  basketTitle: 'Zaznaczone do usunięcia',
  basketEmpty:
    'Zaznacz elementy spacją lub klawiszem Insert – we wszystkich folderach – aby zebrać je tutaj.',
  basketSum: (n, size) => `${counted(n, 'element', 'elementy', 'elementów')} · ${size}`,
  remove: 'Usuń…',
  basketRemoving: (n) => `${formatCount(n)} w trakcie usuwania`,
  removeTitle: 'Przenosi zaznaczone elementy do kosza (F8; Shift+F8 usuwa trwale)',
  clear: 'Odznacz wszystko',
  unmark: (name) => `Odznacz ${name}`,
  inMarkedFolder: 'w zaznaczonym folderze',
  volumeUsed: 'zeskanowano',
  volumeUncounted: 'niepoliczone',
  volumeFree: 'wolne',
  volumeTitle: (scanned, uncounted, free, total) =>
    `${scanned} zeskanowano · ${uncounted} niepoliczone (brak dostępu, migawki, system) · ${free} wolne z ${total}`,
  noFolder: 'Zaznacz foldery lub ustaw kursor na folderze.',
  filesIgnored: 'Zaznaczone pliki są pomijane – skanowane są tylko foldery.',
  notInArchive: 'Użycie dysku działa na zwykłych folderach, nie wewnątrz archiwum.',
  notInResult: 'Nie w karcie wyników – najpierw otwórz folder.',
  notHere: 'Niedostępne w widoku użycia dysku.',
  network: 'Dysk sieciowy – skanowanie może chwilę potrwać.',
  tooManyTabs: 'Za dużo kart – najpierw zamknij jedną.',
  mountNotScanned: 'To inny dysk – nie został zeskanowany. Zeskanuj go osobno.',
  unreadableFolder: 'Nie udało się odczytać tego folderu.',
  scanAge: (minutes) =>
    minutes < 1
      ? 'Skan ma mniej niż minutę.'
      : `Skan ma ${counted(minutes, 'minutę', 'minuty', 'minut')} – foldery mogły się od tego czasu zmienić.`,
  cancelled: 'Skanowanie zostało zatrzymane przed rozpoczęciem.',
};
