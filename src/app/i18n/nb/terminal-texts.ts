import type { TERMINAL_EN } from '../../features/terminal/terminal-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const terminal: PartialTranslation<typeof TERMINAL_EN> = {
  region: 'Terminal',
  fallbackTab: 'Terminal',
  tabs: 'Terminaler',
  newTab: 'Ny terminal',
  newTabWith: 'Ny terminal med…',
  closeTab: (name: string) => `Lukk ${name}`,
  split: 'Del',
  find: 'Søk i utdata',
  cdHere: 'Gå til mappen i det aktive panelet',
  hide: 'Skjul terminalen',
  resize: 'Høyden på terminalen',
  screen: (name: string) => `Terminal ${name}`,
  empty: 'Ingen terminal kjører.',
  start: 'Start terminal',
  starting: 'Starter…',
  exited: (code: number | null) =>
    code === null ? 'Skallet er avsluttet.' : `Skallet er avsluttet (avslutningskode ${code}).`,
  closePane: 'Lukk',
  restart: 'Start på nytt',
  failed: (reason: string) => `Terminalen kunne ikke startes. ${reason}`,
  findLabel: 'Søk',
  findPlaceholder: 'Søk i utdata',
  findNext: 'Neste treff',
  findPrev: 'Forrige treff',
  findClose: 'Lukk søket',
  findCount: (index: number, count: number) =>
    count === 0 ? 'Ingen treff' : `${index} av ${count}`,
  tooMany: 'For mange terminaler er åpne – lukk en først.',
  cdBusy: 'Et fullskjermprogram kjører i denne terminalen.',
  pasteAsk: (lines: number) =>
    `Vil du lime inn ${lines} ${lines === 1 ? 'linje' : 'linjer'}? Dette skallet kjører hver linje med en gang.`,
  paste: 'Lim inn',
  pasteCancel: 'Avbryt',
  noFolder: 'Dette panelet viser ingen lokal mappe.',
  announceOpen: 'Terminalen vises',
  announceHidden: 'Terminalen er skjult',
};
