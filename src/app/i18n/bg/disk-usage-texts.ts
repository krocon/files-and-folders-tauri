import { formatCount } from '../../shared/format';
import type { USAGE_EN } from '../../features/diskusage/disk-usage-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirs, entries, files, form } from './words';

export const diskUsage: PartialTranslation<typeof USAGE_EN> = {
  header: 'Заето място',
  tabLabel: (name: string) => `Заето място: ${name}`,
  chartTabLabel: (name: string) => `Диаграма: ${name}`,
  showChart: 'Диаграма',
  showChartTitle: 'Показва пръстените или плочките и кошницата в отделен раздел',
  chartGone: 'Това сканиране вече не е в паметта – стартирайте „Заето място“ отново.',
  noChartTab: 'Няма място за раздела с диаграмата от другата страна – затворете раздел там.',
  selection: 'Избор',
  headerTitle: 'Заето място – Enter отваря папка, Backspace отива нагоре, F8 премахва',
  objects: (n: number) => `${formatCount(n)} ${form(n, { one: 'обект', other: 'обекта' })}`,
  scanning: (n: number, size: string) => `сканиране… ${entries(n, formatCount(n))}, ${size}`,
  scanned: (n: number, seconds: string) => `${entries(n, formatCount(n))} за ${seconds} s`,
  asOf: (time: string) => `към ${time}`,
  incomplete: 'непълно (спряно)',
  unreadable: (n: number) =>
    `${formatCount(n)} ${form(n, { one: 'не може да се прочете', other: 'не могат да се прочетат' })}`,
  simplified: 'опростено (много голям брой елементи)',
  stop: 'Спиране',
  rescan: 'Ново сканиране',
  rescanTitle: 'Сканира отново показаната папка (Ctrl/⌘+R)',
  everything: 'Всичко',
  largest: 'Най-големи файлове',
  smallFiles: (n: number) =>
    `${formatCount(n)} ${form(n, { one: 'по-малък файл', other: 'по-малки файла' })}`,
  rest: (n: number) =>
    `${formatCount(n)} ${form(n, { one: 'по-малък елемент', other: 'по-малки елемента' })}`,
  shareColumn: 'Дял',
  itemsColumn: 'Обекти',
  // chart
  chartLabel: 'Диаграма',
  sunburst: 'Пръстени',
  treemap: 'Плочки',
  chartAria: (name: string, parts: string) => `Заето място в ${name}: ${parts}`,
  up: 'Едно ниво нагоре',
  tipSize: (allocated: string, logical: string) => `${allocated} на диска · ${logical} размер`,
  tipShare: (pct: string) => `${pct} от показаната папка`,
  tipObjects: (f: number, d: number) => `${files(f, formatCount(f))}, ${dirs(d, formatCount(d))}`,
  mountNote: 'друго устройство – не е сканирано',
  unreadableNote: 'не можа да се прочете',
  // basket
  basketTitle: 'Отбелязани за премахване',
  basketEmpty:
    'Маркирайте елементи с Интервал или Insert – от всички папки – за да ги съберете тук.',
  basketSum: (n: number, size: string) => `${entries(n, formatCount(n))} · ${size}`,
  remove: 'Премахване…',
  basketRemoving: (n: number) =>
    `${form(n, { one: 'премахва се', other: 'премахват се' })} ${formatCount(n)}`,
  removeTitle: 'Премества маркираните елементи в кошчето (F8; Shift+F8 изтрива окончателно)',
  clear: 'Размаркиране на всички',
  unmark: (name: string) => `Размаркиране на ${name}`,
  inMarkedFolder: 'в маркирана папка',
  // volume
  volumeUsed: 'сканирано',
  volumeUncounted: 'неотчетено',
  volumeFree: 'свободно',
  volumeTitle: (scanned: string, uncounted: string, free: string, total: string) =>
    `${scanned} сканирани · ${uncounted} неотчетени (без достъп, моментни снимки, система) · ${free} свободни от ${total}`,
  // messages
  noFolder: 'Маркирайте папки или поставете курсора върху папка.',
  filesIgnored: 'Маркираните файлове се пропускат – сканират се само папки.',
  notInArchive: '„Заето място“ работи с истински папки, не в архив.',
  notInResult: 'Не и в раздел с резултати – първо отворете папка.',
  notHere: 'Не и в изгледа „Заето място“.',
  network: 'Мрежово устройство – сканирането може да отнеме време.',
  tooManyTabs: 'Твърде много раздели – първо затворете някой.',
  mountNotScanned: 'Това е друго устройство – не е сканирано. Сканирайте го отделно.',
  unreadableFolder: 'Тази папка не можа да се прочете.',
  scanAge: (minutes: number) =>
    minutes < 1
      ? 'Сканирането е отпреди по-малко от минута.'
      : `Сканирането е отпреди ${formatCount(minutes)} ${form(minutes, { one: 'минута', other: 'минути' })} – оттогава папките може да са се променили.`,
  cancelled: 'Сканирането беше спряно, преди да започне.',
};
