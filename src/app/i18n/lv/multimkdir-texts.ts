import type { MM_EN } from '../../features/multimkdir/multimkdir-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { folders, form } from './words';

export const multimkdir: PartialTranslation<typeof MM_EN> = {
  title: (n: number) => `Izveidot vairākas mapes – ${folders(n)}`,
  template: 'Mapes nosaukums',
  templateHelp: '[C] skaitītājs · [L] burts (a, b, …) · [P] [Q] [R] vecākmapes',
  start: 'No',
  end: 'Līdz',
  step: 'Solis',
  digits: 'Cipari',
  letterCase: 'Burti',
  cases: { none: 'nemainīt', upper: 'LIELIE BURTI', lower: 'mazie burti' },
  preview: 'Priekšskatījums',
  colNr: 'Nr.',
  colName: 'Nosaukums',
  colInfo: 'Informācija',
  ok: 'OK',
  inFolder: 'Mapē',
  cancel: 'Atcelt',
  create: 'Izveidot',
  noFolder: 'Šajā pusē nav parādīta mape',
  notCreated: (list: string) => `Nav izveidots: ${list}`,
  created: (n: number) => form(n, { one: `Izveidota ${n} mape`, other: `Izveidotas ${n} mapes` }),
  errWhole: 'Sākumam, beigām, solim un ciparu skaitam jābūt veseliem skaitļiem, solim > 0',
  errEnd: 'Beigas ir mazākas par sākumu',
  errMax: (max: number) =>
    `Vienlaikus ne vairāk kā ${max} ${form(max, { zero: 'mapju', one: 'mape', other: 'mapes' })}`,
  errToken: 'Lai izveidotu vairāk nekā vienu mapi, veidnē vajadzīgs [C] vai [L]',
  errEmpty: 'tukšs nosaukums',
  errTwice: 'sarakstā divreiz',
};
