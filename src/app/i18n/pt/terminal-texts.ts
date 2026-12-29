import type { TERMINAL_EN } from '../../features/terminal/terminal-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const terminal: PartialTranslation<typeof TERMINAL_EN> = {
  region: 'Terminal',
  fallbackTab: 'Terminal',
  tabs: 'Terminais',
  newTab: 'Novo terminal',
  newTabWith: 'Novo terminal com…',
  closeTab: (name: string) => `Fechar ${name}`,
  split: 'Dividir',
  find: 'Procurar na saída',
  cdHere: 'Ir para a pasta do painel ativo',
  hide: 'Ocultar terminal',
  resize: 'Altura do terminal',
  screen: (name: string) => `Terminal ${name}`,
  empty: 'Nenhum terminal em execução.',
  start: 'Iniciar terminal',
  starting: 'A iniciar…',
  exited: (code: number | null) =>
    code === null ? 'A shell terminou.' : `A shell terminou (código de saída ${code}).`,
  closePane: 'Fechar',
  restart: 'Iniciar novamente',
  failed: (reason: string) => `Não foi possível iniciar o terminal. ${reason}`,
  findLabel: 'Procurar',
  findPlaceholder: 'Procurar na saída',
  findNext: 'Ocorrência seguinte',
  findPrev: 'Ocorrência anterior',
  findClose: 'Fechar a pesquisa',
  findCount: (index: number, count: number) =>
    count === 0 ? 'Sem ocorrências' : `${index} de ${count}`,
  tooMany: 'Há demasiados terminais abertos – feche um primeiro.',
  cdBusy: 'Neste terminal está em execução um programa de ecrã inteiro.',
  pasteAsk: (lines: number) =>
    `Colar ${lines} ${lines === 1 ? 'linha' : 'linhas'}? Esta shell executa cada linha de imediato.`,
  paste: 'Colar',
  pasteCancel: 'Cancelar',
  noFolder: 'Este painel não mostra nenhuma pasta local.',
  announceOpen: 'Terminal visível',
  announceHidden: 'Terminal oculto',
};
