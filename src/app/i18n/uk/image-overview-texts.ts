import { formatCount } from '../../shared/format';
import type { IMAGE_OVERVIEW_EN } from '../../features/imageoverview/image-overview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, foldersAcc } from './words';

const imageWords = counted('зображення', 'зображення', 'зображень');
const images = (n: number) => imageWords(n, formatCount(n));
const imagesGen = counted('зображення', 'зображень', 'зображень');

/** Texts of the image overview (design 074). */
export const imageOverview: PartialTranslation<typeof IMAGE_OVERVIEW_EN> = {
  region: 'Огляд зображень',
  gridLabel: (folder: string) => `Зображення в ${folder}`,
  back: 'Закрити',
  backTitle: 'Назад до панелей (Mod+Shift+I або Esc)',
  tree: 'Дерево папок',
  treeTitle: 'Показати або приховати дерево папок',
  treeLabel: 'Папки',
  treeResize: 'Ширина дерева папок',
  up: 'Батьківська папка',
  subfolders: 'Разом із підпапками',
  sortLabel: 'Порядок',
  sorts: { name: 'Назва', date: 'Дата', size: 'Розмір', type: 'Тип' } as Readonly<
    Record<string, string>
  >,
  filter: 'Фільтр',
  filterPlaceholder: 'Назва містить…',
  clearFilter: 'Очистити фільтр',
  sizeLabel: 'Розмір плитки',
  smaller: 'Менші плитки (Mod+-)',
  larger: 'Більші плитки (Mod+=)',
  count: (shown: number, total: number, size: string) =>
    shown === total
      ? `${images(total)} (${size})`
      : `${formatCount(shown)} з ${imagesGen(total, formatCount(total))}`,
  marked: (n: number, size: string) => `Позначено: ${formatCount(n)} (${size})`,
  focused: (name: string, i: number, n: number, marked: boolean) =>
    `${name}, ${formatCount(i)} з ${formatCount(n)}${marked ? ', позначено' : ''}`,
  loading: 'Пошук зображень…',
  empty: 'У цій папці немає зображень.',
  emptyRecursive: 'У цій папці та її підпапках немає зображень.',
  emptyFilter: 'Жодне зображення не відповідає фільтру.',
  truncated: (n: number) => `лише перші ${images(n)} – обмеження`,
  unreadable: (n: number) => `Не вдалося прочитати ${foldersAcc(n, formatCount(n))}`,
  failed: (why: string) => `Не вдалося показати папку: ${why}`,
  notLocal: 'Огляд зображень працює лише з локальними папками.',
  notHere: 'Недоступно в огляді зображень',
  noPreview: 'немає перегляду',
  largeLabel: (name: string) => `Зображення ${name}`,
  close: 'Закрити (Esc)',
  modeWindow: 'У вікні',
  modeScreen: 'На весь екран',
  toggleMode: 'У вікні або на весь екран (F)',
  fit: 'Умістити (Z)',
  actual: '100 % (Z)',
  previous: 'Попереднє зображення (←)',
  next: 'Наступне зображення (→)',
  position: (i: number, n: number) => `${formatCount(i)} / ${formatCount(n)}`,
  cannotShow: 'Це зображення неможливо показати.',
  dimensions: (w: number, h: number) => `${formatCount(w)} × ${formatCount(h)}`,
};
