import type { MM_EN } from '../../features/multimkdir/multimkdir-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { folders } from './words';

export const multimkdir: PartialTranslation<typeof MM_EN> = {
  title: (n: number) => `Creu sawl ffolder – ${folders(n)}`,
  template: 'Enw’r ffolder',
  templateHelp: '[C] rhifydd · [L] llythyren (a, b, …) · [P] [Q] [R] ffolderi uwch',
  start: 'O',
  end: 'I',
  step: 'Cam',
  digits: 'Digidau',
  letterCase: 'Llythrennau',
  cases: { none: 'heb eu newid', upper: 'PRIFLYTHRENNAU', lower: 'llythrennau bach' },
  preview: 'Rhagolwg',
  colNr: 'Rhif',
  colName: 'Enw',
  colInfo: 'Gwybodaeth',
  ok: 'Iawn',
  inFolder: 'Yn',
  cancel: 'Canslo',
  create: 'Creu',
  noFolder: 'Nid yw’r ochr hon yn dangos ffolder',
  notCreated: (list: string) => `Heb eu creu: ${list}`,
  created: (n: number) => `Crëwyd ${folders(n)}`,
  errWhole: 'Rhaid i’r dechrau, y diwedd, y cam a’r digidau fod yn rhifau cyfan, cam > 0',
  errEnd: 'Mae’r diwedd yn llai na’r dechrau',
  errMax: (max: number) => `${max} ffolder ar y mwyaf ar unwaith`,
  errToken: 'Mae angen [C] neu [L] ar y templed ar gyfer mwy nag un ffolder',
  errEmpty: 'enw gwag',
  errTwice: 'ddwywaith yn y rhestr',
};
