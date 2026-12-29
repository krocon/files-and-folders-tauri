import { localeFor, type PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { TEXTS_EN } from '../../features/workspace/texts';
import { files as countFiles, folders as countFolders, foldersGen } from './words';

/** User-facing texts of the window skeleton. */
export const workspace: PartialTranslation<typeof TEXTS_EN> = {
  sideName: (side: 'left' | 'right') => (side === 'left' ? 'Левая панэль' : 'Правая панэль'),
  pathLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Шлях, левая панэль' : 'Шлях, правая панэль',
  tabsLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Укладкі, левая панэль' : 'Укладкі, правая панэль',
  homeFolder: 'хатняя папка',
  homeTitle: 'Хатняя папка',
  favoriteAdd: 'Дадаць у абранае',
  favoriteRemove: 'Прыбраць з абранага',
  newTab: 'Дубляваць укладку',
  closeTab: 'Закрыць укладку',
  tabMenu: {
    reload: 'Абнавіць',
    close: 'Закрыць укладку',
    moveToOther: (side: 'left' | 'right') =>
      side === 'left'
        ? 'Перамясціць укладку на правую панэль'
        : 'Перамясціць укладку на левую панэль',
    cloneToOther: (side: 'left' | 'right') =>
      side === 'left' ? 'Дубляваць укладку на правай панэлі' : 'Дубляваць укладку на левай панэлі',
    moveLeft: 'Перамясціць укладку ўлева',
    moveRight: 'Перамясціць укладку ўправа',
    history: 'Гісторыя',
  },
  /** Dragging tabs (design 031 E2–E4). */
  tabDrag: {
    label: (copy: boolean, title: string, side: 'left' | 'right', position: number) =>
      `${copy ? 'Капіяваць' : 'Перамясціць'} укладку ${title} → ${side === 'left' ? 'злева' : 'справа'}, месца ${position}`,
    noTarget: (title: string) => `Укладка ${title} – тут нельга адпусціць`,
    lastTab: (isMac: boolean) =>
      `Апошняя ўкладка панэлі застаецца – ${isMac ? '⌥' : 'Ctrl'}: капіяваць яе`,
    full: 'На той панэлі ўжо найбольшая колькасць укладак',
    hint: (isMac: boolean) => `${isMac ? '⌥' : 'Ctrl'}: капіяваць · Esc: скасаваць`,
  },
  splitter: 'Раздзяляльнік панэляў (двайная пстрычка: 50 / 50)',
  dismiss: 'Схаваць',
  /** A folder that is not there (a favourite, a recent folder): ways out in the error banner. */
  missing: {
    volume: (name: string) => `Дыск «${name}» не падключаны.`,
    network: 'Папка не знойдзена на сеткавым дыску – магчыма, яна проста зараз недаступная.',
    removeFavorite: 'Прыбраць з абранага',
    goTo: (name: string) => `Перайсці да «${name}»`,
    retry: 'Паўтарыць',
  },
  sessionLoadFailed: 'Не ўдалося загрузіць захаваны сеанс.',
  sessionSaveFailed: 'Не ўдалося захаваць сеанс:',
  /** Design 027: `folder-memory.json`. */
  folderMemoryBroken: (bad: string | null) =>
    bad
      ? `Памяць папак (folder-memory.json) была пашкоджана і захавана як ${bad}; яна пачынаецца пустой.`
      : 'Памяць папак (folder-memory.json) была пашкоджана; яна пачынаецца пустой і ў гэтым сеансе не захоўваецца.',
  folderMemoryUnreadable:
    'Не ўдалося прачытаць памяць папак (folder-memory.json); у гэтым сеансе яна не захоўваецца.',
  folderMemorySaveFailed: 'Не ўдалося захаваць памяць папак:',
  folderReplaced: (from: string, to: string) =>
    `Папкі больш не існуе: ${from} – замест яе паказана ${to}.`,
  comingIn: (prompt: string) => `З’явіцца ў промпце ${prompt}`,
  loading: 'Загрузка…',
  /** Design 029 E4/E5: a folder that is slow to open. */
  slowFolder: 'Папка доўга не адказвае…',
  cancelLoading: 'Скасаваць',
  cancelHint: 'Esc',
  openCancelled: 'Адкрыццё папкі скасавана.',
  retry: 'Паспрабаваць зноў',
  refreshing: 'абнаўленне…',
  /** Design 030 E3/E4: a listing from the cache, not checked yet. */
  cachedAt: (at: Date) =>
    `станам на ${at.toLocaleTimeString(localeFor('be'), { hour: '2-digit', minute: '2-digit' })} · праверка…`,
  cachedTitle: (at: Date) =>
    `Паказана з памяці (${at.toLocaleString(localeFor('be'))}) – папка чытаецца зноў. Да таго часу выдаленне, перамяшчэнне і перайменаванне недаступныя.`,
  cachedAnnounce: 'Паказана з памяці, папка правяраецца.',
  unchecked: 'папка яшчэ правяраецца – паспрабуйце зноў праз момант',
  unreadable: (n: number) => `не чытаецца: ${n}`,
  /** Folder watching (design 012 E2). */
  notWatched: (reason: string | null) =>
    reason === 'network'
      ? 'не абнаўляецца аўтаматычна (сеткавы дыск)'
      : 'не абнаўляецца аўтаматычна',
  slowWatched: 'аўтаматычнае абнаўленне апытаннем',
  watchHint: 'Абнавіць можна дзеяннем «Абнавіць» (Ctrl+R / ⌘R)',
  calculating: (n: number) =>
    n === 1 ? 'Вылічэнне памеру папкі…' : `Вылічэнне памеру ${foldersGen(n)}…`,
  hiddenMarked: (n: number) => `+${n} пазначана, але схавана фільтрам`,
  removing: 'Выдаляецца…',
  /** The row of a file a download is writing (setting `view.downloadRows`). */
  arriving: {
    row: 'Спампоўваецца – гэта яшчэ не файл',
    processing: 'Спампавана – ідзе апрацоўка…',
    of: (done: string, total: string) => `${done} з ${total}`,
    sofar: (done: string) => `пакуль ${done}`,
  },
  runProgramTitle: 'Запусціць праграму?',
  runProgramMessage: 'Гэты файл – праграма. Запускайце яе, толькі калі давяраеце ёй.',
  runProgramConfirm: 'Запусціць',
  pathInput: 'Перайсці да шляху',
  /** Placeholder of the path field (079): what Enter does with a file path. */
  pathPlaceholder: 'Папка або файл – файл адкрываецца (Shift+Enter: толькі перайсці)',
  /** Tooltip of the path field (079). */
  pathFieldHint:
    'Enter: перайсці ў папку; калі гэта шлях да файла, файл таксама адкрываецца, як пры двайной пстрычцы.\nShift+Enter: толькі перайсці, нічога не адкрываецца.\nEsc: скасаваць.',
  enterPathHint: (shortcut: string) =>
    (shortcut ? `Пстрыкніце, каб увесці шлях (${shortcut})` : 'Пстрыкніце, каб увесці шлях') +
    ' – калі гэта шлях да файла, файл адкрываецца',
  folderMenu: 'Папкі: хатняя, дыскі, укладкі іншай панэлі, абранае, нядаўнія',
  showHidden: 'Паказваць схаваныя файлы',
  filter: 'Фільтр',
  filterPlaceholder: '*.txt -draft',
  /** Total Commander-style Quick Search bar at the bottom of the file list. */
  quickSearch: {
    label: 'Хуткі пошук',
    placeholder: 'Хуткі пошук…',
    prevMatch: 'Папярэдняе супадзенне (↑)',
    nextMatch: 'Наступнае супадзенне (↓)',
    toggleFilter: (isMac: boolean) =>
      isMac ? 'Адфільтраваць спіс (Ctrl+S / ⌘S)' : 'Адфільтраваць спіс (Ctrl+S)',
    close: 'Закрыць хуткі пошук (Esc)',
    noMatch: 'Супадзенняў няма',
    count: (current: number, total: number) => (current > 0 ? `${current} / ${total}` : `${total}`),
  },
  folderMenuFilter: 'Фільтр папак…',
  folderMenuNoMatch: 'Супадзенняў няма',
  menuHome: 'Хатняя папка',
  menuOtherTabs: (side: 'left' | 'right') =>
    side === 'left' ? 'Укладкі левай панэлі' : 'Укладкі правай панэлі',
  menuFavorites: 'Абранае',
  menuRecent: 'Нядаўнія',
  menuConnected: 'падключаны',
  menuUnreachable: 'недасяжны',
  menuEmpty: '(няма)',
  emptyFolder: 'Гэтая папка пустая.',
  noHits: 'Вынікаў (пакуль) няма.',
  /** Screen-reader prefix of a marked row. */
  marked: 'пазначана, ',
  lossyName: 'Назва змяшчае несапраўдныя сімвалы – пераход пакуль не падтрымліваецца',
  columns: {
    name: 'Назва',
    ext: 'Паш.',
    size: 'Памер',
    modified: 'Зменена',
    folder: 'Папка',
    path: 'Шлях',
    group: 'Група',
    created: 'Створана',
    accessed: 'Доступ',
    attrs: 'Атр.',
    type: 'Тып',
  },
  /** The "Type" column (design 041 E2). */
  types: { folder: 'Папка', link: 'Спасылка', file: 'Файл' },
  bytesTitle: (marked: number, total: number) =>
    `${formatCount(marked)} / ${formatCount(total)} байтаў`,
  status: {
    in: 'у',
    files: (n: number) => countFiles(n),
    folders: (n: number) => countFolders(n),
  },
};
