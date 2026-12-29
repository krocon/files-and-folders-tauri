import type { TERMINAL_EN } from '../../features/terminal/terminal-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { noun } from './words';

const lines = noun('líne', 'líne', 'líne', 'líne');

export const terminal: PartialTranslation<typeof TERMINAL_EN> = {
  region: 'Teirminéal',
  fallbackTab: 'Teirminéal',
  tabs: 'Teirminéil',
  newTab: 'Teirminéal nua',
  newTabWith: 'Teirminéal nua le…',
  closeTab: (name: string) => `Dún ${name}`,
  split: 'Scoilt',
  find: 'Aimsigh san aschur',
  cdHere: 'Téigh go fillteán an phainéil ghníomhaigh',
  hide: 'Folaigh an teirminéal',
  resize: 'Airde an teirminéil',
  screen: (name: string) => `Teirminéal ${name}`,
  empty: 'Níl aon teirminéal ag rith.',
  start: 'Tosaigh teirminéal',
  starting: 'Á thosú…',
  exited: (code: number | null) =>
    code === null
      ? 'Tá deireadh leis an mblaosc.'
      : `Tá deireadh leis an mblaosc (cód scortha ${code}).`,
  closePane: 'Dún',
  restart: 'Tosaigh arís',
  failed: (reason: string) => `Níorbh fhéidir an teirminéal a thosú. ${reason}`,
  findLabel: 'Aimsigh',
  findPlaceholder: 'Aimsigh san aschur',
  findNext: 'An chéad toradh eile',
  findPrev: 'An toradh roimhe seo',
  findClose: 'Dún an cuardach',
  findCount: (index: number, count: number) =>
    count === 0 ? 'Gan toradh' : `${index} as ${count}`,
  tooMany: 'Tá an iomarca teirminéal oscailte – dún ceann ar dtús.',
  cdBusy: 'Tá clár lánscáileáin ag rith sa teirminéal seo.',
  pasteAsk: (n: number) => `${lines(n)} a ghreamú? Ritheann an bhlaosc seo gach líne láithreach.`,
  paste: 'Greamaigh',
  pasteCancel: 'Cealaigh',
  noFolder: 'Níl fillteán logánta ar taispeáint sa phainéal seo.',
  announceOpen: 'Teirminéal ar taispeáint',
  announceHidden: 'Teirminéal folaithe',
};
