import { localeFor, type PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { TEXTS_EN } from '../../features/workspace/texts';
import { dirs, files, form } from './words';

export const workspace: PartialTranslation<typeof TEXTS_EN> = {
  sideName: (side: 'left' | 'right') => (side === 'left' ? 'Лев панел' : 'Десен панел'),
  pathLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Патека, лев панел' : 'Патека, десен панел',
  tabsLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Картички, лев панел' : 'Картички, десен панел',
  homeFolder: 'домашна папка',
  homeTitle: 'Домашна папка',
  favoriteAdd: 'Додај во омилени',
  favoriteRemove: 'Отстрани од омилени',
  newTab: 'Дуплирај картичка',
  closeTab: 'Затвори картичка',
  tabMenu: {
    reload: 'Вчитај повторно',
    close: 'Затвори картичка',
    moveToOther: (side: 'left' | 'right') =>
      side === 'left' ? 'Премести картичка во десниот панел' : 'Премести картичка во левиот панел',
    cloneToOther: (side: 'left' | 'right') =>
      side === 'left' ? 'Дуплирај картичка за десниот панел' : 'Дуплирај картичка за левиот панел',
    moveLeft: 'Премести картичка налево',
    moveRight: 'Премести картичка надесно',
    history: 'Историја',
  },
  tabDrag: {
    label: (copy: boolean, title: string, side: 'left' | 'right', position: number) =>
      `${copy ? 'Копирај' : 'Премести'} картичка ${title} → ${side === 'left' ? 'лево' : 'десно'}, позиција ${position}`,
    noTarget: (title: string) => `Картичка ${title} – тука нема цел`,
    lastTab: (isMac: boolean) =>
      `Последната картичка на една страна останува – ${isMac ? '⌥' : 'Ctrl'}: копирај ја`,
    full: 'Таа страна веќе го има најголемиот број картички',
    hint: (isMac: boolean) => `${isMac ? '⌥' : 'Ctrl'}: копирај · Esc: откажи`,
  },
  splitter: 'Делител на панелите (двоен клик: 50 / 50)',
  dismiss: 'Скриј',
  missing: {
    volume: (name: string) => `Дискот „${name}“ не е поврзан.`,
    network: 'Папката не е најдена на мрежниот диск – можеби само моментално не е достапна.',
    removeFavorite: 'Отстрани од омилени',
    goTo: (name: string) => `Оди на „${name}“`,
    retry: 'Обиди се повторно',
  },
  sessionLoadFailed: 'Зачуваната сесија не можеше да се вчита.',
  sessionSaveFailed: 'Сесијата не можеше да се зачува:',
  folderMemoryBroken: (bad: string | null) =>
    bad
      ? `Меморијата за папки (folder-memory.json) беше неважечка и е задржана како ${bad}; почнува празна.`
      : 'Меморијата за папки (folder-memory.json) беше неважечка; почнува празна и не се зачувува во оваа сесија.',
  folderMemoryUnreadable:
    'Меморијата за папки (folder-memory.json) не можеше да се прочита; не се зачувува во оваа сесија.',
  folderMemorySaveFailed: 'Меморијата за папки не можеше да се зачува:',
  folderReplaced: (from: string, to: string) =>
    `Папката веќе не постои: ${from} – наместо неа се прикажува ${to}.`,
  comingIn: (prompt: string) => `Доаѓа во промпт ${prompt}`,
  loading: 'Се вчитува…',
  slowFolder: 'Папката бавно одговара…',
  cancelLoading: 'Откажи',
  cancelHint: 'Esc',
  openCancelled: 'Отворањето на папката е откажано.',
  retry: 'Обиди се повторно',
  refreshing: 'се освежува…',
  cachedAt: (at: Date) =>
    `состојба од ${at.toLocaleTimeString(localeFor('mk'), { hour: '2-digit', minute: '2-digit' })} · се проверува…`,
  cachedTitle: (at: Date) =>
    `Прикажано од меморијата (${at.toLocaleString(localeFor('mk'))}) – папката се чита повторно. Дотогаш бришењето, преместувањето и преименувањето чекаат.`,
  cachedAnnounce: 'Прикажано од меморијата, папката се проверува.',
  unchecked: 'папката сѐ уште се проверува – обидете се повторно за момент',
  unreadable: (n: number) => `${n} ${form(n, { one: 'нечитлива', other: 'нечитливи' })}`,
  notWatched: (reason: string | null) =>
    reason === 'network' ? 'не се освежува автоматски (мрежен диск)' : 'не се освежува автоматски',
  slowWatched: 'автоматско освежување со периодична проверка',
  watchHint: 'Вчитајте повторно со дејството „Вчитај повторно“ (Ctrl+R / ⌘R)',
  calculating: (n: number) =>
    n === 1
      ? 'Се пресметува големината на папката…'
      : `Се ${form(n, { one: 'пресметува големината', other: 'пресметуваат големините' })} на ${dirs(n)}…`,
  hiddenMarked: (n: number) =>
    `+${n} ${form(n, { one: 'означена, но скриена од филтерот', other: 'означени, но скриени од филтерот' })}`,
  removing: 'Се отстранува…',
  arriving: {
    row: 'Се презема – сѐ уште не е датотека',
    processing: 'Преземена – се обработува…',
    of: (done: string, total: string) => `${done} од ${total}`,
    sofar: (done: string) => `${done} досега`,
  },
  runProgramTitle: 'Да се изврши програмата?',
  runProgramMessage: 'Оваа датотека е програма. Извршете ја само ако ѝ верувате.',
  runProgramConfirm: 'Изврши',
  pathInput: 'Оди на патека',
  pathPlaceholder: 'Папка или датотека – датотеката се отвора (Shift+Enter: само оди таму)',
  pathFieldHint:
    'Enter: оди во папката; патека на датотека и ја отвора датотеката како двоен клик.\nShift+Enter: само оди таму, ништо не се отвора.\nEsc: откажи.',
  enterPathHint: (shortcut: string) =>
    (shortcut ? `Кликнете за да внесете патека (${shortcut})` : 'Кликнете за да внесете патека') +
    ' – патека на датотека ја отвора датотеката',
  folderMenu: 'Папки: домашна, дискови, картички на другиот панел, омилени, неодамнешни',
  showHidden: 'Прикажи скриени датотеки',
  filter: 'Филтер',
  filterPlaceholder: '*.txt -draft',
  quickSearch: {
    label: 'Брзо пребарување',
    placeholder: 'Брзо пребарување…',
    prevMatch: 'Претходно совпаѓање (↑)',
    nextMatch: 'Следно совпаѓање (↓)',
    toggleFilter: (isMac: boolean) =>
      isMac ? 'Филтрирај го приказот (Ctrl+S / ⌘S)' : 'Филтрирај го приказот (Ctrl+S)',
    close: 'Затвори го брзото пребарување (Esc)',
    noMatch: 'Нема совпаѓање',
    count: (current: number, total: number) => (current > 0 ? `${current} / ${total}` : `${total}`),
  },
  folderMenuFilter: 'Филтрирај папки…',
  folderMenuNoMatch: 'Нема совпаѓања',
  menuHome: 'Домашна папка',
  menuOtherTabs: (side: 'left' | 'right') =>
    side === 'left' ? 'Картички на левиот панел' : 'Картички на десниот панел',
  menuFavorites: 'Омилени',
  menuRecent: 'Неодамнешни',
  menuConnected: 'поврзано',
  menuUnreachable: 'недостапно',
  menuEmpty: '(нема)',
  emptyFolder: 'Оваа папка е празна.',
  noHits: '(Сѐ уште) нема резултати.',
  marked: 'означена, ',
  lossyName: 'Името содржи неважечки знаци – навигацијата сѐ уште не е поддржана',
  columns: {
    name: 'Име',
    ext: 'Наст.',
    size: 'Големина',
    modified: 'Изменето',
    folder: 'Папка',
    path: 'Патека',
    group: 'Група',
    created: 'Создадено',
    accessed: 'Пристапено',
    attrs: 'Атр.',
    type: 'Тип',
  },
  types: { folder: 'Папка', link: 'Врска', file: 'Датотека' },
  bytesTitle: (marked: number, total: number) =>
    `${formatCount(marked)} / ${formatCount(total)} ${form(total, { one: 'бајт', other: 'бајти' })}`,
  status: {
    in: 'во',
    files,
    folders: dirs,
  },
};
