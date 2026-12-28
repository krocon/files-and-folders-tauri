import type { TERMINAL_EN } from '../../features/terminal/terminal-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the terminal field (design 080). */
export const terminal: PartialTranslation<typeof TERMINAL_EN> = {
  region: 'Terminal',
  fallbackTab: 'Terminal',
  tabs: 'Terminaler',
  newTab: 'Ny terminal',
  newTabWith: 'Ny terminal med…',
  closeTab: (name: string) => `Stäng ${name}`,
  split: 'Dela',
  find: 'Sök i utdata',
  cdHere: 'Gå till den aktiva panelens mapp',
  hide: 'Dölj terminalen',
  resize: 'Terminalens höjd',
  screen: (name: string) => `Terminal ${name}`,
  empty: 'Ingen terminal är igång.',
  start: 'Starta terminal',
  starting: 'Startar…',
  exited: (code: number | null) =>
    code === null ? 'Skalet har avslutats.' : `Skalet har avslutats (slutkod ${code}).`,
  closePane: 'Stäng',
  restart: 'Starta igen',
  failed: (reason: string) => `Terminalen kunde inte startas. ${reason}`,
  findLabel: 'Sök',
  findPlaceholder: 'Sök i utdata',
  findNext: 'Nästa träff',
  findPrev: 'Föregående träff',
  findClose: 'Stäng sökningen',
  findCount: (index: number, count: number) =>
    count === 0 ? 'Inga träffar' : `${index} av ${count}`,
  tooMany: 'För många terminaler är öppna – stäng en först.',
  cdBusy: 'Ett helskärmsprogram körs i den här terminalen.',
  pasteAsk: (lines: number) =>
    `Vill du klistra in ${lines} rader? Det här skalet kör varje rad direkt.`,
  paste: 'Klistra in',
  pasteCancel: 'Avbryt',
  noFolder: 'Den här panelen visar ingen lokal mapp.',
  announceOpen: 'Terminalen visas',
  announceHidden: 'Terminalen är dold',
};
