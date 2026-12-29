import { formatCount } from '../../shared/format';
import type { USAGE_EN } from '../../features/diskusage/disk-usage-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, entries, files, folders } from './words';

/** Texts of the disk-usage view (design 033). */
export const diskUsage: PartialTranslation<typeof USAGE_EN> = {
  header: 'Використання диска',
  tabLabel: (name: string) => `Використання диска: ${name}`,
  chartTabLabel: (name: string) => `Діаграма: ${name}`,
  showChart: 'Діаграма',
  showChartTitle: 'Показує кільця або плитки та список для видалення в окремій вкладці',
  chartGone: 'Цього сканування вже немає в пам’яті – запустіть «Використання диска» знову.',
  noChartTab: 'На іншій панелі немає місця для вкладки з діаграмою – закрийте там одну вкладку.',
  selection: 'Вибір',
  headerTitle: 'Використання диска – Enter відкриває папку, Backspace – на рівень вище, F8 видаляє',
  objects: (n: number) => counted('об’єкт', 'об’єкти', 'об’єктів')(n, formatCount(n)),
  scanning: (n: number, size: string) => `сканування… ${entries(n, formatCount(n))}, ${size}`,
  scanned: (n: number, seconds: string) => `${entries(n, formatCount(n))} за ${seconds} с`,
  asOf: (time: string) => `станом на ${time}`,
  incomplete: 'неповне (зупинено)',
  unreadable: (n: number) => `не читається: ${formatCount(n)}`,
  simplified: 'спрощено (дуже багато елементів)',
  stop: 'Зупинити',
  rescan: 'Сканувати знову',
  rescanTitle: 'Сканує показану папку знову (Ctrl/⌘+R)',
  everything: 'Усе',
  largest: 'Найбільші файли',
  smallFiles: (n: number) =>
    counted('менший файл', 'менші файли', 'менших файлів')(n, formatCount(n)),
  rest: (n: number) =>
    counted('менший елемент', 'менші елементи', 'менших елементів')(n, formatCount(n)),
  shareColumn: 'Частка',
  itemsColumn: 'Об’єкти',
  // chart
  chartLabel: 'Діаграма',
  sunburst: 'Кільця',
  treemap: 'Плитки',
  chartAria: (name: string, parts: string) => `Використання диска, ${name}: ${parts}`,
  up: 'На рівень вище',
  tipSize: (allocated: string, logical: string) => `${allocated} на диску · розмір ${logical}`,
  tipShare: (pct: string) => `${pct} показаної папки`,
  tipObjects: (f: number, dirs: number) =>
    `${files(f, formatCount(f))}, ${folders(dirs, formatCount(dirs))}`,
  mountNote: 'інший диск – не скановано',
  unreadableNote: 'не вдалося прочитати',
  // basket
  basketTitle: 'Позначено для видалення',
  basketEmpty:
    'Позначайте елементи клавішами Пробіл або Insert – у будь-яких папках, – щоб зібрати їх тут.',
  basketSum: (n: number, size: string) => `${entries(n, formatCount(n))} · ${size}`,
  remove: 'Видалити…',
  basketRemoving: (n: number) => `видаляється: ${formatCount(n)}`,
  removeTitle: 'Переміщує позначені елементи до смітника (F8; Shift+F8 видаляє остаточно)',
  clear: 'Зняти всі позначки',
  unmark: (name: string) => `Зняти позначку: ${name}`,
  inMarkedFolder: 'у позначеній папці',
  // volume
  volumeUsed: 'скановано',
  volumeUncounted: 'не враховано',
  volumeFree: 'вільно',
  volumeTitle: (scanned: string, uncounted: string, free: string, total: string) =>
    `${scanned} скановано · ${uncounted} не враховано (немає доступу, знімки, система) · ${free} вільно з ${total}`,
  // messages
  noFolder: 'Позначте папки або поставте курсор на папку.',
  filesIgnored: 'Позначені файли пропущено – скануються лише папки.',
  notInArchive: 'Використання диска працює зі справжніми папками, а не всередині архіву.',
  notInResult: 'Недоступно у вкладці результатів – спочатку відкрийте папку.',
  notHere: 'Недоступно у вигляді використання диска.',
  network: 'Мережевий диск – сканування може тривати довго.',
  tooManyTabs: 'Забагато вкладок – спочатку закрийте одну.',
  mountNotScanned: 'Це інший диск – його не скановано. Скануйте його окремо.',
  unreadableFolder: 'Не вдалося прочитати цю папку.',
  scanAge: (minutes: number) =>
    minutes < 1
      ? 'Скановано менше ніж хвилину тому.'
      : `Скановано ${counted('хвилину', 'хвилини', 'хвилин')(minutes, formatCount(minutes))} тому – відтоді папки могли змінитися.`,
  cancelled: 'Сканування зупинено до початку.',
};
