import type { MM_EN } from '../../features/multimkdir/multimkdir-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { folders, form } from './words';

/** Texty dialogu Vytvořit více složek. */
export const multimkdir: PartialTranslation<typeof MM_EN> = {
  title: (n: number) => `Vytvořit více složek – ${folders(n)}`,
  template: 'Název složky',
  templateHelp: '[C] počítadlo · [L] písmeno (a, b, …) · [P] [Q] [R] nadřazené složky',
  start: 'Od',
  end: 'Do',
  step: 'Krok',
  digits: 'Číslice',
  letterCase: 'Velikost písmen',
  cases: { none: 'beze změny', upper: 'VELKÁ PÍSMENA', lower: 'malá písmena' },
  preview: 'Náhled',
  colNr: 'Č.',
  colName: 'Název',
  colInfo: 'Informace',
  ok: 'OK',
  inFolder: 'V',
  cancel: 'Zrušit',
  create: 'Vytvořit',
  noFolder: 'Tato strana nezobrazuje žádnou složku',
  notCreated: (list: string) => `Nevytvořeno: ${list}`,
  created: (n: number) =>
    `${form(n, { one: 'Vytvořena', few: 'Vytvořeny', other: 'Vytvořeno' })} ${folders(n)}`,
  errWhole: 'Od, Do, Krok a Číslice musí být celá čísla, krok > 0',
  errEnd: 'Konec je menší než začátek',
  errMax: (max: number) =>
    `Najednou nejvýše ${max} ${form(max, { one: 'složka', few: 'složky', other: 'složek' })}`,
  errToken: 'Pro více než jednu složku potřebuje šablona [C] nebo [L]',
  errEmpty: 'prázdný název',
  errTwice: 'v seznamu dvakrát',
};
