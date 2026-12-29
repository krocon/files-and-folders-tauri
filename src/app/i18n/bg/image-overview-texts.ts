import { formatCount } from '../../shared/format';
import type { IMAGE_OVERVIEW_EN } from '../../features/imageoverview/image-overview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

const images = (n: number) =>
  `${formatCount(n)} ${form(n, { one: 'изображение', other: 'изображения' })}`;

export const imageOverview: PartialTranslation<typeof IMAGE_OVERVIEW_EN> = {
  region: 'Обзор на изображенията',
  gridLabel: (folder: string) => `Изображения в ${folder}`,
  back: 'Затваряне',
  backTitle: 'Назад към панелите (Mod+Shift+I или Esc)',
  tree: 'Дърво на папките',
  treeTitle: 'Показване или скриване на дървото на папките',
  treeLabel: 'Папки',
  treeResize: 'Ширина на дървото на папките',
  up: 'Родителска папка',
  subfolders: 'С подпапките',
  sortLabel: 'Подредба',
  sorts: { name: 'Име', date: 'Дата', size: 'Размер', type: 'Тип' } as Readonly<
    Record<string, string>
  >,
  filter: 'Филтър',
  filterPlaceholder: 'Името съдържа…',
  clearFilter: 'Изчистване на филтъра',
  sizeLabel: 'Размер на плочките',
  smaller: 'По-малки плочки (Mod+-)',
  larger: 'По-големи плочки (Mod+=)',
  count: (shown: number, total: number, size: string) =>
    shown === total ? `${images(total)} (${size})` : `${formatCount(shown)} от ${images(total)}`,
  marked: (n: number, size: string) =>
    `${formatCount(n)} ${form(n, { one: 'маркирано', other: 'маркирани' })} (${size})`,
  focused: (name: string, i: number, n: number, marked: boolean) =>
    `${name}, ${formatCount(i)} от ${formatCount(n)}${marked ? ', маркирано' : ''}`,
  loading: 'Търсене на изображения…',
  empty: 'В тази папка няма изображения.',
  emptyRecursive: 'В тази папка и подпапките ѝ няма изображения.',
  emptyFilter: 'Няма изображение, което да отговаря на филтъра.',
  truncated: (n: number) =>
    `само ${form(n, { one: 'първото', other: 'първите' })} ${images(n)} – ограничение`,
  unreadable: (n: number) =>
    `${formatCount(n)} ${form(n, { one: 'папка не можа да се прочете', other: 'папки не можаха да се прочетат' })}`,
  failed: (why: string) => `Папката не може да се покаже: ${why}`,
  notLocal: 'Обзорът на изображенията работи само с локални папки.',
  notHere: 'Не е достъпно в обзора на изображенията',
  noPreview: 'без визуализация',
  largeLabel: (name: string) => `Изображение ${name}`,
  close: 'Затваряне (Esc)',
  modeWindow: 'В прозореца',
  modeScreen: 'Цял екран',
  toggleMode: 'Прозорец или цял екран (F)',
  fit: 'Побиране (Z)',
  actual: '100 % (Z)',
  previous: 'Предишно изображение (←)',
  next: 'Следващо изображение (→)',
  position: (i: number, n: number) => `${formatCount(i)} / ${formatCount(n)}`,
  cannotShow: 'Това изображение не може да се покаже.',
  dimensions: (w: number, h: number) => `${formatCount(w)} × ${formatCount(h)}`,
};
