import type { MM_EN } from '../../features/multimkdir/multimkdir-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirs } from './words';

/** Texts of the multi-mkdir dialog (central for prompt 015). */
export const multimkdir: PartialTranslation<typeof MM_EN> = {
  title: (n: number) => `Méi Dossieren op eemol uleeën – ${dirs(n)}`,
  template: 'Dossiersnumm',
  templateHelp: '[C] Zieler · [L] Buschtaf (a, b, …) · [P] [Q] [R] iwwergeuerdnet Dossieren',
  start: 'Vun',
  end: 'Bis',
  step: 'Schrëtt',
  digits: 'Zifferen',
  letterCase: 'Schreiwung',
  cases: { none: 'onverännert', upper: 'GROUSSBUSCHTAWEN', lower: 'klengbuschtawen' },
  preview: 'Virschau',
  colNr: 'Nr.',
  colName: 'Numm',
  colInfo: 'Info',
  ok: 'OK',
  inFolder: 'Am Dossier',
  cancel: 'Ofbriechen',
  create: 'Uleeën',
  noFolder: 'Dës Säit weist keen Dossier',
  notCreated: (list: string) => `Net ugeluecht: ${list}`,
  created: (n: number) => `${dirs(n)} ugeluecht`,
  errWhole: 'Ufank, Enn, Schrëtt an Ziffere musse ganz Zuele sinn, Schrëtt > 0',
  errEnd: 'D’Enn ass méi kleng wéi den Ufank',
  errMax: (max: number) => `Héchstens ${max} Dossieren op eemol`,
  errToken: 'D’Virlag brauch [C] oder [L] fir méi wéi een Dossier',
  errEmpty: 'eidelen Numm',
  errTwice: 'zweemol an der Lëscht',
};
