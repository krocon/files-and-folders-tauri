import type { MM_EN } from '../../features/multimkdir/multimkdir-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { folders } from './words';

/** Texts of the multi-mkdir dialog (central for prompt 015). */
export const multimkdir: PartialTranslation<typeof MM_EN> = {
  title: (n: number) => `Vytvoriť viac priečinkov – ${folders(n)}`,
  template: 'Názov priečinka',
  templateHelp: '[C] počítadlo · [L] písmeno (a, b, …) · [P] [Q] [R] nadradené priečinky',
  start: 'Od',
  end: 'Do',
  step: 'Krok',
  digits: 'Číslice',
  letterCase: 'Veľkosť písmen',
  cases: { none: 'nezmenená', upper: 'VEĽKÉ PÍSMENÁ', lower: 'malé písmená' },
  preview: 'Náhľad',
  colNr: 'Č.',
  colName: 'Názov',
  colInfo: 'Info',
  ok: 'OK',
  inFolder: 'V priečinku',
  cancel: 'Zrušiť',
  create: 'Vytvoriť',
  noFolder: 'Táto strana nezobrazuje žiadny priečinok',
  notCreated: (list: string) => `Nevytvorené: ${list}`,
  created: (n: number) => `Vytvorené: ${folders(n)}`,
  errWhole: 'Začiatok, koniec, krok a číslice musia byť celé čísla, krok > 0',
  errEnd: 'Koniec je menší ako začiatok',
  errMax: (max: number) => `Najviac ${folders(max)} naraz`,
  errToken: 'Pre viac ako jeden priečinok šablóna potrebuje [C] alebo [L]',
  errEmpty: 'prázdny názov',
  errTwice: 'v zozname dvakrát',
};
