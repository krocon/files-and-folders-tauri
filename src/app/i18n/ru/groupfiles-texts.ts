import type { PartialTranslation } from '../../core/i18n/i18n';
import type { GF_EN } from '../../features/groupfiles/groupfiles-texts';

function ru(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n);
  const mod10 = a % 10;
  const mod100 = a % 100;
  if (mod10 === 1 && mod100 !== 11) {
    return one;
  }
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return few;
  }
  return many;
}

const entries = (n: number) => `${n} ${ru(n, 'элемент', 'элемента', 'элементов')}`;
const groupsOf = (n: number) => `${n} ${ru(n, 'группа', 'группы', 'групп')}`;

/** Русские тексты диалога «Группировка файлов» (design 015). */
export const groupfiles: PartialTranslation<typeof GF_EN> = {
  title: (n, groups) => `Группировка файлов – ${entries(n)} → ${groupsOf(groups)}`,
  mode: 'Режим',
  modes: {
    runningNumber: 'Порядковый номер',
    newFolder: 'Новая папка (вручную)',
    minusSeparator: 'Дефис как разделитель',
    firstWord: 'Первое слово',
    firstLetter: 'Первая буква',
    firstLetterLower: 'Первая буква строчная',
    firstLetterUpper: 'Первая буква заглавная',
    twoLetters: 'Две буквы',
    twoLettersLower: 'Две буквы строчные',
    twoLettersUpper: 'Две буквы заглавные',
    metadata: 'По метаданным',
  },
  newFolder: 'Новая папка',
  minSize: 'Мин. размер группы',
  minSizeNone: 'нет',
  ignoreBrackets: 'Игнорировать [ ] и ( )',
  useSourceDir: 'Исходная папка как корневая',
  root: 'Корень',
  noOtherPanel: '(на другой стороне не открыта папка)',
  preview: 'Предпросмотр',
  colNr: '№',
  colName: 'Источник',
  colGroup: 'Группа',
  colInfo: 'Инфо',
  infoOk: 'OK',
  infoNone: 'без группы',
  infoSmall: (min) => `группа меньше ${min}`,
  summary: (groups, ok, rest) => `${groupsOf(groups)} · ${ok} в группы · ${rest} без группы`,
  cancel: 'Отмена',
  copy: 'Копировать',
  move: 'Переместить',
  noFolder: 'На этой стороне не открыта папка',
  nothingSelected: 'В этой папке нечего группировать',
  failed: (msg) => `Ошибка группировки: ${msg}`,
  withErrors: (n) => `Группировка завершена – не удалось обработать ${entries(n)}`,
  done: (n) => `Сгруппировано: ${entries(n)}`,
  nameInvalid: 'недопустимое имя папки',
  nameChars: 'содержит / \\ : * ? " < > | или управляющие символы',
  nameEnd: 'заканчивается точкой или пробелом',
  nameLong: 'слишком длинное',
  pattern: 'Шаблон имени папки',
  insert: 'Вставить…',
  insertLabel: 'Вставить подстановку',
  year: 'год',
  yearMonth: 'год-месяц',
  day: 'день',
  patternEmpty: 'Введите шаблон',
  patternNoPlaceholder: 'В шаблоне нужна подстановка, например [=@taken;YM]',
  patternUnknown: (token) => `Неизвестная подстановка: ${token}`,
  progress: (done, total) => `Метаданные: прочитано ${done} из ${total}`,
  retry: 'Повторить',
  metaReasons: {
    unreadable: 'метаданные не читаются',
    noValue: 'нет значения',
    reading: 'чтение…',
    needsTool: 'нужен ExifTool',
    notRead: 'метаданные не прочитаны',
  },
};
