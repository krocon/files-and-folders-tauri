import type { MM_EN } from '../../features/multimkdir/multimkdir-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { folderWord, folderWordAcc, form } from './words';

/** Texts of the multi-mkdir dialog (central for prompt 015). */
export const multimkdir: PartialTranslation<typeof MM_EN> = {
  title: (n: number) => `Búa til margar möppur – ${n} ${folderWord(n)}`,
  template: 'Heiti möppu',
  templateHelp: '[C] teljari · [L] bókstafur (a, b, …) · [P] [Q] [R] yfirmöppur',
  start: 'Frá',
  end: 'Til',
  step: 'Skref',
  digits: 'Tölustafir',
  letterCase: 'Há-/lágstafir',
  cases: { none: 'óbreytt', upper: 'HÁSTAFIR', lower: 'lágstafir' },
  preview: 'Forskoðun',
  colNr: 'Nr.',
  colName: 'Nafn',
  colInfo: 'Upplýsingar',
  ok: 'Í lagi',
  inFolder: 'Í',
  cancel: 'Hætta við',
  create: 'Búa til',
  noFolder: 'Þessi hlið sýnir enga möppu',
  notCreated: (list: string) => `Ekki búið til: ${list}`,
  created: (n: number) => `${n} ${form(n, { one: 'mappa búin til', other: 'möppur búnar til' })}`,
  errWhole: 'Upphaf, endir, skref og tölustafir verða að vera heilar tölur, skref > 0',
  errEnd: 'Endirinn er minni en upphafið',
  errMax: (max: number) => `Að hámarki ${max} ${folderWordAcc(max)} í einu`,
  errToken: 'Sniðmátið þarf [C] eða [L] fyrir fleiri en eina möppu',
  errEmpty: 'tómt nafn',
  errTwice: 'tvisvar á listanum',
};
