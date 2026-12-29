import type { MM_EN } from '../../features/multimkdir/multimkdir-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { folders } from './words';

export const multimkdir: PartialTranslation<typeof MM_EN> = {
  title: (n: number) => `Oħloq diversi folders – ${folders(n)}`,
  template: 'Isem tal-folder',
  templateHelp: '[C] kontatur · [L] ittra (a, b, …) · [P] [Q] [R] folders ta’ fuq',
  start: 'Minn',
  end: 'Sa',
  step: 'Pass',
  digits: 'Ċifri',
  letterCase: 'Ittri kbar/żgħar',
  cases: { none: 'mhux mibdul', upper: 'ITTRI KBAR', lower: 'ittri żgħar' },
  preview: 'Dehra proviżorja',
  colNr: 'Nru',
  colName: 'Isem',
  colInfo: 'Info',
  ok: 'OK',
  inFolder: 'Fi',
  cancel: 'Ikkanċella',
  create: 'Oħloq',
  noFolder: 'Din in-naħa ma turi l-ebda folder',
  notCreated: (list: string) => `Ma nħolqux: ${list}`,
  created: (n: number) => (n === 1 ? 'Inħoloq 1 folder' : `Inħolqu ${folders(n)}`),
  errWhole: 'Il-bidu, it-tmiem, il-pass u ċ-ċifri jridu jkunu numri sħaħ, pass > 0',
  errEnd: 'It-tmiem huwa iżgħar mill-bidu',
  errMax: (max: number) => `L-iktar ${folders(max)} f’daqqa`,
  errToken: 'Għal aktar minn folder wieħed, it-template jeħtieġ [C] jew [L]',
  errEmpty: 'isem vojt',
  errTwice: 'darbtejn fil-lista',
};
