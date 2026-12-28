import { formatCount } from '../../shared/format';
import type { IMAGE_OVERVIEW_EN } from '../../features/imageoverview/image-overview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

const images = (n: number) =>
  `${n === 1 ? '1' : formatCount(n)} ${form(n, { one: 'слика', other: 'слики' })}`;

export const imageOverview: PartialTranslation<typeof IMAGE_OVERVIEW_EN> = {
  region: 'Преглед на слики',
  gridLabel: (folder: string) => `Слики во ${folder}`,
  back: 'Затвори',
  backTitle: 'Назад кон панелите (Mod+Shift+I или Esc)',
  tree: 'Дрво со папки',
  treeTitle: 'Прикажи или скриј го дрвото со папки',
  treeLabel: 'Папки',
  treeResize: 'Ширина на дрвото со папки',
  up: 'Надредена папка',
  subfolders: 'Вклучи потпапки',
  sortLabel: 'Редослед',
  sorts: { name: 'Име', date: 'Датум', size: 'Големина', type: 'Тип' } as Readonly<
    Record<string, string>
  >,
  filter: 'Филтер',
  filterPlaceholder: 'Името содржи…',
  clearFilter: 'Исчисти го филтерот',
  sizeLabel: 'Големина на плочките',
  smaller: 'Помали плочки (Mod+-)',
  larger: 'Поголеми плочки (Mod+=)',
  count: (shown: number, total: number, size: string) =>
    shown === total ? `${images(total)} (${size})` : `${formatCount(shown)} од ${images(total)}`,
  marked: (n: number, size: string) =>
    `${formatCount(n)} ${form(n, { one: 'означена', other: 'означени' })} (${size})`,
  focused: (name: string, i: number, n: number, marked: boolean) =>
    `${name}, ${formatCount(i)} од ${formatCount(n)}${marked ? ', означена' : ''}`,
  loading: 'Се бараат слики…',
  empty: 'Нема слики во оваа папка.',
  emptyRecursive: 'Нема слики во оваа папка или под неа.',
  emptyFilter: 'Ниту една слика не одговара на филтерот.',
  truncated: (n: number) =>
    `само ${form(n, { one: 'првата', other: 'првите' })} ${images(n)} – граница`,
  unreadable: (n: number) =>
    `${n === 1 ? '1' : formatCount(n)} ${form(n, { one: 'папка не можеше да се прочита', other: 'папки не можеа да се прочитаат' })}`,
  failed: (why: string) => `Папката не може да се прикаже: ${why}`,
  notLocal: 'Прегледот на слики работи само со локални папки.',
  notHere: 'Не е достапно во прегледот на слики',
  noPreview: 'нема преглед',
  largeLabel: (name: string) => `Слика ${name}`,
  close: 'Затвори (Esc)',
  modeWindow: 'Во прозорецот',
  modeScreen: 'Цел екран',
  toggleMode: 'Прозорец или цел екран (F)',
  fit: 'Вклопи (Z)',
  actual: '100 % (Z)',
  previous: 'Претходна слика (←)',
  next: 'Следна слика (→)',
  position: (i: number, n: number) => `${formatCount(i)} / ${formatCount(n)}`,
  cannotShow: 'Оваа слика не може да се прикаже.',
  dimensions: (w: number, h: number) => `${formatCount(w)} × ${formatCount(h)}`,
};
