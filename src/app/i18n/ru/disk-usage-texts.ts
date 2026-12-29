import type { PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { USAGE_EN } from '../../features/diskusage/disk-usage-texts';

function ru(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n);
  const mod10 = a % 10;
  const mod100 = a % 100;
  if (mod10 === 1 && mod100 !== 11) {
    return one;
  }
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return few;
  }
  return many;
}

const counted = (n: number, one: string, few: string, many: string) =>
  `${formatCount(n)} ${ru(n, one, few, many)}`;

/** Русские тексты представления «Использование диска» (design 033). */
export const diskUsage: PartialTranslation<typeof USAGE_EN> = {
  header: 'Использование диска',
  tabLabel: (name) => `Диск: ${name}`,
  chartTabLabel: (name) => `Диаграмма: ${name}`,
  showChart: 'Диаграмма',
  showChartTitle: 'Показывает кольца или плитки и корзину отбора на отдельной вкладке',
  chartGone:
    'Результаты этого сканирования больше не в памяти – запустите «Использование диска» снова.',
  noChartTab: 'На другой стороне нет места для вкладки диаграммы – закройте там одну вкладку.',
  selection: 'Выбор',
  headerTitle: 'Использование диска – Enter открывает папку, Backspace поднимает выше, F8 удаляет',
  objects: (n) => counted(n, 'объект', 'объекта', 'объектов'),
  scanning: (entries, size) =>
    `сканирование… ${counted(entries, 'элемент', 'элемента', 'элементов')}, ${size}`,
  scanned: (entries, seconds) =>
    `${counted(entries, 'элемент', 'элемента', 'элементов')} за ${seconds} с`,
  asOf: (time) => `на ${time}`,
  incomplete: 'не полностью (остановлено)',
  unreadable: (n) => `${formatCount(n)} не удалось прочитать`,
  simplified: 'упрощено (очень много элементов)',
  stop: 'Остановить',
  rescan: 'Сканировать снова',
  rescanTitle: 'Повторно сканирует открытую папку (Ctrl/⌘+R)',
  everything: 'Всё',
  largest: 'Крупнейшие файлы',
  smallFiles: (n) => counted(n, 'более мелкий файл', 'более мелких файла', 'более мелких файлов'),
  rest: (n) =>
    counted(n, 'более мелкий элемент', 'более мелких элемента', 'более мелких элементов'),
  shareColumn: 'Доля',
  itemsColumn: 'Объекты',
  chartLabel: 'Диаграмма',
  sunburst: 'Кольца',
  treemap: 'Плитки',
  chartAria: (name, parts) => `Использование диска для ${name}: ${parts}`,
  up: 'На уровень выше',
  tipSize: (allocated, logical) => `${allocated} на диске · ${logical} размер`,
  tipShare: (pct) => `${pct} от открытой папки`,
  tipObjects: (files, dirs) =>
    `${counted(files, 'файл', 'файла', 'файлов')}, ${counted(dirs, 'папка', 'папки', 'папок')}`,
  mountNote: 'другой диск – не сканировался',
  unreadableNote: 'не удалось прочитать',
  basketTitle: 'Отмечено на удаление',
  basketEmpty:
    'Отмечайте элементы клавишами Пробел или Insert – по всем папкам – чтобы собрать их здесь.',
  basketSum: (n, size) => `${counted(n, 'элемент', 'элемента', 'элементов')} · ${size}`,
  remove: 'Удалить…',
  basketRemoving: (n) => `${formatCount(n)} удаляется`,
  removeTitle: 'Перемещает отмеченные элементы в корзину (F8; Shift+F8 удаляет безвозвратно)',
  clear: 'Снять все отметки',
  unmark: (name) => `Снять отметку с ${name}`,
  inMarkedFolder: 'в отмеченной папке',
  volumeUsed: 'просканировано',
  volumeUncounted: 'не учтено',
  volumeFree: 'свободно',
  volumeTitle: (scanned, uncounted, free, total) =>
    `${scanned} просканировано · ${uncounted} не учтено (нет доступа, снимки, система) · ${free} свободно из ${total}`,
  noFolder: 'Отметьте папки или наведите курсор на папку.',
  filesIgnored: 'Отмеченные файлы пропущены – сканируются только папки.',
  notInArchive: 'Использование диска работает только с обычными папками, не внутри архива.',
  notInResult: 'Недоступно на вкладке результатов – сначала откройте папку.',
  notHere: 'Недоступно в режиме использования диска.',
  network: 'Сетевой диск – сканирование может занять некоторое время.',
  tooManyTabs: 'Слишком много вкладок – сначала закройте одну.',
  mountNotScanned: 'Это другой диск – он не был просканирован. Просканируйте его отдельно.',
  unreadableFolder: 'Не удалось прочитать эту папку.',
  scanAge: (minutes) =>
    minutes < 1
      ? 'Сканирование выполнено менее минуты назад.'
      : `Сканирование выполнено ${counted(minutes, 'минуту', 'минуты', 'минут')} назад – с тех пор папки могли измениться.`,
  cancelled: 'Сканирование было остановлено до начала.',
};
