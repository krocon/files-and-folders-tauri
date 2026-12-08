import { translatable } from '../../core/i18n/i18n';
import { TERMINAL_DE } from './terminal-texts.de';
import { TERMINAL_ES } from './terminal-texts.es';
import { TERMINAL_FR } from './terminal-texts.fr';
import { TERMINAL_PL } from './terminal-texts.pl';
import { TERMINAL_RU } from './terminal-texts.ru';

/** Texts of the terminal field (design 080). */
export const TERMINAL_EN = {
  region: 'Terminal',
  fallbackTab: 'Terminal',
  tabs: 'Terminals',
  newTab: 'New terminal',
  newTabWith: 'New terminal with…',
  closeTab: (name: string) => `Close ${name}`,
  split: 'Split',
  find: 'Find in output',
  cdHere: 'Go to the folder of the active panel',
  hide: 'Hide terminal',
  resize: 'Height of the terminal',
  screen: (name: string) => `Terminal ${name}`,
  empty: 'No terminal is running.',
  start: 'Start terminal',
  starting: 'Starting…',
  exited: (code: number | null) =>
    code === null ? 'The shell has ended.' : `The shell has ended (exit code ${code}).`,
  closePane: 'Close',
  restart: 'Start again',
  failed: (reason: string) => `The terminal could not be started. ${reason}`,
  findLabel: 'Find',
  findPlaceholder: 'Find in output',
  findNext: 'Next match',
  findPrev: 'Previous match',
  findClose: 'Close search',
  findCount: (index: number, count: number) =>
    count === 0 ? 'No matches' : `${index} of ${count}`,
  tooMany: 'Too many terminals are open – close one first.',
  cdBusy: 'A full-screen program is running in this terminal.',
  pasteAsk: (lines: number) => `Paste ${lines} lines? This shell runs each line at once.`,
  paste: 'Paste',
  pasteCancel: 'Cancel',
  noFolder: 'This panel shows no local folder.',
  announceOpen: 'Terminal shown',
  announceHidden: 'Terminal hidden',
};

export const TERMINAL_TEXTS = translatable('terminal', TERMINAL_EN, {
  de: TERMINAL_DE,
  fr: TERMINAL_FR,
  es: TERMINAL_ES,
  pl: TERMINAL_PL,
  ru: TERMINAL_RU,
});
