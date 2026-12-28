import type { MM_EN } from '../../features/multimkdir/multimkdir-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const multimkdir: PartialTranslation<typeof MM_EN> = {
  title: (n: number) => `Több mappa létrehozása – ${n} mappa`,
  template: 'Mappanév',
  templateHelp: '[C] számláló · [L] betű (a, b, …) · [P] [Q] [R] szülőmappák',
  start: 'Ettől',
  end: 'Eddig',
  step: 'Lépésköz',
  digits: 'Számjegyek',
  letterCase: 'Kis-/nagybetű',
  cases: { none: 'változatlan', upper: 'NAGYBETŰS', lower: 'kisbetűs' },
  preview: 'Előnézet',
  colNr: 'Ssz.',
  colName: 'Név',
  colInfo: 'Infó',
  ok: 'OK',
  inFolder: 'Hely',
  cancel: 'Mégse',
  create: 'Létrehozás',
  noFolder: 'Ez a panel nem mutat mappát',
  notCreated: (list: string) => `Nem jött létre: ${list}`,
  created: (n: number) => `${n} mappa létrehozva`,
  errWhole:
    'A kezdetnek, a végnek, a lépésköznek és a számjegyeknek egész számnak kell lenniük, lépésköz > 0',
  errEnd: 'A vége kisebb, mint a kezdete',
  errMax: (max: number) => `Egyszerre legfeljebb ${max} mappa`,
  errToken: 'Egynél több mappához a sablonba [C] vagy [L] szükséges',
  errEmpty: 'üres név',
  errTwice: 'kétszer szerepel a listában',
};
