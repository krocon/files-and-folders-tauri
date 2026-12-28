import type { PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { IMAGE_OVERVIEW_EN } from '../../features/imageoverview/image-overview-texts';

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

const images = (n: number) =>
  `${formatCount(n)} ${ru(n, 'изображение', 'изображения', 'изображений')}`;

/** Русские тексты обзора изображений (design 074). */
export const imageOverview: PartialTranslation<typeof IMAGE_OVERVIEW_EN> = {
  region: 'Обзор изображений',
  gridLabel: (folder) => `Изображения в ${folder}`,
  back: 'Закрыть',
  backTitle: 'Вернуться к панелям (Mod+Shift+I или Esc)',
  tree: 'Дерево папок',
  treeTitle: 'Показать или скрыть дерево папок',
  treeLabel: 'Папки',
  treeResize: 'Ширина дерева папок',
  up: 'Родительская папка',
  subfolders: 'Включая подпапки',
  sortLabel: 'Порядок',
  sorts: { name: 'Имя', date: 'Дата', size: 'Размер', type: 'Тип' },
  filter: 'Фильтр',
  filterPlaceholder: 'Имя содержит…',
  clearFilter: 'Очистить фильтр',
  sizeLabel: 'Размер плиток',
  smaller: 'Меньшие плитки (Mod+-)',
  larger: 'Большие плитки (Mod+=)',
  count: (shown, total, size) =>
    shown === total
      ? `${images(total)} (${size})`
      : `${formatCount(shown)} из ${formatCount(total)} ${ru(total, 'изображения', 'изображений', 'изображений')}`,
  marked: (n, size) => `отмечено: ${formatCount(n)} (${size})`,
  focused: (name, i, n, marked) =>
    `${name}, ${formatCount(i)} из ${formatCount(n)}${marked ? ', отмечено' : ''}`,
  loading: 'Поиск изображений…',
  empty: 'В этой папке нет изображений.',
  emptyRecursive: 'В этой папке и её подпапках нет изображений.',
  emptyFilter: 'Ни одно изображение не соответствует фильтру.',
  truncated: (n) =>
    n === 1 ? 'только первое изображение – лимит' : `только первые ${images(n)} – лимит`,
  unreadable: (n) => `не удалось прочитать ${formatCount(n)} ${ru(n, 'папку', 'папки', 'папок')}`,
  failed: (why) => `Не удалось отобразить папку: ${why}`,
  notLocal: 'Обзор изображений работает только с локальными папками.',
  notHere: 'Недоступно в обзоре изображений',
  noPreview: 'нет предпросмотра',
  largeLabel: (name) => `Изображение ${name}`,
  close: 'Закрыть (Esc)',
  modeWindow: 'В окне',
  modeScreen: 'Весь экран',
  toggleMode: 'Окно или весь экран (F)',
  fit: 'По размеру (Z)',
  actual: '100 % (Z)',
  previous: 'Предыдущее изображение (←)',
  next: 'Следующее изображение (→)',
  position: (i, n) => `${formatCount(i)} / ${formatCount(n)}`,
  cannotShow: 'Не удалось показать это изображение.',
  dimensions: (w, h) => `${formatCount(w)} × ${formatCount(h)}`,
};
