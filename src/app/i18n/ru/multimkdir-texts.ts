import type { PartialTranslation } from '../../core/i18n/i18n';
import type { MM_EN } from '../../features/multimkdir/multimkdir-texts';

const ruForm = (n: number, one: string, few: string, many: string): string => {
  const abs = Math.abs(n);
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
};

/** Русские тексты диалога «Создать несколько папок» (design 015). */
export const multimkdir: PartialTranslation<typeof MM_EN> = {
  title: (n) => `Создать несколько папок – ${n} ${ruForm(n, 'папка', 'папки', 'папок')}`,
  template: 'Имя папки',
  templateHelp: '[C] счётчик · [L] буква (a, b, …) · [P] [Q] [R] родительские папки',
  start: 'От',
  end: 'До',
  step: 'Шаг',
  digits: 'Цифры',
  letterCase: 'Регистр',
  cases: { none: 'без изменений', upper: 'ЗАГЛАВНЫЕ', lower: 'строчные' },
  preview: 'Предпросмотр',
  colNr: '№',
  colName: 'Имя',
  colInfo: 'Инфо',
  ok: 'OK',
  inFolder: 'В',
  cancel: 'Отмена',
  create: 'Создать',
  noFolder: 'На этой панели не открыта папка',
  notCreated: (list) => `Не создано: ${list}`,
  created: (n) => ruForm(n, `Создана ${n} папка`, `Созданы ${n} папки`, `Создано ${n} папок`),
  errWhole: 'Начало, конец, шаг и количество цифр должны быть целыми числами, шаг > 0',
  errEnd: 'Конец меньше начала',
  errMax: (max) => `Не более ${max} ${ruForm(max, 'папки', 'папок', 'папок')} за раз`,
  errToken: 'Для создания нескольких папок в шаблоне нужен [C] или [L]',
  errEmpty: 'пустое имя',
  errTwice: 'повторяется в списке',
};
