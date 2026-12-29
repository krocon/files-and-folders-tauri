import type { PartialTranslation } from '../../core/i18n/i18n';
import { num, type OPS_EN } from '../../features/ops/ops-texts';

const ruForm = (n: number, one: string, few: string, many: string): string => {
  const abs = Math.abs(n);
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
};

/** Русские тексты файловых операций (design 015). */
export const ops: PartialTranslation<typeof OPS_EN> = {
  copy: 'Копировать',
  move: 'Переместить',
  entries: (n) => `${n} ${ruForm(n, 'элемент', 'элемента', 'элементов')}`,
  counting: 'подсчёт…',
  counted: (files, dirs, size) =>
    `${files} ${ruForm(files, 'файл', 'файла', 'файлов')}, ${dirs} ${ruForm(dirs, 'папка', 'папки', 'папок')}, ${size}`,
  unreadable: (n) => ` (${n} не удалось прочитать)`,
  to: 'В папку',
  suggestions: 'Предложения',
  newName: 'Имя в целевой папке',
  ifExists: 'Если файл уже существует',
  conflictDefaults: {
    ask: 'Спрашивать',
    overwrite: 'Перезаписать',
    skip: 'Пропустить',
    overwriteIfNewer: 'Перезаписать, если новее',
    rename: 'Сохранить оба (новое имя)',
  },
  background: 'Выполнить в фоне (вместе с другими задачами)',
  sameNames: (names) =>
    `Элементы из разных папок имеют одинаковые имена (${names.slice(0, 5).join(', ')}${names.length > 5 ? ', …' : ''}) – в целевой папке они совпадут.`,
  sameNamesOverwrite:
    'При выборе «Перезаписать» более поздний элемент заменит более ранний с тем же именем без подтверждения.',
  cancel: 'Отмена',
  ctrlEnter: 'Ctrl/⌘+Enter запускает · Esc отменяет',
  targetIsFile: 'Указан файл – выберите папку.',
  sameFolder: 'Исходная и целевая папки совпадают – выберите другую папку или введите новое имя.',
  sameFolderMulti: 'Исходная и целевая папки совпадают – выберите другую папку.',
  emptyTarget: 'Укажите целевую папку.',
  deleteTitle: 'Удалить',
  deletePermanentTitle: 'Удалить навсегда',
  deleteTrashMessage: (n) =>
    `Переместить ${n} ${ruForm(n, 'элемент', 'элемента', 'элементов')} в корзину?`,
  deletePermanentMessage: (n, detail = '') =>
    `Удалить ${n === 1 ? '1 элемент' : `${num(n)} ${ruForm(n, 'элемент', 'элемента', 'элементов')}`}${detail ? ` (${detail})` : ''} навсегда? Это действие нельзя отменить.`,
  filesAndSize: (files, size) =>
    `${num(files)} ${ruForm(files, 'файл', 'файла', 'файлов')}, ${size}`,
  sizeUnknown: 'неизвестно – не удалось подсчитать',
  noCountInArchive: 'внутри архивов не подсчитывается',
  trashHint: (n) =>
    n === 1 ? 'Вы можете восстановить его из корзины.' : 'Вы можете восстановить их из корзины.',
  moreEntries: (n) => `… и ещё ${n}`,
  deleteSize: 'Размер',
  sizeAtLeast: (size) => `не менее ${size}`,
  countedSoFar: (n) =>
    `${ruForm(n, `пока подсчитан ${n} элемент`, `пока подсчитаны ${n} элемента`, `пока подсчитано ${n} элементов`)} – подсчёт продолжается, удалить можно уже сейчас`,
  filesAndDirs: (files, dirs) =>
    `${num(files)} ${ruForm(files, 'файл', 'файла', 'файлов')}, ${num(dirs)} ${ruForm(dirs, 'папка', 'папки', 'папок')}`,
  toTrash: 'Переместить в корзину',
  deletePermanent: 'Удалить навсегда',
  dangerTitle: 'Осторожно',
  danger: (d) =>
    d === 'root'
      ? 'корень диска или тома'
      : d === 'home'
        ? 'ваша домашняя папка'
        : 'системная папка',
  dangerConfirm: 'Я понимаю, что делаю – включить эти пути',
  mkdirTitle: 'Создать папку',
  mkdirLabel: 'Имя папки',
  mkdirHelp: 'a/b/c создаёт вложенные папки.',
  mkdirConfirm: 'Создать',
  createFileTitle: 'Создать файл',
  createFileLabel: 'Имя файла',
  createFileConfirm: 'Создать',
  renameTitle: 'Переименовать',
  renameLabel: 'Новое имя',
  renameConfirm: 'Переименовать',
  renameAnyway: 'Всё равно переименовать',
  currentName: 'Текущее имя',
  emptyName: 'Введите имя.',
  nothingSelected: 'Ничего не выбрано – отметьте элементы или наведите курсор на один из них.',
  noFolder: 'На этой панели не открыта папка.',
  oneEntry: 'Для переименования нужен ровно один элемент.',
  finishedWithErrors: (title, n) =>
    `${title}: ${n} ${ruForm(n, 'ошибка', 'ошибки', 'ошибок')} – подробности в Задачах.`,
  failed: (title, message) => `Ошибка (${title}): ${message}`,
  otherPanel: 'Другая панель',
  thisPanel: 'Эта панель',
  tabGroup: 'Вкладка',
  favouriteGroup: 'Избранное',
  recentGroup: 'Недавние',
  link: 'Создать ссылку',
  linkConfirm: 'Создать ссылку',
  linkName: 'Имя ссылки',
  relative: 'Относительная ссылка (остаётся рабочей при совместном перемещении с источником)',
  ifLinkExists: 'Если имя уже существует',
  linkExists: {
    fail: 'Сообщить об ошибке (никогда не заменять)',
    keepBoth: 'Сохранить оба (новое имя)',
  },
  linkFromArchive: 'Нельзя создать ссылку на элементы внутри архива – сначала распакуйте их.',
};
