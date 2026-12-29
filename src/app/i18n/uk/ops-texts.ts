import { num, type OPS_EN } from '../../features/ops/ops-texts';
import type { Danger } from '../../core/fs/fs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, errors, files, folders } from './words';

/** Texts of the file operations (central for prompt 015). */
export const ops: PartialTranslation<typeof OPS_EN> = {
  copy: 'Копіювати',
  move: 'Перемістити',
  entries: (n: number) => entries(n),
  counting: 'підрахунок…',
  counted: (f: number, dirs: number, size: string) => `${files(f)}, ${folders(dirs)}, ${size}`,
  unreadable: (n: number) => ` (не читається: ${n})`,
  to: 'До папки',
  suggestions: 'Пропозиції',
  newName: 'Назва в цільовій папці',
  ifExists: 'Якщо файл уже існує',
  conflictDefaults: {
    ask: 'Запитувати',
    overwrite: 'Перезаписати',
    skip: 'Пропустити',
    overwriteIfNewer: 'Перезаписати, якщо новіший',
    rename: 'Залишити обидва (нова назва)',
  },
  background: 'Виконати у фоні (поруч з іншими завданнями)',
  sameNames: (names: readonly string[]) =>
    `Елементи з різних папок мають однакову назву (${names.slice(0, 5).join(', ')}${names.length > 5 ? ', …' : ''}) – у цільовій папці вони збігатимуться.`,
  sameNamesOverwrite:
    'Якщо вибрано «Перезаписати», пізніший елемент без запиту замінить попередній із такою самою назвою.',
  cancel: 'Скасувати',
  ctrlEnter: 'Ctrl/⌘+Enter запускає · Esc скасовує',
  targetIsFile: 'Призначення – це файл. Виберіть папку.',
  sameFolder: 'Вихідна й цільова папки однакові – виберіть іншу папку або нову назву.',
  sameFolderMulti: 'Вихідна й цільова папки однакові – виберіть іншу папку.',
  emptyTarget: 'Введіть цільову папку.',

  deleteTitle: 'Видалити',
  deletePermanentTitle: 'Видалити остаточно',
  deleteTrashMessage: (n: number) => `Перемістити ${entries(n)} до смітника?`,
  /** `detail` (058): files and size once counted, e.g. "1,234 files, 4.2 GB". */
  deletePermanentMessage: (n: number, detail = '') =>
    `Остаточно видалити ${entries(n, num(n))}${detail ? ` (${detail})` : ''}? Цю дію не можна скасувати.`,
  filesAndSize: (f: number, size: string) => `${files(f, num(f))}, ${size}`,
  sizeUnknown: 'невідомо – не вдалося підрахувати',
  noCountInArchive: 'в архівах не підраховується',
  trashHint: (n: number) =>
    n === 1 ? 'Його можна відновити зі смітника.' : 'Їх можна відновити зі смітника.',
  moreEntries: (n: number) => `… і ще ${n}`,
  deleteSize: 'Розмір',
  sizeAtLeast: (size: string) => `щонайменше ${size}`,
  countedSoFar: (n: number) =>
    `Поки що підраховано ${entries(n)} – підрахунок триває, але видалити можна вже зараз`,
  filesAndDirs: (f: number, dirs: number) => `${files(f, num(f))}, ${folders(dirs, num(dirs))}`,
  toTrash: 'Перемістити до смітника',
  deletePermanent: 'Видалити остаточно',

  dangerTitle: 'Обережно',
  danger: (d: Danger) =>
    d === 'root' ? 'корінь диска або тому' : d === 'home' ? 'ваша домашня папка' : 'системна папка',
  dangerConfirm: 'Я знаю, що роблю, – включити ці шляхи',

  mkdirTitle: 'Створити папку',
  mkdirLabel: 'Назва папки',
  mkdirHelp: 'a/b/c створює вкладені папки.',
  mkdirConfirm: 'Створити',
  createFileTitle: 'Створити файл',
  createFileLabel: 'Назва файлу',
  createFileConfirm: 'Створити',
  renameTitle: 'Перейменувати',
  renameLabel: 'Нова назва',
  renameConfirm: 'Перейменувати',
  renameAnyway: 'Усе одно перейменувати',
  currentName: 'Поточна назва',
  emptyName: 'Введіть назву.',

  nothingSelected: 'Нічого не вибрано – позначте елементи або поставте курсор на один із них.',
  noFolder: 'На цій панелі немає відкритої папки.',
  oneEntry: 'Для перейменування потрібен рівно один елемент.',
  finishedWithErrors: (title: string, n: number) =>
    `${title}: ${errors(n)} – подробиці у «Завданнях».`,
  failed: (title: string, message: string) => `${title} – не вдалося: ${message}`,
  otherPanel: 'Інша панель',
  thisPanel: 'Ця панель',
  tabGroup: 'Вкладка',
  favouriteGroup: 'Обране',
  recentGroup: 'Недавні',
  /** Links (design 031 E8). */
  link: 'Створити посилання',
  linkConfirm: 'Створити посилання',
  linkName: 'Назва посилання',
  relative: 'Відносне посилання (залишається дійсним, якщо джерело й посилання переміщено разом)',
  ifLinkExists: 'Якщо така назва вже існує',
  linkExists: {
    fail: 'Повідомити про помилку (ніколи не замінювати)',
    keepBoth: 'Залишити обидва (нова назва)',
  },
  linkFromArchive:
    'На елементи всередині архіву не можна створити посилання – спочатку розпакуйте їх.',
};
