import type { MM_EN } from '../../features/multimkdir/multimkdir-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { folders, foldersGen } from './words';

/** Texts of the multi-mkdir dialog (central for prompt 015). */
export const multimkdir: PartialTranslation<typeof MM_EN> = {
  title: (n: number) => `Створити кілька папок – ${folders(n)}`,
  template: 'Назва папки',
  templateHelp: '[C] лічильник · [L] літера (a, b, …) · [P] [Q] [R] батьківські папки',
  start: 'Від',
  end: 'До',
  step: 'Крок',
  digits: 'Цифр',
  letterCase: 'Регістр',
  cases: { none: 'без змін', upper: 'ВЕЛИКІ ЛІТЕРИ', lower: 'малі літери' },
  preview: 'Попередній перегляд',
  colNr: '№',
  colName: 'Назва',
  colInfo: 'Інфо',
  ok: 'OK',
  inFolder: 'У папці',
  cancel: 'Скасувати',
  create: 'Створити',
  noFolder: 'На цій панелі немає відкритої папки',
  notCreated: (list: string) => `Не створено: ${list}`,
  created: (n: number) => `Створено: ${folders(n)}`,
  errWhole: 'Початок, кінець, крок і кількість цифр мають бути цілими числами, крок > 0',
  errEnd: 'Кінець менший за початок',
  errMax: (max: number) => `Не більше ніж ${foldersGen(max)} за раз`,
  errToken: 'Щоб створити більше ніж одну папку, у шаблоні має бути [C] або [L]',
  errEmpty: 'порожня назва',
  errTwice: 'двічі у списку',
};
