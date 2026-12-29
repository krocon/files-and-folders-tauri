import type { MM_EN } from '../../features/multimkdir/multimkdir-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const dirs = (n: number) => (n === 1 ? '1 kaust' : `${n} kausta`);

export const multimkdir: PartialTranslation<typeof MM_EN> = {
  title: (n: number) => `Mitme kausta loomine – ${dirs(n)}`,
  template: 'Kausta nimi',
  templateHelp: '[C] loendur · [L] täht (a, b, …) · [P] [Q] [R] ülemkaustad',
  start: 'Alates',
  end: 'Kuni',
  step: 'Samm',
  digits: 'Numbrikohti',
  letterCase: 'Suur- ja väiketähed',
  cases: { none: 'muutmata', upper: 'SUURTÄHED', lower: 'väiketähed' },
  preview: 'Eelvaade',
  colNr: 'Nr',
  colName: 'Nimi',
  colInfo: 'Teave',
  ok: 'OK',
  inFolder: 'Kaustas',
  cancel: 'Loobu',
  create: 'Loo',
  noFolder: 'See pool ei näita ühtegi kausta',
  notCreated: (list: string) => `Loomata jäi: ${list}`,
  created: (n: number) => `Loodud: ${dirs(n)}`,
  errWhole: 'Algus, lõpp, samm ja numbrikohad peavad olema täisarvud, samm > 0',
  errEnd: 'Lõpp on väiksem kui algus',
  errMax: (max: number) => `Korraga kuni ${max} kausta`,
  errToken: 'Mitme kausta jaoks peab mallis olema [C] või [L]',
  errEmpty: 'tühi nimi',
  errTwice: 'loendis kaks korda',
};
