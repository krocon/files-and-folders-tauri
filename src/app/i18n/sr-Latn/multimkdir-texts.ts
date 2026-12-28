// Made from ../sr/multimkdir-texts.ts by `pnpm i18n:sr-latn` – change the Cyrillic text instead.
import type { MM_EN } from '../../features/multimkdir/multimkdir-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirs, form } from './words';

export const multimkdir: PartialTranslation<typeof MM_EN> = {
  title: (n: number) => `Pravljenje više fascikli – ${dirs(n)}`,
  template: 'Ime fascikle',
  templateHelp: '[C] brojač · [L] slovo (a, b, …) · [P] [Q] [R] nadređene fascikle',
  start: 'Od',
  end: 'Do',
  step: 'Korak',
  digits: 'Cifre',
  letterCase: 'Veličina slova',
  cases: { none: 'neizmenjeno', upper: 'VELIKA SLOVA', lower: 'mala slova' },
  preview: 'Pregled',
  colNr: 'Br.',
  colName: 'Ime',
  colInfo: 'Informacije',
  ok: 'U redu',
  inFolder: 'U',
  cancel: 'Otkaži',
  create: 'Napravi',
  noFolder: 'Ova strana ne prikazuje fasciklu',
  notCreated: (list: string) => `Nije napravljeno: ${list}`,
  created: (n: number) =>
    form(n, {
      one: `Napravljena je ${n} fascikla`,
      few: `Napravljene su ${n} fascikle`,
      other: `Napravljeno je ${n} fascikli`,
    }),
  errWhole: 'Početak, kraj, korak i cifre moraju da budu celi brojevi, a korak > 0',
  errEnd: 'Kraj je manji od početka',
  errMax: (max: number) => `Najviše ${dirs(max)} odjednom`,
  errToken: 'Šablonu je potrebno [C] ili [L] za više od jedne fascikle',
  errEmpty: 'prazno ime',
  errTwice: 'dva puta na spisku',
};
