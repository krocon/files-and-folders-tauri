import type { TERMINAL_EN } from '../../features/terminal/terminal-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const terminal: PartialTranslation<typeof TERMINAL_EN> = {
  region: 'Terminal',
  fallbackTab: 'Terminal',
  tabs: 'Terminals',
  newTab: 'Terminal nou',
  newTabWith: 'Terminal nou amb…',
  closeTab: (name: string) => `Tanca ${name}`,
  split: 'Divideix',
  find: 'Cerca a la sortida',
  cdHere: 'Ves a la carpeta del panell actiu',
  hide: 'Amaga el terminal',
  resize: 'Alçada del terminal',
  screen: (name: string) => `Terminal ${name}`,
  empty: 'No hi ha cap terminal en marxa.',
  start: 'Inicia el terminal',
  starting: 'S’està iniciant…',
  exited: (code: number | null) =>
    code === null ? 'El shell ha acabat.' : `El shell ha acabat (codi de sortida ${code}).`,
  closePane: 'Tanca',
  restart: 'Torna a iniciar',
  failed: (reason: string) => `No s’ha pogut iniciar el terminal. ${reason}`,
  findLabel: 'Cerca',
  findPlaceholder: 'Cerca a la sortida',
  findNext: 'Coincidència següent',
  findPrev: 'Coincidència anterior',
  findClose: 'Tanca la cerca',
  findCount: (index: number, count: number) =>
    count === 0 ? 'Cap coincidència' : `${index} de ${count}`,
  tooMany: 'Hi ha massa terminals oberts: tanqueu-ne un primer.',
  cdBusy: 'En aquest terminal s’està executant un programa a pantalla completa.',
  pasteAsk: (lines: number) =>
    lines === 1
      ? 'Voleu enganxar 1 línia? Aquest shell executa cada línia de seguida.'
      : `Voleu enganxar ${lines} línies? Aquest shell executa cada línia de seguida.`,
  paste: 'Enganxa',
  pasteCancel: 'Cancel·la',
  noFolder: 'Aquest panell no mostra cap carpeta local.',
  announceOpen: 'Terminal visible',
  announceHidden: 'Terminal amagat',
};
