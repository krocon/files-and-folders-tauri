import type { MM_EN } from '../../features/multimkdir/multimkdir-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirs } from './words';

export const multimkdir: PartialTranslation<typeof MM_EN> = {
  title: (n: number) => `Kreiranje više fascikli – ${dirs(n)}`,
  template: 'Ime fascikle',
  templateHelp: '[C] brojač · [L] slovo (a, b, …) · [P] [Q] [R] nadređene fascikle',
  start: 'Od',
  end: 'Do',
  step: 'Korak',
  digits: 'Cifre',
  letterCase: 'Slova',
  cases: { none: 'nepromijenjeno', upper: 'VELIKA SLOVA', lower: 'mala slova' },
  preview: 'Pregled',
  colNr: 'Br.',
  colName: 'Ime',
  colInfo: 'Info',
  ok: 'U redu',
  inFolder: 'U',
  cancel: 'Otkaži',
  create: 'Kreiraj',
  noFolder: 'Ova strana ne prikazuje fasciklu',
  notCreated: (list: string) => `Nije kreirano: ${list}`,
  created: (n: number) => `Kreirano: ${dirs(n)}`,
  errWhole: 'Početak, kraj, korak i cifre moraju biti cijeli brojevi, korak > 0',
  errEnd: 'Kraj je manji od početka',
  errMax: (max: number) => `Najviše ${dirs(max)} odjednom`,
  errToken: 'Za više od jedne fascikle šablon mora sadržavati [C] ili [L]',
  errEmpty: 'prazno ime',
  errTwice: 'dvaput na listi',
};
