import type { MM_EN } from '../../features/multimkdir/multimkdir-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirs, form } from './words';

export const multimkdir: PartialTranslation<typeof MM_EN> = {
  title: (n: number) => `Създаване на няколко папки – ${dirs(n)}`,
  template: 'Име на папка',
  templateHelp: '[C] брояч · [L] буква (a, b, …) · [P] [Q] [R] родителски папки',
  start: 'От',
  end: 'До',
  step: 'Стъпка',
  digits: 'Цифри',
  letterCase: 'Букви',
  cases: { none: 'без промяна', upper: 'ГЛАВНИ БУКВИ', lower: 'малки букви' },
  preview: 'Предварителен преглед',
  colNr: '№',
  colName: 'Име',
  colInfo: 'Информация',
  ok: 'OK',
  inFolder: 'В',
  cancel: 'Отказ',
  create: 'Създаване',
  noFolder: 'Тази страна не показва папка',
  notCreated: (list: string) => `Не са създадени: ${list}`,
  created: (n: number) => `${form(n, { one: 'Създадена е', other: 'Създадени са' })} ${dirs(n)}`,
  errWhole: 'Началото, краят, стъпката и цифрите трябва да са цели числа, стъпката > 0',
  errEnd: 'Краят е по-малък от началото',
  errMax: (max: number) => `Най-много ${max} папки наведнъж`,
  errToken: 'За повече от една папка в шаблона трябва да има [C] или [L]',
  errEmpty: 'празно име',
  errTwice: 'два пъти в списъка',
};
