import type { MM_EN } from '../../features/multimkdir/multimkdir-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirs } from './words';

export const multimkdir: PartialTranslation<typeof MM_EN> = {
  title: (n: number) => `Cruthaigh roinnt fillteán – ${dirs(n)}`,
  template: 'Ainm an fhillteáin',
  templateHelp: '[C] áiritheoir · [L] litir (a, b, …) · [P] [Q] [R] máthairfhillteáin',
  start: 'Ó',
  end: 'Go',
  step: 'Céim',
  digits: 'Digití',
  letterCase: 'Cás',
  cases: { none: 'gan athrú', upper: 'CÁS UACHTAIR', lower: 'cás íochtair' },
  preview: 'Réamhamharc',
  colNr: 'Uimh.',
  colName: 'Ainm',
  colInfo: 'Eolas',
  ok: 'OK',
  inFolder: 'I bhfillteán',
  cancel: 'Cealaigh',
  create: 'Cruthaigh',
  noFolder: 'Níl fillteán ar taispeáint ar an taobh seo',
  notCreated: (list: string) => `Níor cruthaíodh: ${list}`,
  created: (n: number) => `Cruthaíodh ${dirs(n)}`,
  errWhole: 'Caithfidh tús, deireadh, céim agus digití a bheith ina slánuimhreacha, céim > 0',
  errEnd: 'Tá an deireadh níos lú ná an tús',
  errMax: (max: number) => `${dirs(max)} in éineacht ar a mhéad`,
  errToken: 'Tá [C] nó [L] de dhíth ar an teimpléad chun níos mó ná fillteán amháin a chruthú',
  errEmpty: 'ainm folamh',
  errTwice: 'faoi dhó sa liosta',
};
