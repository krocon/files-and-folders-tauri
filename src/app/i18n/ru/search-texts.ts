import type { PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { SEARCH_EN } from '../../features/search/search-texts';

function ru(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n);
  const m10 = a % 10;
  const m100 = a % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
}

/** Русские тексты поиска (design 015). */
export const search: PartialTranslation<typeof SEARCH_EN> = {
  header: (label) => `Поиск: «${label}»`,
  headerTitle: 'Двойной щелчок: изменить поиск',
  inRoots: (roots) =>
    roots.length === 1
      ? `в ${roots[0]}`
      : `в ${roots.length} ${ru(roots.length, 'папке', 'папках', 'папках')}`,
  hits: (n) => `${formatCount(n)} ${ru(n, 'совпадение', 'совпадения', 'совпадений')}`,
  searching: 'Поиск…',
  scanned: (dirs, ms) =>
    `${formatCount(dirs)} ${ru(dirs, 'папка', 'папки', 'папок')} · ${(ms / 1000).toFixed(1).replace('.', ',')} с`,
  truncated: (n) =>
    `остановлено на ${formatCount(n)} ${ru(n, 'совпадении', 'совпадениях', 'совпадениях')}`,
  unreadable: (n) => `${n} ${ru(n, 'нечитаемая папка', 'нечитаемые папки', 'нечитаемых папок')}`,
  cancelled: 'остановлено',
  stop: 'Остановить',
  again: 'Искать снова',
  gotoFile: 'Перейти к файлу',
  finished: (hits, unreadable) =>
    `Поиск завершён: ${hits} ${ru(hits, 'совпадение', 'совпадения', 'совпадений')}` +
    (unreadable > 0
      ? `, ${unreadable} ${ru(unreadable, 'нечитаемая папка', 'нечитаемые папки', 'нечитаемых папок')}`
      : ''),
  failed: (msg) => `Ошибка поиска: ${msg}`,
  title: 'Найти файлы',
  searchIn: 'Искать в',
  currentFolder: 'Текущая папка',
  markedFolders: (n) => `${n} ${ru(n, 'отмеченная папка', 'отмеченные папки', 'отмеченных папок')}`,
  name: 'Имя',
  namePlaceholder: '*.mp3;*.flac  (пусто = все)',
  mode: 'Шаблон',
  modes: { glob: 'Glob', regex: 'Regex', text: 'Текст' },
  template: 'Заготовка',
  templateNone: '– шаблон –',
  caseSensitive: 'С учётом регистра',
  wholeName: 'Имя целиком',
  kinds: 'Типы',
  files: 'Файлы',
  folders: 'Папки',
  links: 'Ссылки',
  size: 'Размер',
  min: 'мин.',
  max: 'макс.',
  modified: 'Изменён',
  anyTime: 'в любое время',
  lastDays: 'за последние',
  days: 'дн.',
  between: 'между',
  and: 'и',
  content: 'Содержит текст',
  contentPlaceholder: 'текст внутри файла (необязательно)',
  maxFileSize: 'макс. размер файла (МБ)',
  hidden: 'Скрытые элементы',
  followLinks: 'Переходить по ссылкам',
  depth: 'Макс. глубина',
  depthPlaceholder: 'все',
  excludes: 'Исключить',
  maxHits: 'Макс. совпадений',
  newTab: 'Открыть в новой вкладке',
  saveTemplate: 'Сохранить как шаблон…',
  templateName: 'Название шаблона',
  deleteTemplate: (label) => `Удалить шаблон «${label}»`,
  templatesFull: (max) =>
    `Не более ${max} ${ru(max, 'собственного шаблона', 'собственных шаблонов', 'собственных шаблонов')} – сначала удалите один.`,
  templateSaved: (label) => `Шаблон «${label}» сохранён.`,
  recent: 'Недавние поиски',
  find: 'Найти',
  cancel: 'Отмена',
  noFolder: 'Нет папки для поиска.',
  tooManyTabs: 'Открыто слишком много вкладок – сначала закройте часть.',
  invalidNumber: 'Введите число.',
  tooLarge: (max) => `Не более ${formatCount(max)}.`,
  noKind: 'Выберите хотя бы один тип.',
  finderTitle: (root) => `Найти папку – ${root}`,
  filter: 'Фильтр',
  filterPlaceholder: 'введите для фильтрации (нечёткий поиск)',
  folderColumn: 'Папка',
  open: 'Открыть',
  finderCount: (shown, all) =>
    shown === all
      ? `${formatCount(all)} ${ru(all, 'папка', 'папки', 'папок')}`
      : `${formatCount(shown)} из ${formatCount(all)} ${ru(all, 'папки', 'папок', 'папок')}`,
  depthAll: '∞',
  own: 'Свои',
  metaSection: 'Метаданные (ExifTool)',
  metaTag: 'Тег',
  metaOperator: 'Оператор',
  metaValue: 'Значение',
  metaOperators: {
    exists: 'существует',
    missing: 'отсутствует',
    equals: 'равно',
    contains: 'содержит',
    regex: 'соответствует (регулярное выражение)',
    gt: 'больше',
    lt: 'меньше',
    before: 'раньше',
    after: 'позже',
  },
  metaDatePlaceholder: 'ГГГГ-ММ-ДД',
  metaHelp: 'Совпадать могут только файлы. Строка без тега не используется.',
  metaBlocked: 'Для этих условий нужен ExifTool. Установите его или удалите условия.',
  metaClear: 'Удалить условия',
  metaSeeSection: 'См. «Метаданные (ExifTool)» выше.',
  metaProblems: {
    invalidKey: 'Введите тег, например Artist, EXIF:Model или @taken.',
    barredGroup: 'Эту группу нельзя использовать в условии.',
    emptyValue: 'Введите значение.',
    metaNumber: 'Введите число.',
    invalidDate: 'Введите корректную дату в формате ГГГГ-ММ-ДД.',
  },
  metaChecked: (n) => `Проверено файлов на метаданные: ${formatCount(n)}`,
  metaLimit: (max) =>
    `остановлено после проверки метаданных у ${formatCount(max)} файлов – сузьте поиск`,
};
