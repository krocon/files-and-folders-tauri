import { localeFor, type PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { TEXTS_EN } from '../../features/workspace/texts';

function ru(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n);
  const m10 = a % 10;
  const m100 = a % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
}

/** Русские тексты каркаса окна (design 015). */
export const workspace: PartialTranslation<typeof TEXTS_EN> = {
  sideName: (side) => (side === 'left' ? 'Левая панель' : 'Правая панель'),
  pathLabel: (side) => (side === 'left' ? 'Путь, левая панель' : 'Путь, правая панель'),
  tabsLabel: (side) => (side === 'left' ? 'Вкладки, левая панель' : 'Вкладки, правая панель'),
  homeFolder: 'домашняя папка',
  homeTitle: 'Домой',
  favoriteAdd: 'Добавить в избранное',
  favoriteRemove: 'Удалить из избранного',
  newTab: 'Клонировать вкладку',
  closeTab: 'Закрыть вкладку',
  tabMenu: {
    reload: 'Обновить',
    close: 'Закрыть вкладку',
    moveToOther: (side) =>
      side === 'left'
        ? 'Переместить вкладку на правую панель'
        : 'Переместить вкладку на левую панель',
    cloneToOther: (side) =>
      side === 'left'
        ? 'Клонировать вкладку на правую панель'
        : 'Клонировать вкладку на левую панель',
    moveLeft: 'Переместить вкладку влево',
    moveRight: 'Переместить вкладку вправо',
    history: 'История',
  },
  tabDrag: {
    label: (copy, title, side, position) =>
      `${copy ? 'Копировать' : 'Переместить'} вкладку ${title} → ${side === 'left' ? 'слева' : 'справа'}, позиция ${position}`,
    noTarget: (title) => `Вкладка ${title} – здесь нет цели`,
    lastTab: (isMac) => `Последняя вкладка стороны остаётся – ${isMac ? '⌥' : 'Ctrl'}: копировать`,
    full: 'На этой стороне уже максимальное число вкладок',
    hint: (isMac) => `${isMac ? '⌥' : 'Ctrl'}: копировать · Esc: отмена`,
  },
  splitter: 'Разделитель панелей (двойной щелчок: 50 / 50)',
  dismiss: 'Скрыть',
  missing: {
    volume: (name) => `Диск «${name}» не подключён.`,
    network: 'Папка не найдена на сетевом диске – возможно, он просто временно недоступен.',
    removeFavorite: 'Удалить из избранного',
    goTo: (name) => `Перейти в «${name}»`,
    retry: 'Повторить',
  },
  sessionLoadFailed: 'Не удалось загрузить сохранённую сессию.',
  sessionSaveFailed: 'Не удалось сохранить сессию:',
  folderMemoryBroken: (bad) =>
    bad
      ? `Память папок (folder-memory.json) оказалась повреждена и сохранена как ${bad}; начнётся с пустой.`
      : 'Память папок (folder-memory.json) оказалась повреждена; начнётся с пустой и не сохраняется в этой сессии.',
  folderMemoryUnreadable:
    'Не удалось прочитать память папок (folder-memory.json); она не сохраняется в этой сессии.',
  folderMemorySaveFailed: 'Не удалось сохранить память папок:',
  folderReplaced: (from, to) => `Папка больше не существует: ${from} – вместо неё показана ${to}.`,
  comingIn: (prompt) => `Появится в промпте ${prompt}`,
  loading: 'Загрузка…',
  slowFolder: 'Папка медленно отвечает…',
  cancelLoading: 'Отмена',
  cancelHint: 'Esc',
  openCancelled: 'Открытие папки отменено.',
  retry: 'Повторить',
  refreshing: 'обновление…',
  cachedAt: (at) =>
    `на ${at.toLocaleTimeString(localeFor('ru'), { hour: '2-digit', minute: '2-digit' })} · проверка…`,
  cachedTitle: (at) =>
    `Показано из памяти (${at.toLocaleString(localeFor('ru'))}) – папка перечитывается. Удаление, перемещение и переименование подождут до завершения.`,
  cachedAnnounce: 'Показано из памяти, идёт проверка папки.',
  unchecked: 'папка ещё проверяется – попробуйте снова через мгновение',
  unreadable: (n) => `${n} ${ru(n, 'нечитаемый', 'нечитаемых', 'нечитаемых')}`,
  notWatched: (reason) =>
    reason === 'network' ? 'без автообновления (сетевой диск)' : 'без автообновления',
  slowWatched: 'автообновление опросом',
  watchHint: 'Обновите командой «Обновить» (Ctrl+R / ⌘R)',
  calculating: (n) =>
    n === 1
      ? 'Подсчёт размера папки…'
      : `Подсчёт размера ${n} ${ru(n, 'папки', 'папок', 'папок')}…`,
  hiddenMarked: (n) =>
    `+${n} ${ru(n, 'отмечен, но скрыт фильтром', 'отмечено, но скрыто фильтром', 'отмечено, но скрыто фильтром')}`,
  removing: 'Удаление…',
  arriving: {
    row: 'Загружается – ещё не файл',
    processing: 'Загружено – обработка…',
    of: (done, total) => `${done} из ${total}`,
    sofar: (done) => `пока ${done}`,
  },
  runProgramTitle: 'Запустить программу?',
  runProgramMessage: 'Этот файл – программа. Запускайте её, только если доверяете ей.',
  runProgramConfirm: 'Запустить',
  pathInput: 'Перейти по пути',
  pathPlaceholder: 'Папка или файл – файл будет открыт (Shift+Enter: только перейти)',
  pathFieldHint:
    'Enter: перейти в папку; путь к файлу также открывает его, как двойной щелчок.\nShift+Enter: только перейти, ничего не открывать.\nEsc: отмена.',
  enterPathHint: (shortcut) =>
    (shortcut ? `Нажмите, чтобы ввести путь (${shortcut})` : 'Нажмите, чтобы ввести путь') +
    ' – путь к файлу открывает файл',
  folderMenu: 'Папки: домашняя, диски, вкладки другой панели, избранное, недавние',
  showHidden: 'Показать скрытые файлы',
  filter: 'Фильтр',
  filterPlaceholder: '*.txt -черновик',
  quickSearch: {
    label: 'Быстрый поиск',
    placeholder: 'Быстрый поиск…',
    prevMatch: 'Предыдущее совпадение (↑)',
    nextMatch: 'Следующее совпадение (↓)',
    toggleFilter: (isMac) => (isMac ? 'Фильтровать вид (Ctrl+S / ⌘S)' : 'Фильтровать вид (Ctrl+S)'),
    close: 'Закрыть быстрый поиск (Esc)',
    noMatch: 'Нет совпадений',
    count: (current, total) => (current > 0 ? `${current} / ${total}` : `${total}`),
  },
  folderMenuFilter: 'Фильтр папок…',
  folderMenuNoMatch: 'Нет совпадений',
  menuHome: 'Домой',
  menuOtherTabs: (side) => (side === 'left' ? 'Вкладки левой панели' : 'Вкладки правой панели'),
  menuFavorites: 'Избранное',
  menuRecent: 'Недавние',
  menuConnected: 'подключён',
  menuUnreachable: 'недоступен',
  menuEmpty: '(нет)',
  emptyFolder: 'Эта папка пуста.',
  noHits: 'Совпадений пока нет.',
  marked: 'отмечено, ',
  lossyName: 'Имя содержит недопустимые символы – переход пока не поддерживается',
  columns: {
    name: 'Имя',
    ext: 'Расш.',
    size: 'Размер',
    modified: 'Изменён',
    folder: 'Папка',
    path: 'Путь',
    group: 'Группа',
    created: 'Создан',
    accessed: 'Доступ',
    attrs: 'Атр.',
    type: 'Тип',
  },
  types: { folder: 'Папка', link: 'Ссылка', file: 'Файл' },
  bytesTitle: (marked, total) =>
    `${formatCount(marked)} / ${formatCount(total)} ${ru(total, 'байт', 'байта', 'байт')}`,
  status: {
    in: 'в',
    files: (n) => `${n} ${ru(n, 'файле', 'файлах', 'файлах')}`,
    folders: (n) => `${n} ${ru(n, 'папке', 'папках', 'папках')}`,
  },
};
