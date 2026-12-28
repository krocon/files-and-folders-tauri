import type { StarterKind, StarterProblemCode } from '../../core/starter/starter.models';
import type { STARTER_EN } from '../../features/starter/starter-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, entriesGen } from './words';

/** Texts of the starter menu (design 032). */
export const starter: PartialTranslation<typeof STARTER_EN> = {
  category: 'Меню запуску',
  title: 'Змінити меню запуску',
  intro:
    'Ваше власне меню швидкого запуску (меню «Запуск», Alt+S): програми та скрипти з параметрами, папки для переходу, підменю. Ніщо не проходить через оболонку – кожне слово параметрів є окремим аргументом.',
  entries: 'Елементи',
  noEntries: 'Ще немає елементів – додайте їх кнопками нижче.',
  listHelp: 'Alt+↑/↓ переміщує, Alt+→/← – у підменю вище / з нього, Delete вилучає.',
  kinds: {
    program: 'Програма',
    folder: 'Папка',
    submenu: 'Підменю',
    separator: 'Розділювач',
  } as Readonly<Record<StarterKind, string>>,
  addFolder: 'Папка',
  addSubmenu: 'Підменю',
  addSeparator: 'Розділювач',
  addCurrentFolder: 'Поточна папка',
  addCursorFile: 'Файл під курсором',
  addGroup: 'Додати',
  arrangeGroup: 'Упорядкувати',
  moveUp: 'Вгору',
  moveDown: 'Вниз',
  indent: 'У підменю',
  outdent: 'З підменю',
  remove: 'Вилучити',
  details: 'Елемент',
  noSelection: 'Виберіть елемент ліворуч або додайте новий.',
  label: 'Назва',
  program: 'Команда (програма або скрипт)',
  programHelp:
    'Назва програми, що є в PATH (code, notepad.exe), або абсолютний шлях; ~ – ваша домашня папка. У macOS також .app.',
  params: 'Параметри',
  paramsHelp:
    '%P%N файл під курсором (повний шлях) · %N його назва · %O назва без розширення · %E розширення · %P / %T папка активної / іншої панелі · %S усі позначені елементи · %% знак відсотка. Лапки об’єднують слова.',
  workingDir: 'Початкова папка',
  workingDirHelp: 'Порожньо = папка активної панелі. Дозволено %P, %T і ~.',
  terminal: 'Виконати у вікні термінала',
  terminalHelp: 'Показує вивід; після завершення вікно залишається відкритим.',
  folder: 'Папка',
  folderHelp: 'Абсолютний шлях або ~/… – активна панель перейде туди.',
  shortcut: 'Сполучення клавіш',
  shortcutHelp: 'Необов’язково, у записі на зразок Alt+Shift+1 або Mod+Shift+E.',
  shortcutInvalid: 'Це недійсне сполучення клавіш.',
  shortcutTaken: (owner: string) => `Уже використовується: «${owner}».`,
  separatorInfo: 'Лінія, що розділяє елементи.',
  submenuInfo: 'Елементи під ним із більшим відступом належать до цього підменю.',
  newProgram: 'Нова програма',
  newFolder: 'Нова папка',
  newSubmenu: 'Нове підменю',
  problems: {
    label: 'Назва порожня.',
    program: 'Команда має бути назвою програми або абсолютним шляхом, без заповнювачів.',
    folder: 'Папка має бути абсолютним шляхом (або починатися з ~).',
    params_quote: 'У параметрах є незакриті лапки.',
    params_files: '%S має бути окремим словом параметрів.',
    working_dir: 'Початкова папка має бути абсолютним шляхом (або починатися з %P, %T чи ~).',
    too_deep: 'Забагато вкладених підменю.',
    too_long: 'Забагато параметрів.',
  } as Readonly<Record<StarterProblemCode, string>>,
  problemCount: (n: number) =>
    `Перед збереженням потрібно виправити ${counted('елемент', 'елементи', 'елементів')(n)}.`,
  file: (path: string) => `Збережено в ${path}`,
  cancel: 'Скасувати',
  save: 'Зберегти',
  saveFailed: (reason: string) => `Не вдалося зберегти: ${reason}`,
  loadFailed: (reason: string) => `Не вдалося завантажити меню запуску: ${reason}`,
  invalidEntry: (label: string, problem: string) => `${label}: ${problem}`,
  started: (label: string, n: number) =>
    n === 1 ? `Запущено: ${label}` : `Запущено: ${label} (${counted('раз', 'рази', 'разів')(n)})`,
  noFolder: 'На активній панелі немає папки.',
  tooMany: (max: number) => `Не більше ніж ${entriesGen(max)}.`,
};
