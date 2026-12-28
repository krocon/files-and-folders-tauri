import type { MM_EN } from '../../features/multimkdir/multimkdir-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { folders, form } from './words';

export const multimkdir: PartialTranslation<typeof MM_EN> = {
  title: (n) => `Ustvari več map – ${folders(n)}`,
  template: 'Ime mape',
  templateHelp: '[C] števec · [L] črka (a, b, …) · [P] [Q] [R] nadrejene mape',
  start: 'Od',
  end: 'Do',
  step: 'Korak',
  digits: 'Števke',
  letterCase: 'Velikost črk',
  cases: { none: 'nespremenjeno', upper: 'VELIKE ČRKE', lower: 'male črke' },
  preview: 'Predogled',
  colNr: 'Št.',
  colName: 'Ime',
  colInfo: 'Info',
  ok: 'V redu',
  inFolder: 'V',
  cancel: 'Prekliči',
  create: 'Ustvari',
  noFolder: 'Ta stran ne prikazuje mape',
  notCreated: (list) => `Ni ustvarjeno: ${list}`,
  created: (n) => `Ustvarjeno: ${folders(n)}`,
  errWhole: 'Začetek, konec, korak in števke morajo biti cela števila, korak > 0',
  errEnd: 'Konec je manjši od začetka',
  errMax: (max) =>
    `Največ ${max} ${form(max, { one: 'mapa', two: 'mapi', few: 'mape', other: 'map' })} hkrati`,
  errToken: 'Za več kot eno mapo vzorec potrebuje [C] ali [L]',
  errEmpty: 'prazno ime',
  errTwice: 'dvakrat na seznamu',
};
