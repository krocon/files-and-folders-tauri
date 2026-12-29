import type { TERMINAL_EN } from '../../features/terminal/terminal-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const terminal: PartialTranslation<typeof TERMINAL_EN> = {
  region: 'Terminal',
  fallbackTab: 'Terminal',
  tabs: 'Terminais',
  newTab: 'Novo terminal',
  newTabWith: 'Novo terminal con…',
  closeTab: (name: string) => `Pechar ${name}`,
  split: 'Dividir',
  find: 'Buscar na saída',
  cdHere: 'Ir ao cartafol do panel activo',
  hide: 'Ocultar o terminal',
  resize: 'Altura do terminal',
  screen: (name: string) => `Terminal ${name}`,
  empty: 'Non hai ningún terminal en marcha.',
  start: 'Iniciar un terminal',
  starting: 'Iniciando…',
  exited: (code: number | null) =>
    code === null ? 'O shell rematou.' : `O shell rematou (código de saída ${code}).`,
  closePane: 'Pechar',
  restart: 'Iniciar de novo',
  failed: (reason: string) => `Non se puido iniciar o terminal. ${reason}`,
  findLabel: 'Buscar',
  findPlaceholder: 'Buscar na saída',
  findNext: 'Coincidencia seguinte',
  findPrev: 'Coincidencia anterior',
  findClose: 'Pechar a busca',
  findCount: (index: number, count: number) =>
    count === 0 ? 'Sen coincidencias' : `${index} de ${count}`,
  tooMany: 'Hai terminais abertos de máis: peche un primeiro.',
  cdBusy: 'Neste terminal estase a executar un programa a pantalla completa.',
  pasteAsk: (lines: number) =>
    `Pegar ${lines === 1 ? '1 liña' : `${lines} liñas`}? Este shell executa cada liña de inmediato.`,
  paste: 'Pegar',
  pasteCancel: 'Cancelar',
  noFolder: 'Este panel non mostra ningún cartafol local.',
  announceOpen: 'Terminal visible',
  announceHidden: 'Terminal oculto',
};
