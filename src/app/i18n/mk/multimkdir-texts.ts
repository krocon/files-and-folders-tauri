import type { MM_EN } from '../../features/multimkdir/multimkdir-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirs, form } from './words';

export const multimkdir: PartialTranslation<typeof MM_EN> = {
  title: (n: number) => `Создај повеќе папки – ${dirs(n)}`,
  template: 'Име на папка',
  templateHelp: '[C] бројач · [L] буква (a, b, …) · [P] [Q] [R] надредени папки',
  start: 'Од',
  end: 'До',
  step: 'Чекор',
  digits: 'Цифри',
  letterCase: 'Мали/големи букви',
  cases: { none: 'непроменето', upper: 'ГОЛЕМИ БУКВИ', lower: 'мали букви' },
  preview: 'Преглед',
  colNr: 'Бр.',
  colName: 'Име',
  colInfo: 'Инфо',
  ok: 'Во ред',
  inFolder: 'Во',
  cancel: 'Откажи',
  create: 'Создај',
  noFolder: 'Оваа страна не прикажува папка',
  notCreated: (list: string) => `Не се создадени: ${list}`,
  created: (n: number) => `${form(n, { one: 'Создадена е', other: 'Создадени се' })} ${dirs(n)}`,
  errWhole: 'Почетокот, крајот, чекорот и цифрите мора да бидат цели броеви, чекор > 0',
  errEnd: 'Крајот е помал од почетокот',
  errMax: (max: number) => `Најмногу ${max} папки одеднаш`,
  errToken: 'За повеќе од една папка образецот мора да содржи [C] или [L]',
  errEmpty: 'празно име',
  errTwice: 'двапати во списокот',
};
