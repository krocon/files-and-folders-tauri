import type { MM_EN } from '../../features/multimkdir/multimkdir-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { folders, foldersAcc, form } from './words';

/** Texts of the multi-mkdir dialog (central for prompt 015). */
export const multimkdir: PartialTranslation<typeof MM_EN> = {
  title: (n: number) => `Стварыць некалькі папак – ${folders(n)}`,
  template: 'Назва папкі',
  templateHelp: '[C] лічыльнік · [L] літара (a, b, …) · [P] [Q] [R] бацькоўскія папкі',
  start: 'Ад',
  end: 'Да',
  step: 'Крок',
  digits: 'Лічбы',
  letterCase: 'Рэгістр',
  cases: { none: 'без змен', upper: 'ВЯЛІКІЯ ЛІТАРЫ', lower: 'малыя літары' },
  preview: 'Папярэдні прагляд',
  colNr: '№',
  colName: 'Назва',
  colInfo: 'Звесткі',
  ok: 'OK',
  inFolder: 'У папцы',
  cancel: 'Скасаваць',
  create: 'Стварыць',
  noFolder: 'На гэтай панэлі няма адкрытай папкі',
  notCreated: (list: string) => `Не створана: ${list}`,
  created: (n: number) =>
    `${form(n, { one: 'Створана', few: 'Створаны', other: 'Створана' })} ${folders(n)}`,
  errWhole: 'Пачатак, канец, крок і лічбы павінны быць цэлымі лікамі, крок > 0',
  errEnd: 'Канец меншы за пачатак',
  errMax: (max: number) => `Не больш за ${foldersAcc(max)} за адзін раз`,
  errToken: 'Каб стварыць больш за адну папку, у шаблоне патрэбна [C] або [L]',
  errEmpty: 'пустая назва',
  errTwice: 'двойчы ў спісе',
};
