import { formatCount } from '../../shared/format';
import type { USAGE_EN } from '../../features/diskusage/disk-usage-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

const count = (n: number, one: string, other: string) =>
  `${n === 1 ? '1' : formatCount(n)} ${form(n, { one, other })}`;

export const diskUsage: PartialTranslation<typeof USAGE_EN> = {
  header: 'Искористеност на дискот',
  tabLabel: (name: string) => `Искористеност на дискот: ${name}`,
  chartTabLabel: (name: string) => `Дијаграм: ${name}`,
  showChart: 'Дијаграм',
  showChartTitle: 'Ги прикажува прстените или плочките и кошничката во посебна картичка',
  chartGone:
    'Ова скенирање повеќе не е во меморијата – стартувајте ја повторно искористеноста на дискот.',
  noChartTab: 'Нема место за картичката со дијаграмот на другата страна – затворете картичка таму.',
  selection: 'Избор',
  headerTitle: 'Искористеност на дискот – Enter отвора папка, Backspace оди нагоре, F8 отстранува',
  objects: (n: number) => count(n, 'објект', 'објекти'),
  scanning: (entries: number, size: string) =>
    `се скенира… ${count(entries, 'ставка', 'ставки')}, ${size}`,
  scanned: (entries: number, seconds: string) =>
    `${count(entries, 'ставка', 'ставки')} за ${seconds} сек.`,
  asOf: (time: string) => `состојба од ${time}`,
  incomplete: 'нецелосно (запрено)',
  unreadable: (n: number) => count(n, 'нечитлива', 'нечитливи'),
  simplified: 'поедноставено (многу ставки)',
  stop: 'Запри',
  rescan: 'Скенирај повторно',
  rescanTitle: 'Повторно ја скенира прикажаната папка (Ctrl/⌘+R)',
  everything: 'Сѐ',
  largest: 'Најголеми датотеки',
  smallFiles: (n: number) => count(n, 'помала датотека', 'помали датотеки'),
  rest: (n: number) => count(n, 'помала ставка', 'помали ставки'),
  shareColumn: 'Удел',
  itemsColumn: 'Објекти',
  chartLabel: 'Дијаграм',
  sunburst: 'Прстени',
  treemap: 'Плочки',
  chartAria: (name: string, parts: string) => `Искористеност на дискот за ${name}: ${parts}`,
  up: 'Едно ниво нагоре',
  tipSize: (allocated: string, logical: string) => `${allocated} на дискот · големина ${logical}`,
  tipShare: (pct: string) => `${pct} од прикажаната папка`,
  tipObjects: (files: number, dirs: number) =>
    `${count(files, 'датотека', 'датотеки')}, ${count(dirs, 'папка', 'папки')}`,
  mountNote: 'друг диск – не е скениран',
  unreadableNote: 'не можеше да се прочита',
  basketTitle: 'Означено за отстранување',
  basketEmpty: 'Означете ставки со Space или Insert – низ сите папки – за да ги соберете тука.',
  basketSum: (n: number, size: string) => `${count(n, 'ставка', 'ставки')} · ${size}`,
  remove: 'Отстрани…',
  basketRemoving: (n: number) => count(n, 'се отстранува', 'се отстрануваат'),
  removeTitle: 'Ги преместува означените ставки во корпата за отпадоци (F8; Shift+F8 брише трајно)',
  clear: 'Отстрани ги сите ознаки',
  unmark: (name: string) => `Отстрани ја ознаката од ${name}`,
  inMarkedFolder: 'во означена папка',
  volumeUsed: 'скенирано',
  volumeUncounted: 'непресметано',
  volumeFree: 'слободно',
  volumeTitle: (scanned: string, uncounted: string, free: string, total: string) =>
    `${scanned} скенирано · ${uncounted} непресметано (нема пристап, снимки на состојба, систем) · ${free} слободно од ${total}`,
  noFolder: 'Означете папки или поставете го курсорот на папка.',
  filesIgnored: 'Означените датотеки се изоставени – се скенираат само папки.',
  notInArchive: 'Искористеноста на дискот работи со вистински папки, не во архива.',
  notInResult: 'Не е можно во картичка со резултати – прво отворете папка.',
  notHere: 'Не е можно во приказот за искористеност на дискот.',
  network: 'Мрежен диск – скенирањето може да потрае.',
  tooManyTabs: 'Премногу картички – прво затворете една.',
  mountNotScanned: 'Ова е друг диск – не е скениран. Скенирајте го посебно.',
  unreadableFolder: 'Оваа папка не можеше да се прочита.',
  scanAge: (minutes: number) =>
    minutes < 1
      ? 'Скенирањето е од пред помалку од една минута.'
      : `Скенирањето е од пред ${count(minutes, 'минута', 'минути')} – папките можеби се промениле од тогаш.`,
  cancelled: 'Скенирањето беше запрено пред да почне.',
};
