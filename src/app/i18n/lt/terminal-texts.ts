import type { TERMINAL_EN } from '../../features/terminal/terminal-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const terminal: PartialTranslation<typeof TERMINAL_EN> = {
  region: 'Terminalas',
  fallbackTab: 'Terminalas',
  tabs: 'Terminalai',
  newTab: 'Naujas terminalas',
  newTabWith: 'Naujas terminalas su…',
  closeTab: (name: string) => `Uždaryti ${name}`,
  split: 'Padalyti',
  find: 'Ieškoti išvestyje',
  cdHere: 'Eiti į aktyviojo skydelio aplanką',
  hide: 'Slėpti terminalą',
  resize: 'Terminalo aukštis',
  screen: (name: string) => `Terminalas ${name}`,
  empty: 'Neveikia joks terminalas.',
  start: 'Paleisti terminalą',
  starting: 'Paleidžiama…',
  exited: (code: number | null) =>
    code === null ? 'Apvalkalas baigė darbą.' : `Apvalkalas baigė darbą (baigties kodas ${code}).`,
  closePane: 'Uždaryti',
  restart: 'Paleisti iš naujo',
  failed: (reason: string) => `Terminalo paleisti nepavyko. ${reason}`,
  findLabel: 'Ieškoti',
  findPlaceholder: 'Ieškoti išvestyje',
  findNext: 'Kita atitiktis',
  findPrev: 'Ankstesnė atitiktis',
  findClose: 'Uždaryti paiešką',
  findCount: (index: number, count: number) =>
    count === 0 ? 'Atitikčių nėra' : `${index} iš ${count}`,
  tooMany: 'Atidaryta per daug terminalų – pirma vieną uždarykite.',
  cdBusy: 'Šiame terminale veikia viso ekrano programa.',
  pasteAsk: (lines: number) =>
    `Įklijuoti ${lines} ${form(lines, { one: 'eilutę', few: 'eilutes', other: 'eilučių' })}? Šis apvalkalas kiekvieną eilutę vykdo iš karto.`,
  paste: 'Įklijuoti',
  pasteCancel: 'Atšaukti',
  noFolder: 'Šiame skydelyje nerodomas joks vietinis aplankas.',
  announceOpen: 'Terminalas rodomas',
  announceHidden: 'Terminalas paslėptas',
};
