import type { MOLE_EN } from '../../features/mole/mole-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, form } from './words';

export const mole: PartialTranslation<typeof MOLE_EN> = {
  title: 'Glanhau’r Mac (Mole)',
  checking: 'Yn chwilio am Mole…',
  unsupported: 'Dim ond ar macOS y mae Mole ar gael.',
  missing: 'Nid yw Mole wedi’i osod.',
  installInfo:
    'Glanhawr am ddim i’r Mac yw Mole (GPL-3.0, gan tw93). Gall Files and Folders ei osod gyda Homebrew o homebrew-core. Nid yw’n cynnwys Mole nac yn ei ddiweddaru – mater i Homebrew yw diweddariadau.',
  noBrew:
    'Ni chanfuwyd Homebrew, felly nid oes modd gosod Mole o’r fan hon. Gosodwch Homebrew yn gyntaf, neu rhedwch hwn mewn terfynell:',
  install: 'Gosod gyda Homebrew',
  homepage: 'Agor tudalen y prosiect',
  copyCommand: 'Copïo’r gorchymyn',
  installing: 'Yn gosod Mole gyda Homebrew…',
  tooOld: (version: string | null) =>
    version
      ? `Mae Mole ${version} yn rhy hen – mae angen 1.53.0 neu fwy newydd ar Files and Folders. Diweddarwch ef mewn terfynell:`
      : 'Nid yw’r Mole hwn yn dweud beth yw ei fersiwn – mae angen 1.53.0 neu fwy newydd ar Files and Folders. Diweddarwch ef mewn terfynell:',
  scanning:
    'Cam 1 o 2 – rhagolwg. Mae Mole yn edrych beth y gellid ei lanhau; nid oes dim yn cael ei ddileu eto.',
  stepsLabel: 'Meysydd y mae Mole wedi mynd drwyddynt',
  stepDone: 'wedi gorffen',
  stepRunning: 'ar y gweill',
  starting: 'Yn cychwyn…',
  idle: 'Nid oes rhagolwg eto.',
  makePreview: 'Creu rhagolwg',
  refresh: 'Adnewyddu’r rhagolwg',
  version: (version: string) => `Mole ${version}`,
  colSection: 'Maes',
  colPath: 'Llwybr',
  colSize: 'Maint',
  tableLabel: 'Beth fyddai Mole yn ei dynnu',
  trashEntries: (n: number) => `(${entries(n)})`,
  notesTitle: 'Hefyd, heb lwybr',
  systemSkipped: 'Ni chyffyrddir â chelciau’r system (mae angen sudo arnynt).',
  summary: (space: string, items: number) => `Posibl: ${space} · ${entries(items)}`,
  protectedCount: (n: number) =>
    `${n} ${form(n, { one: 'patrwm wedi’i ddiogelu', two: 'batrwm wedi’u diogelu', few: 'phatrwm wedi’u diogelu', many: 'phatrwm wedi’u diogelu', other: 'patrwm wedi’u diogelu' })}`,
  showWhitelist: 'Dangos y rhestr wen',
  notRecognised:
    'Ni wnaeth Files and Folders adnabod fformat y rhagolwg hwn. Dyma destun Mole ei hun:',
  adminSession:
    'Efallai fod gan Mole fynediad gweinyddwr ar y Mac hwn (sudo heb gyfrinair). Byddai wedyn yn glanhau celciau’r system hefyd – nid yw Files and Folders yn gwneud hynny. Rhedwch hwn mewn terfynell yn lle hynny:',
  reveal: 'Dangos yn y panel',
  protect: 'Diogelu',
  protectHint:
    'Mae “Diogelu” yn ychwanegu’r llwybr at restr wen Mole. Yna gall Mole gadw mwy na’r un cofnod hwn (y ffolderi uwch ei ben).',
  clean: 'Glanhau…',
  close: 'Cau',
  cancel: 'Canslo',
  cleaning: 'Cam 2 o 2 – mae Mole yn glanhau…',
  done: 'Mae Mole wedi gorffen.',
  cancelledClean: 'Canslwyd. Mae’r hyn a ddileodd Mole hyd at hynny yn aros wedi’i ddileu.',
  newPreview: 'Rhagolwg newydd',
  retry: 'Rhoi cynnig arall arni',
  failed: 'Ni weithiodd hynny.',
  confirmTitle: 'Glanhau nawr?',
  confirmPermanent: 'Mae Mole yn dileu’n barhaol – nid i’r sbwriel.',
  confirmTrashCount: (n: number) => `Mae Mole yn gwagio’r sbwriel (${entries(n)}).`,
  confirmTrashMaybe: 'Mae Mole yn gwagio’r sbwriel, os nad yw’n wag erbyn hynny.',
  confirmDecides:
    'Mae Mole yn penderfynu eto pan fydd yn rhedeg. Gall fod yn fwy neu’n llai nag yn y rhagolwg.',
  confirmTools:
    'Mae Mole hefyd yn rhedeg rhaglenni eraill ar gyfer hyn (er enghraifft Homebrew, npm).',
  confirmSpace: (space: string) => `Canfu’r rhagolwg tua ${space}.`,
  confirmClean: 'Glanhau',
};
