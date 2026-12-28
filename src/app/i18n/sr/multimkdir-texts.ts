import type { MM_EN } from '../../features/multimkdir/multimkdir-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirs, form } from './words';

export const multimkdir: PartialTranslation<typeof MM_EN> = {
  title: (n: number) => `Прављење више фасцикли – ${dirs(n)}`,
  template: 'Име фасцикле',
  templateHelp: '[C] бројач · [L] слово (a, b, …) · [P] [Q] [R] надређене фасцикле',
  start: 'Од',
  end: 'До',
  step: 'Корак',
  digits: 'Цифре',
  letterCase: 'Величина слова',
  cases: { none: 'неизмењено', upper: 'ВЕЛИКА СЛОВА', lower: 'мала слова' },
  preview: 'Преглед',
  colNr: 'Бр.',
  colName: 'Име',
  colInfo: 'Информације',
  ok: 'У реду',
  inFolder: 'У',
  cancel: 'Откажи',
  create: 'Направи',
  noFolder: 'Ова страна не приказује фасциклу',
  notCreated: (list: string) => `Није направљено: ${list}`,
  created: (n: number) =>
    form(n, {
      one: `Направљена је ${n} фасцикла`,
      few: `Направљене су ${n} фасцикле`,
      other: `Направљено је ${n} фасцикли`,
    }),
  errWhole: 'Почетак, крај, корак и цифре морају да буду цели бројеви, а корак > 0',
  errEnd: 'Крај је мањи од почетка',
  errMax: (max: number) => `Највише ${dirs(max)} одједном`,
  errToken: 'Шаблону је потребно [C] или [L] за више од једне фасцикле',
  errEmpty: 'празно име',
  errTwice: 'два пута на списку',
};
