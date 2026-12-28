import type { PALETTE_EN } from '../../features/palette/palette-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { count } from './words';

export const palette: PartialTranslation<typeof PALETTE_EN> = {
  placeholder: 'Ficheiros, pastas, ações… (> só ações, ~/ caminho, ext:pdf, in:, size>, modified:)',
  placeholderGo: 'Ficheiros e pastas… (~/ caminho, ext:pdf, in:, size>, modified:)',
  groupActions: 'Ações',
  groupFolders: 'Pastas',
  groupFiles: 'Ficheiros',
  groupEntries: 'Nesta pasta',
  more: (n: number) => `mais ${n}…`,
  goTo: (path: string) => `Ir para ${path}`,
  counted: (shown: number, total: number) =>
    total > shown ? `${shown} de ${total.toLocaleString()}` : `${shown}`,
  searching: 'A procurar…',
  results: (n: number) => count(n, 'resultado', 'resultados'),
  took: (ms: number) => `${ms} ms`,
  noHits: 'Nada encontrado',
  marked: (n: number) => count(n, 'marcado', 'marcados'),
  hitActions: 'Ações para o resultado',
  hitActionsFor: (name: string) => `Ações para ${name}`,
  hitActionsHint: 'Tab ou → mostra o que pode fazer com o resultado',
  previewTitle: 'Pré-visualização',
  previewNone: 'Sem pré-visualização para este item',
  previewHint: 'F3: pré-visualizar',
  index: {
    off: 'Índice desativado',
    waiting: 'O índice começa em breve',
    building: 'O índice está a ser criado – pesquisa direta nas pastas',
    ready: (entries: number) =>
      `Índice: ${entries.toLocaleString()} ${entries === 1 ? 'item' : 'itens'}`,
    truncated: 'O índice está cheio (limite de memória) – o resto é pesquisado diretamente',
  },
  sources: {
    index: 'Índice',
    live: 'Pasta',
    system: 'Pesquisa do sistema',
    path: 'Caminho',
  } as Readonly<Record<string, string>>,
  noFolder: 'Este item não está numa pasta que possa ser mostrada',
  oneOnly: 'Só para um resultado',
  resultLabel: (text: string) => `Paleta: ${text}`,
  similarLabel: (name: string) => `Semelhante a ${name}`,
};
