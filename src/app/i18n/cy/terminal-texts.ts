import type { TERMINAL_EN } from '../../features/terminal/terminal-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const terminal: PartialTranslation<typeof TERMINAL_EN> = {
  region: 'Terfynell',
  fallbackTab: 'Terfynell',
  tabs: 'Terfynellau',
  newTab: 'Terfynell newydd',
  newTabWith: 'Terfynell newydd gyda…',
  closeTab: (name: string) => `Cau ${name}`,
  split: 'Hollti',
  find: 'Canfod yn yr allbwn',
  cdHere: 'Mynd i ffolder y panel gweithredol',
  hide: 'Cuddio’r derfynell',
  resize: 'Uchder y derfynell',
  screen: (name: string) => `Terfynell ${name}`,
  empty: 'Nid oes terfynell yn rhedeg.',
  start: 'Cychwyn terfynell',
  starting: 'Yn cychwyn…',
  exited: (code: number | null) =>
    code === null
      ? 'Mae’r gragen wedi dod i ben.'
      : `Mae’r gragen wedi dod i ben (cod gadael ${code}).`,
  closePane: 'Cau',
  restart: 'Cychwyn eto',
  failed: (reason: string) => `Methwyd cychwyn y derfynell. ${reason}`,
  findLabel: 'Canfod',
  findPlaceholder: 'Canfod yn yr allbwn',
  findNext: 'Cyfatebiad nesaf',
  findPrev: 'Cyfatebiad blaenorol',
  findClose: 'Cau’r chwiliad',
  findCount: (index: number, count: number) =>
    count === 0 ? 'Dim cyfatebiadau' : `${index} o ${count}`,
  tooMany: 'Mae gormod o derfynellau ar agor – caewch un yn gyntaf.',
  cdBusy: 'Mae rhaglen sgrin lawn yn rhedeg yn y derfynell hon.',
  pasteAsk: (lines: number) =>
    `Gludo ${lines} ${form(lines, { two: 'linell', other: 'llinell' })}? Mae’r gragen hon yn rhedeg pob llinell ar unwaith.`,
  paste: 'Gludo',
  pasteCancel: 'Canslo',
  noFolder: 'Nid yw’r panel hwn yn dangos ffolder leol.',
  announceOpen: 'Dangoswyd y derfynell',
  announceHidden: 'Cuddiwyd y derfynell',
};
