import type { PartialTranslation } from '../../core/i18n/i18n';
import type { STARTER_EN } from '../../features/starter/starter-texts';

function ru(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n);
  const m10 = a % 10;
  const m100 = a % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
}

/** Русские тексты стартового меню (design 032). */
export const starter: PartialTranslation<typeof STARTER_EN> = {
  category: 'Стартовое меню',
  title: 'Изменить стартовое меню',
  intro:
    'Ваше меню быстрого запуска (меню «Старт», Alt+S): программы и скрипты с параметрами, папки для быстрого перехода, подменю. Ничего не запускается через оболочку – каждое слово параметров передаётся как отдельный аргумент.',
  entries: 'Пункты',
  noEntries: 'Пунктов пока нет – добавьте их кнопками ниже.',
  listHelp: 'Alt+↑/↓ переместить, Alt+→/← вложить / вынести из подменю выше, Delete удаляет.',
  kinds: {
    program: 'Программа',
    folder: 'Папка',
    submenu: 'Подменю',
    separator: 'Разделитель',
  },
  addFolder: 'Папка',
  addSubmenu: 'Подменю',
  addSeparator: 'Разделитель',
  addCurrentFolder: 'Текущая папка',
  addCursorFile: 'Файл под курсором',
  addGroup: 'Добавить',
  arrangeGroup: 'Упорядочить',
  moveUp: 'Вверх',
  moveDown: 'Вниз',
  indent: 'В подменю',
  outdent: 'Из подменю',
  remove: 'Удалить',
  details: 'Пункт',
  noSelection: 'Выберите пункт слева или добавьте новый.',
  label: 'Название',
  program: 'Команда (программа или скрипт)',
  programHelp:
    'Имя программы из PATH (code, notepad.exe) или абсолютный путь; ~ – ваша домашняя папка. На macOS также .app.',
  params: 'Параметры',
  paramsHelp:
    '%P%N файл под курсором (полный путь) · %N его имя · %O имя без расширения · %E расширение · %P / %T папка активной / другой панели · %S все отмеченные элементы · %% знак процента. Кавычки объединяют слова.',
  workingDir: 'Начальная папка',
  workingDirHelp: 'Пусто = папка активной панели. Допустимы %P, %T и ~.',
  terminal: 'Запускать в окне терминала',
  terminalHelp: 'Показывает вывод; окно остаётся открытым после завершения.',
  folder: 'Папка',
  folderHelp: 'Абсолютный путь или ~/… – активная панель перейдёт туда.',
  shortcut: 'Горячая клавиша',
  shortcutHelp: 'Необязательно, в формате раскладки, например Alt+Shift+1 или Mod+Shift+E.',
  shortcutInvalid: 'Недопустимое сочетание клавиш.',
  shortcutTaken: (owner) => `Уже используется: «${owner}».`,
  separatorInfo: 'Разделительная линия между пунктами.',
  submenuInfo: 'Пункты ниже с большим отступом относятся к этому подменю.',
  newProgram: 'Новая программа',
  newFolder: 'Новая папка',
  newSubmenu: 'Новое подменю',
  problems: {
    label: 'Название не задано.',
    program: 'Команда должна быть именем программы или абсолютным путём без подстановок.',
    folder: 'Папка должна быть абсолютным путём (или начинаться с ~).',
    params_quote: 'Незакрытая кавычка в параметрах.',
    params_files: '%S должен быть отдельным словом среди параметров.',
    working_dir: 'Начальная папка должна быть абсолютной (или начинаться с %P, %T или ~).',
    too_deep: 'Слишком глубокая вложенность подменю.',
    too_long: 'Слишком много параметров.',
  },
  problemCount: (n) =>
    `${n} ${ru(n, 'пункт нужно исправить', 'пункта нужно исправить', 'пунктов нужно исправить')} перед сохранением.`,
  file: (path) => `Сохранено в ${path}`,
  cancel: 'Отмена',
  save: 'Сохранить',
  saveFailed: (reason) => `Ошибка сохранения: ${reason}`,
  loadFailed: (reason) => `Не удалось загрузить стартовое меню: ${reason}`,
  invalidEntry: (label, problem) => `${label}: ${problem}`,
  started: (label, n) =>
    n === 1 ? `Запущено: ${label}` : `${label}: запущено ${n} ${ru(n, 'раз', 'раза', 'раз')}`,
  noFolder: 'В активной панели не открыта папка.',
  tooMany: (max) => `Не более ${max} ${ru(max, 'пункта', 'пунктов', 'пунктов')}.`,
};
