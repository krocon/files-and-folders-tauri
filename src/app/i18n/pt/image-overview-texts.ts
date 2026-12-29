import { formatCount } from '../../shared/format';
import type { IMAGE_OVERVIEW_EN } from '../../features/imageoverview/image-overview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { countF } from './words';

const images = (n: number) => countF(n, 'imagem', 'imagens');

export const imageOverview: PartialTranslation<typeof IMAGE_OVERVIEW_EN> = {
  region: 'Vista geral de imagens',
  gridLabel: (folder: string) => `Imagens em ${folder}`,
  back: 'Fechar',
  backTitle: 'Voltar aos painéis (Mod+Shift+I ou Esc)',
  tree: 'Árvore de pastas',
  treeTitle: 'Mostrar ou ocultar a árvore de pastas',
  treeLabel: 'Pastas',
  treeResize: 'Largura da árvore de pastas',
  up: 'Pasta superior',
  subfolders: 'Incluir subpastas',
  sortLabel: 'Ordem',
  sorts: { name: 'Nome', date: 'Data', size: 'Tamanho', type: 'Tipo' } as Readonly<
    Record<string, string>
  >,
  filter: 'Filtro',
  filterPlaceholder: 'O nome contém…',
  clearFilter: 'Limpar o filtro',
  sizeLabel: 'Tamanho dos mosaicos',
  smaller: 'Mosaicos mais pequenos (Mod+-)',
  larger: 'Mosaicos maiores (Mod+=)',
  count: (shown: number, total: number, size: string) =>
    shown === total ? `${images(total)} (${size})` : `${formatCount(shown)} de ${images(total)}`,
  marked: (n: number, size: string) => `${countF(n, 'marcada', 'marcadas')} (${size})`,
  focused: (name: string, i: number, n: number, marked: boolean) =>
    `${name}, ${formatCount(i)} de ${formatCount(n)}${marked ? ', marcada' : ''}`,
  loading: 'A procurar imagens…',
  empty: 'Não há imagens nesta pasta.',
  emptyRecursive: 'Não há imagens nesta pasta nem nas subpastas.',
  emptyFilter: 'Nenhuma imagem corresponde ao filtro.',
  truncated: (n: number) =>
    n === 1 ? `só a primeira ${images(n)} – limite` : `só as primeiras ${images(n)} – limite`,
  unreadable: (n: number) =>
    n === 1 ? 'não foi possível ler 1 pasta' : `não foi possível ler ${formatCount(n)} pastas`,
  failed: (why: string) => `Não é possível mostrar a pasta: ${why}`,
  notLocal: 'A vista geral de imagens só funciona em pastas locais.',
  notHere: 'Não disponível na vista geral de imagens',
  noPreview: 'sem pré-visualização',
  largeLabel: (name: string) => `Imagem ${name}`,
  close: 'Fechar (Esc)',
  modeWindow: 'Na janela',
  modeScreen: 'Ecrã inteiro',
  toggleMode: 'Janela ou ecrã inteiro (F)',
  fit: 'Ajustar (Z)',
  actual: '100 % (Z)',
  previous: 'Imagem anterior (←)',
  next: 'Imagem seguinte (→)',
  position: (i: number, n: number) => `${formatCount(i)} / ${formatCount(n)}`,
  cannotShow: 'Não é possível mostrar esta imagem.',
  dimensions: (w: number, h: number) => `${formatCount(w)} × ${formatCount(h)}`,
};
