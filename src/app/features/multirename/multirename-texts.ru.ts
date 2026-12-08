import type { Translation } from '../../core/i18n/i18n';
import type { MR_EN } from './multirename-texts';

const ruForm = (n: number, one: string, few: string, many: string): string => {
  const abs = Math.abs(n);
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
};

/** Русские тексты диалога группового переименования (design 015). */
export const MR_RU: Translation<typeof MR_EN> = {
  title: (n) => `Групповое переименование – ${n} ${ruForm(n, 'элемент', 'элемента', 'элементов')}`,
  pattern: 'Новое имя',
  patternHelp:
    '[N] имя · [E] расширение · [N2-5] часть (с 0, конец не включительно) · [C] счётчик · [P] [Q] [R] родительские папки · [D] дата · [T] время · [[ ]] скобки',
  insertToken: (t) => `Вставить ${t}`,
  unknownTokens: (list) => `Неизвестные, оставлены как текст: ${list}`,
  capitalize: 'Регистр',
  capitalizeModes: {
    none: 'без изменений',
    upper: 'ЗАГЛАВНЫЕ',
    lower: 'строчные',
    firstLetter: 'Первая буква заглавная',
    words: 'Слова С Заглавной',
    chicago: 'Заголовок (стиль Чикаго)',
  },
  counterStart: 'Счётчик от',
  counterStep: 'Шаг',
  counterDigits: 'Цифры',
  protectExtension: 'Защищать расширение',
  compoundExtensions: 'Двойные расширения (.tar.gz)',
  umlauts: 'Заменять умлауты (ä → ae)',
  riskyChars: 'Удалять нежелательные символы',
  spaceToUnderscore: 'Пробелы → _',
  removeParent: 'Удалить имя родительской папки',
  replaceEnabled: 'Поиск и замена',
  rowEnabled: (i) => `Замена ${i + 1} включена`,
  find: (i) => `Найти ${i + 1}`,
  replaceWith: (i) => `Заменить ${i + 1} на`,
  regex: 'Regex',
  onlyIf: 'только если',
  condition: (i) => `Условие ${i + 1} (/regex/ или текст)`,
  macros: 'Макросы',
  macrosFor: (i) => `Макросы для замены ${i + 1}`,
  show: 'Показать',
  filterAll: 'все',
  filterChanged: 'изменённые',
  filterErrors: 'ошибки',
  presets: 'Пресет:',
  presetLast: 'Последний использованный',
  presetSave: 'Сохранить как…',
  presetName: 'Имя пресета',
  presetSaveConfirm: 'Сохранить',
  presetDelete: 'Удалить пресет',
  presetReset: 'Сбросить',
  cancel: 'Отмена',
  rename: 'Переименовать',
  renameCount: (n) => (n > 0 ? `Переименовать (${n})` : 'Переименовать'),
  statusOk: 'OK',
  statusUnchanged: 'без изменений',
  statusPending: 'проверка…',
  ruleError: 'Сначала исправьте правила',
  summary: (ok, unchanged, errors) =>
    `${ok} к переименованию · ${unchanged} без изменений · ${errors} ${ruForm(errors, 'ошибка', 'ошибки', 'ошибок')}`,
  checking: 'проверка…',
  preview: 'Предпросмотр',
  colNr: '№',
  colOld: 'Старое имя',
  colInfo: 'Инфо',
  colNew: 'Новое имя',
  noFolder: 'На этой панели не открыта папка.',
  nothingSelected: 'Ничего не выбрано – отметьте элементы или наведите курсор на один из них.',
  done: (n) =>
    `${ruForm(n, `Переименован ${n} элемент`, `Переименованы ${n} элемента`, `Переименовано ${n} элементов`)} – Отмена доступна в списке задач и в палитре команд.`,
  failed: (msg) => `Ошибка группового переименования: ${msg}`,
  withErrors: (n) =>
    `Групповое переименование завершено с ${n} ${ruForm(n, 'ошибкой', 'ошибками', 'ошибками')} – см. Задачи.`,
  undoFailed: (msg) => `Не удалось отменить: ${msg}`,
  planFailed: (msg) => `Не удалось проверить имена: ${msg}`,
  rangeBackwards: (body) => `[${body}]: конец диапазона раньше его начала`,
  invalidExpression: (re) => `Некорректное выражение: ${re}`,
  macroNames: {
    'Replace characters': 'Заменить символы',
    'Extract words': 'Извлечь слова',
    'Reorder words': 'Переставить слова',
    'Pseudo delimiters ._- → space': 'Псевдоразделители ._- → пробел',
    'Movies with a year': 'Фильмы с годом',
    'first last - title → last, first - title': 'имя фамилия - название → фамилия, имя - название',
    'title - first last → last, first - title': 'название - имя фамилия → фамилия, имя - название',
    'title - last, first → last, first - title':
      'название - фамилия, имя → фамилия, имя - название',
  },
};
