import type { TERMINAL_EN } from '../../features/terminal/terminal-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

/** Texts of the terminal field (design 080). */
export const terminal: PartialTranslation<typeof TERMINAL_EN> = {
  region: 'Útstöð',
  fallbackTab: 'Útstöð',
  tabs: 'Útstöðvar',
  newTab: 'Ný útstöð',
  newTabWith: 'Ný útstöð með…',
  closeTab: (name: string) => `Loka ${name}`,
  split: 'Skipta í tvennt',
  find: 'Finna í úttaki',
  cdHere: 'Fara í möppu virka spjaldsins',
  hide: 'Fela útstöð',
  resize: 'Hæð útstöðvarinnar',
  screen: (name: string) => `Útstöð ${name}`,
  empty: 'Engin útstöð er í gangi.',
  start: 'Ræsa útstöð',
  starting: 'Ræsi…',
  exited: (code: number | null) =>
    code === null ? 'Skelinni er lokið.' : `Skelinni er lokið (lokakóði ${code}).`,
  closePane: 'Loka',
  restart: 'Ræsa aftur',
  failed: (reason: string) => `Ekki tókst að ræsa útstöðina. ${reason}`,
  findLabel: 'Finna',
  findPlaceholder: 'Finna í úttaki',
  findNext: 'Næsta samsvörun',
  findPrev: 'Fyrri samsvörun',
  findClose: 'Loka leit',
  findCount: (index: number, count: number) =>
    count === 0 ? 'Engin samsvörun' : `${index} af ${count}`,
  tooMany: 'Of margar útstöðvar eru opnar – lokaðu einni fyrst.',
  cdBusy: 'Forrit sem fyllir skjáinn er í gangi í þessari útstöð.',
  pasteAsk: (lines: number) =>
    `Líma ${lines} ${form(lines, { one: 'línu', other: 'línur' })}? Þessi skel keyrir hverja línu samstundis.`,
  paste: 'Líma',
  pasteCancel: 'Hætta við',
  noFolder: 'Þetta spjald sýnir enga staðbundna möppu.',
  announceOpen: 'Útstöð sýnd',
  announceHidden: 'Útstöð falin',
};
