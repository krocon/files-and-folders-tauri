import type { TERMINAL_EN } from '../../features/terminal/terminal-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const terminal: PartialTranslation<typeof TERMINAL_EN> = {
  region: 'Terminal',
  fallbackTab: 'Terminal',
  tabs: 'Terminaler',
  newTab: 'Ny terminal',
  newTabWith: 'Ny terminal med…',
  closeTab: (name: string) => `Luk ${name}`,
  split: 'Opdel',
  find: 'Find i output',
  cdHere: 'Gå til det aktive panels mappe',
  hide: 'Skjul terminal',
  resize: 'Terminalens højde',
  screen: (name: string) => `Terminal ${name}`,
  empty: 'Ingen terminal kører.',
  start: 'Start terminal',
  starting: 'Starter…',
  exited: (code: number | null) =>
    code === null ? 'Shellen er afsluttet.' : `Shellen er afsluttet (afslutningskode ${code}).`,
  closePane: 'Luk',
  restart: 'Start igen',
  failed: (reason: string) => `Terminalen kunne ikke startes. ${reason}`,
  findLabel: 'Find',
  findPlaceholder: 'Find i output',
  findNext: 'Næste forekomst',
  findPrev: 'Forrige forekomst',
  findClose: 'Luk søgning',
  findCount: (index: number, count: number) =>
    count === 0 ? 'Ingen forekomster' : `${index} af ${count}`,
  tooMany: 'For mange terminaler er åbne – luk en først.',
  cdBusy: 'Der kører et fuldskærmsprogram i denne terminal.',
  pasteAsk: (lines: number) =>
    `Vil du indsætte ${lines} linjer? Denne shell kører hver linje med det samme.`,
  paste: 'Indsæt',
  pasteCancel: 'Annullér',
  noFolder: 'Dette panel viser ingen lokal mappe.',
  announceOpen: 'Terminalen vises',
  announceHidden: 'Terminalen er skjult',
};
