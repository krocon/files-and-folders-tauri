import type { MM_EN } from '../../features/multimkdir/multimkdir-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { folders, foldersGen } from './words';

/** Texts of the multi-mkdir dialog (central for prompt 015). */
export const multimkdir: PartialTranslation<typeof MM_EN> = {
  title: (n) => `Stvori više mapa – ${folders(n)}`,
  template: 'Naziv mape',
  templateHelp: '[C] brojač · [L] slovo (a, b, …) · [P] [Q] [R] nadređene mape',
  start: 'Od',
  end: 'Do',
  step: 'Korak',
  digits: 'Znamenke',
  letterCase: 'Veličina slova',
  cases: { none: 'nepromijenjeno', upper: 'VELIKA SLOVA', lower: 'mala slova' },
  preview: 'Pretpregled',
  colNr: 'Br.',
  colName: 'Naziv',
  colInfo: 'Info',
  ok: 'U redu',
  inFolder: 'U',
  cancel: 'Odustani',
  create: 'Stvori',
  noFolder: 'Ova strana ne prikazuje mapu',
  notCreated: (list) => `Nije stvoreno: ${list}`,
  created: (n) => `Stvoreno: ${folders(n)}`,
  errWhole: 'Početak, kraj, korak i znamenke moraju biti cijeli brojevi, korak > 0',
  errEnd: 'Kraj je manji od početka',
  errMax: (max) => `Najviše ${foldersGen(max)} odjednom`,
  errToken: 'Za više od jedne mape predložak mora sadržavati [C] ili [L]',
  errEmpty: 'prazan naziv',
  errTwice: 'dvaput na popisu',
};
