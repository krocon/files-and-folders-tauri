import { localeFor, type PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { TEXTS_EN } from '../../features/workspace/texts';
import { dirs, files, form } from './words';

export const workspace: PartialTranslation<typeof TEXTS_EN> = {
  sideName: (side: 'left' | 'right') => (side === 'left' ? 'Ляв панел' : 'Десен панел'),
  pathLabel: (side: 'left' | 'right') => (side === 'left' ? 'Път, ляв панел' : 'Път, десен панел'),
  tabsLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Раздели, ляв панел' : 'Раздели, десен панел',
  homeFolder: 'домашна папка',
  homeTitle: 'Домашна папка',
  favoriteAdd: 'Добавяне към предпочитаните',
  favoriteRemove: 'Премахване от предпочитаните',
  newTab: 'Дублиране на раздела',
  closeTab: 'Затваряне на раздела',
  tabMenu: {
    reload: 'Презареждане',
    close: 'Затваряне на раздела',
    moveToOther: (side: 'left' | 'right') =>
      side === 'left'
        ? 'Преместване на раздела в десния панел'
        : 'Преместване на раздела в левия панел',
    cloneToOther: (side: 'left' | 'right') =>
      side === 'left'
        ? 'Дублиране на раздела в десния панел'
        : 'Дублиране на раздела в левия панел',
    moveLeft: 'Преместване на раздела наляво',
    moveRight: 'Преместване на раздела надясно',
    history: 'Хронология',
  },
  /** Dragging tabs (design 031 E2–E4). */
  tabDrag: {
    label: (copy: boolean, title: string, side: 'left' | 'right', position: number) =>
      `${copy ? 'Копиране' : 'Преместване'} на раздел ${title} → ${side === 'left' ? 'вляво' : 'вдясно'}, позиция ${position}`,
    noTarget: (title: string) => `Раздел ${title} – тук няма цел`,
    lastTab: (isMac: boolean) =>
      `Последният раздел от една страна остава – ${isMac ? '⌥' : 'Ctrl'}: копиране`,
    full: 'Тази страна вече има най-големия брой раздели',
    hint: (isMac: boolean) => `${isMac ? '⌥' : 'Ctrl'}: копиране · Esc: отказ`,
  },
  splitter: 'Разделител на панелите (двойно щракване: 50 / 50)',
  dismiss: 'Скриване',
  /** A folder that is not there (a favourite, a recent folder): ways out in the error banner. */
  missing: {
    volume: (name: string) => `Устройството „${name}“ не е свързано.`,
    network:
      'Папката не е намерена на мрежовото устройство – може би само в момента не е достъпна.',
    removeFavorite: 'Премахване от предпочитаните',
    goTo: (name: string) => `Отиване в „${name}“`,
    retry: 'Нов опит',
  },
  sessionLoadFailed: 'Записаната сесия не можа да се зареди.',
  sessionSaveFailed: 'Сесията не можа да се запише:',
  /** Design 027: `folder-memory.json`. */
  folderMemoryBroken: (bad: string | null) =>
    bad
      ? `Паметта за папките (folder-memory.json) беше невалидна и е запазена като ${bad}; започва празна.`
      : 'Паметта за папките (folder-memory.json) беше невалидна; започва празна и не се записва в тази сесия.',
  folderMemoryUnreadable:
    'Паметта за папките (folder-memory.json) не можа да се прочете; не се записва в тази сесия.',
  folderMemorySaveFailed: 'Паметта за папките не можа да се запише:',
  folderReplaced: (from: string, to: string) =>
    `Папката вече не съществува: ${from} – вместо нея се показва ${to}.`,
  comingIn: (prompt: string) => `Предстои с prompt ${prompt}`,
  loading: 'Зареждане…',
  /** Design 029 E4/E5: a folder that is slow to open. */
  slowFolder: 'Папката отговаря бавно…',
  cancelLoading: 'Отказ',
  cancelHint: 'Esc',
  openCancelled: 'Отварянето на папката беше прекратено.',
  retry: 'Нов опит',
  refreshing: 'обновяване…',
  /** Design 030 E3/E4: a listing from the cache, not checked yet. */
  cachedAt: (at: Date) =>
    `към ${at.toLocaleTimeString(localeFor('bg'), { hour: '2-digit', minute: '2-digit' })} · проверка…`,
  cachedTitle: (at: Date) =>
    `Показано от паметта (${at.toLocaleString(localeFor('bg'))}) – папката се чете отново. Дотогава изтриването, преместването и преименуването изчакват.`,
  cachedAnnounce: 'Показано от паметта, папката се проверява.',
  unchecked: 'папката още се проверява – опитайте отново след малко',
  unreadable: (n: number) =>
    `${n} ${form(n, { one: 'не може да се прочете', other: 'не могат да се прочетат' })}`,
  /** Folder watching (design 012 E2). */
  notWatched: (reason: string | null) =>
    reason === 'network'
      ? 'без автоматично обновяване (мрежово устройство)'
      : 'без автоматично обновяване',
  slowWatched: 'автоматично обновяване чрез периодична проверка',
  watchHint: 'Обновете с действието „Презареждане“ (Ctrl+R / ⌘R)',
  calculating: (n: number) =>
    n === 1 ? 'Изчисляване на размера на папката…' : `Изчисляване на размера на ${n} папки…`,
  hiddenMarked: (n: number) =>
    `+${n} ${form(n, { one: 'маркиран, но скрит от филтъра', other: 'маркирани, но скрити от филтъра' })}`,
  removing: 'Премахва се…',
  /** The row of a file a download is writing (setting `view.downloadRows`). */
  arriving: {
    row: 'Изтегля се – още не е файл',
    processing: 'Изтеглен – обработва се…',
    of: (done: string, total: string) => `${done} от ${total}`,
    sofar: (done: string) => `${done} дотук`,
  },
  runProgramTitle: 'Да се изпълни ли програмата?',
  runProgramMessage: 'Този файл е програма. Изпълнете я само ако ѝ имате доверие.',
  runProgramConfirm: 'Изпълнение',
  pathInput: 'Отиване към път',
  /** Placeholder of the path field (079): what Enter does with a file path. */
  pathPlaceholder: 'Папка или файл – файлът се отваря (Shift+Enter: само отиване там)',
  /** Tooltip of the path field (079). */
  pathFieldHint:
    'Enter: отиване в папката; път до файл също отваря файла като двойно щракване.\nShift+Enter: само отиване там, нищо не се отваря.\nEsc: отказ.',
  enterPathHint: (shortcut: string) =>
    (shortcut ? `Щракнете, за да въведете път (${shortcut})` : 'Щракнете, за да въведете път') +
    ' – път до файл отваря файла',
  folderMenu: 'Папки: домашна, устройства, раздели на другия панел, предпочитани, последни',
  showHidden: 'Показване на скритите файлове',
  filter: 'Филтър',
  filterPlaceholder: '*.txt -чернова',
  /** Total Commander-style Quick Search bar at the bottom of the file list. */
  quickSearch: {
    label: 'Бързо търсене',
    placeholder: 'Бързо търсене…',
    prevMatch: 'Предишно съвпадение (↑)',
    nextMatch: 'Следващо съвпадение (↓)',
    toggleFilter: (isMac: boolean) =>
      isMac ? 'Филтриране на изгледа (Ctrl+S / ⌘S)' : 'Филтриране на изгледа (Ctrl+S)',
    close: 'Затваряне на бързото търсене (Esc)',
    noMatch: 'Няма съвпадение',
    count: (current: number, total: number) => (current > 0 ? `${current} / ${total}` : `${total}`),
  },
  folderMenuFilter: 'Филтриране на папките…',
  folderMenuNoMatch: 'Няма съвпадения',
  menuHome: 'Домашна папка',
  menuOtherTabs: (side: 'left' | 'right') =>
    side === 'left' ? 'Раздели на левия панел' : 'Раздели на десния панел',
  menuFavorites: 'Предпочитани',
  menuRecent: 'Последни',
  menuConnected: 'свързан',
  menuUnreachable: 'недостъпен',
  menuEmpty: '(няма)',
  emptyFolder: 'Тази папка е празна.',
  noHits: 'Няма резултати (още).',
  /** Screen-reader prefix of a marked row. */
  marked: 'маркиран, ',
  lossyName: 'Името съдържа невалидни знаци – придвижването още не се поддържа',
  columns: {
    name: 'Име',
    ext: 'Разш.',
    size: 'Размер',
    modified: 'Променен',
    folder: 'Папка',
    path: 'Път',
    group: 'Група',
    created: 'Създаден',
    accessed: 'Достъп',
    attrs: 'Атр.',
    type: 'Тип',
  },
  /** The "Type" column (design 041 E2). */
  types: { folder: 'Папка', link: 'Връзка', file: 'Файл' },
  bytesTitle: (marked: number, total: number) =>
    `${formatCount(marked)} / ${formatCount(total)} ${form(total, { one: 'байт', other: 'байта' })}`,
  status: {
    in: 'в',
    files: (n: number) => files(n),
    folders: (n: number) => dirs(n),
  },
};
