import { localeFor, type PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { TEXTS_EN } from '../../features/workspace/texts';
import { counted, files, folders } from './words';

/**
 * User-facing texts of the window skeleton, kept in one place so that prompt
 * 015 (i18n) can translate them.
 */
export const workspace: PartialTranslation<typeof TEXTS_EN> = {
  sideName: (side: 'left' | 'right') => (side === 'left' ? 'Ліва панель' : 'Права панель'),
  pathLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Шлях, ліва панель' : 'Шлях, права панель',
  tabsLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Вкладки, ліва панель' : 'Вкладки, права панель',
  homeFolder: 'домашня папка',
  homeTitle: 'Домашня папка',
  favoriteAdd: 'Додати до обраного',
  favoriteRemove: 'Прибрати з обраного',
  newTab: 'Дублювати вкладку',
  closeTab: 'Закрити вкладку',
  tabMenu: {
    reload: 'Оновити',
    close: 'Закрити вкладку',
    moveToOther: (side: 'left' | 'right') =>
      side === 'left'
        ? 'Перемістити вкладку на праву панель'
        : 'Перемістити вкладку на ліву панель',
    cloneToOther: (side: 'left' | 'right') =>
      side === 'left' ? 'Дублювати вкладку на праву панель' : 'Дублювати вкладку на ліву панель',
    moveLeft: 'Перемістити вкладку ліворуч',
    moveRight: 'Перемістити вкладку праворуч',
    history: 'Історія',
  },
  /** Dragging tabs (design 031 E2–E4). */
  tabDrag: {
    label: (copy: boolean, title: string, side: 'left' | 'right', position: number) =>
      `${copy ? 'Копіювати' : 'Перемістити'} вкладку ${title} → ${side === 'left' ? 'ліворуч' : 'праворуч'}, позиція ${position}`,
    noTarget: (title: string) => `Вкладка ${title} – тут не можна скинути`,
    lastTab: (isMac: boolean) =>
      `Остання вкладка панелі залишається – ${isMac ? '⌥' : 'Ctrl'}: копіювати її`,
    full: 'На тій панелі вже найбільша кількість вкладок',
    hint: (isMac: boolean) => `${isMac ? '⌥' : 'Ctrl'}: копіювати · Esc: скасувати`,
  },
  splitter: 'Роздільник панелей (подвійне клацання: 50 / 50)',
  dismiss: 'Приховати',
  /** A folder that is not there (a favourite, a recent folder): ways out in the error banner. */
  missing: {
    volume: (name: string) => `Диск «${name}» не підключено.`,
    network: 'Папку на мережевому диску не знайдено – можливо, вона недоступна лише зараз.',
    removeFavorite: 'Прибрати з обраного',
    goTo: (name: string) => `Перейти до «${name}»`,
    retry: 'Повторити',
  },
  sessionLoadFailed: 'Не вдалося завантажити збережений сеанс.',
  sessionSaveFailed: 'Не вдалося зберегти сеанс:',
  /** Design 027: `folder-memory.json`. */
  folderMemoryBroken: (bad: string | null) =>
    bad
      ? `Пам’ять папок (folder-memory.json) була недійсною, її збережено як ${bad}; починаємо з порожньої.`
      : 'Пам’ять папок (folder-memory.json) була недійсною; починаємо з порожньої, у цьому сеансі вона не зберігається.',
  folderMemoryUnreadable:
    'Не вдалося прочитати пам’ять папок (folder-memory.json); у цьому сеансі вона не зберігається.',
  folderMemorySaveFailed: 'Не вдалося зберегти пам’ять папок:',
  folderReplaced: (from: string, to: string) =>
    `Папки більше не існує: ${from} – натомість показано ${to}.`,
  comingIn: (prompt: string) => `З’явиться в промпті ${prompt}`,
  loading: 'Завантаження…',
  /** Design 029 E4/E5: a folder that is slow to open. */
  slowFolder: 'Папка відповідає повільно…',
  cancelLoading: 'Скасувати',
  cancelHint: 'Esc',
  openCancelled: 'Відкриття папки скасовано.',
  retry: 'Спробувати ще раз',
  refreshing: 'оновлення…',
  /** Design 030 E3/E4: a listing from the cache, not checked yet. */
  cachedAt: (at: Date) =>
    `станом на ${at.toLocaleTimeString(localeFor('uk'), { hour: '2-digit', minute: '2-digit' })} · перевірка…`,
  cachedTitle: (at: Date) =>
    `Показано з пам’яті (${at.toLocaleString(localeFor('uk'))}) – папка читається знову. Доти видалення, переміщення та перейменування недоступні.`,
  cachedAnnounce: 'Показано з пам’яті, папка перевіряється.',
  unchecked: 'папка ще перевіряється – спробуйте ще раз за мить',
  unreadable: (n: number) => `не читається: ${n}`,
  /** Folder watching (design 012 E2). */
  notWatched: (reason: string | null) =>
    reason === 'network'
      ? 'без автоматичного оновлення (мережевий диск)'
      : 'без автоматичного оновлення',
  slowWatched: 'автоматичне оновлення опитуванням',
  watchHint: 'Оновіть дією «Оновити» (Ctrl+R / ⌘R)',
  calculating: (n: number) =>
    n === 1
      ? 'Обчислення розміру папки…'
      : `Обчислення розмірів ${counted('папки', 'папок', 'папок')(n)}…`,
  hiddenMarked: (n: number) => `+${n} позначено, але приховано фільтром`,
  removing: 'Видаляється…',
  /** The row of a file a download is writing (setting `view.downloadRows`). */
  arriving: {
    row: 'Завантажується – це ще не файл',
    processing: 'Завантажено – обробляється…',
    of: (done: string, total: string) => `${done} з ${total}`,
    sofar: (done: string) => `поки що ${done}`,
  },
  runProgramTitle: 'Запустити програму?',
  runProgramMessage: 'Цей файл є програмою. Запускайте її, лише якщо довіряєте їй.',
  runProgramConfirm: 'Запустити',
  pathInput: 'Перейти за шляхом',
  /** Placeholder of the path field (079): what Enter does with a file path. */
  pathPlaceholder: 'Папка або файл – файл буде відкрито (Shift+Enter: лише перейти)',
  /** Tooltip of the path field (079). */
  pathFieldHint:
    'Enter: перейти до папки; шлях до файлу також відкриває файл, як подвійне клацання.\nShift+Enter: лише перейти, нічого не відкривається.\nEsc: скасувати.',
  enterPathHint: (shortcut: string) =>
    (shortcut ? `Клацніть, щоб ввести шлях (${shortcut})` : 'Клацніть, щоб ввести шлях') +
    ' – шлях до файлу відкриває файл',
  folderMenu: 'Папки: домашня, диски, вкладки іншої панелі, обране, недавні',
  showHidden: 'Показувати приховані файли',
  filter: 'Фільтр',
  filterPlaceholder: '*.txt -чернетка',
  /** Total Commander-style Quick Search bar at the bottom of the file list. */
  quickSearch: {
    label: 'Швидкий пошук',
    placeholder: 'Швидкий пошук…',
    prevMatch: 'Попередній збіг (↑)',
    nextMatch: 'Наступний збіг (↓)',
    toggleFilter: (isMac: boolean) =>
      isMac ? 'Фільтрувати список (Ctrl+S / ⌘S)' : 'Фільтрувати список (Ctrl+S)',
    close: 'Закрити швидкий пошук (Esc)',
    noMatch: 'Немає збігу',
    count: (current: number, total: number) => (current > 0 ? `${current} / ${total}` : `${total}`),
  },
  folderMenuFilter: 'Фільтрувати папки…',
  folderMenuNoMatch: 'Немає збігів',
  menuHome: 'Домашня папка',
  menuOtherTabs: (side: 'left' | 'right') =>
    side === 'left' ? 'Вкладки лівої панелі' : 'Вкладки правої панелі',
  menuFavorites: 'Обране',
  menuRecent: 'Недавні',
  menuConnected: 'підключено',
  menuUnreachable: 'недоступний',
  menuEmpty: '(немає)',
  emptyFolder: 'Ця папка порожня.',
  noHits: 'Результатів (ще) немає.',
  /** Screen-reader prefix of a marked row. */
  marked: 'позначено, ',
  lossyName: 'Назва містить недійсні символи – перехід поки що не підтримується',
  columns: {
    name: 'Назва',
    ext: 'Розш.',
    size: 'Розмір',
    modified: 'Змінено',
    folder: 'Папка',
    path: 'Шлях',
    group: 'Група',
    created: 'Створено',
    accessed: 'Доступ',
    attrs: 'Атр.',
    type: 'Тип',
  },
  /** The "Type" column (design 041 E2). */
  types: { folder: 'Папка', link: 'Посилання', file: 'Файл' },
  bytesTitle: (marked: number, total: number) =>
    `${formatCount(marked)} / ${counted('байт', 'байти', 'байтів')(total, formatCount(total))}`,
  status: {
    in: 'у',
    files: (n: number) => files(n),
    folders: (n: number) => folders(n),
  },
};
