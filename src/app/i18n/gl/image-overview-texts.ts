import { formatCount } from '../../shared/format';
import type { IMAGE_OVERVIEW_EN } from '../../features/imageoverview/image-overview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const images = (n: number) => (n === 1 ? '1 imaxe' : `${formatCount(n)} imaxes`);

export const imageOverview: PartialTranslation<typeof IMAGE_OVERVIEW_EN> = {
  region: 'Vista xeral de imaxes',
  gridLabel: (folder: string) => `Imaxes en ${folder}`,
  back: 'Pechar',
  backTitle: 'Volver aos paneis (Mod+Shift+I ou Esc)',
  tree: 'Árbore de cartafoles',
  treeTitle: 'Mostrar ou ocultar a árbore de cartafoles',
  treeLabel: 'Cartafoles',
  treeResize: 'Largura da árbore de cartafoles',
  up: 'Cartafol superior',
  subfolders: 'Incluír os subcartafoles',
  sortLabel: 'Orde',
  sorts: { name: 'Nome', date: 'Data', size: 'Tamaño', type: 'Tipo' } as Readonly<
    Record<string, string>
  >,
  filter: 'Filtro',
  filterPlaceholder: 'O nome contén…',
  clearFilter: 'Limpar o filtro',
  sizeLabel: 'Tamaño das miniaturas',
  smaller: 'Miniaturas máis pequenas (Mod+-)',
  larger: 'Miniaturas máis grandes (Mod+=)',
  count: (shown: number, total: number, size: string) =>
    shown === total ? `${images(total)} (${size})` : `${formatCount(shown)} de ${images(total)}`,
  marked: (n: number, size: string) =>
    `${formatCount(n)} ${n === 1 ? 'marcada' : 'marcadas'} (${size})`,
  focused: (name: string, i: number, n: number, marked: boolean) =>
    `${name}, ${formatCount(i)} de ${formatCount(n)}${marked ? ', marcada' : ''}`,
  loading: 'Buscando imaxes…',
  empty: 'Non hai imaxes neste cartafol.',
  emptyRecursive: 'Non hai imaxes neste cartafol nin nos seus subcartafoles.',
  emptyFilter: 'Ningunha imaxe coincide co filtro.',
  truncated: (n: number) =>
    n === 1 ? 'só a primeira imaxe (1) – límite' : `só as primeiras ${images(n)} – límite`,
  unreadable: (n: number) =>
    n === 1 ? 'non se puido ler 1 cartafol' : `non se puideron ler ${formatCount(n)} cartafoles`,
  failed: (why: string) => `Non se pode mostrar o cartafol: ${why}`,
  notLocal: 'A vista xeral de imaxes só funciona con cartafoles locais.',
  notHere: 'Non dispoñible na vista xeral de imaxes',
  noPreview: 'sen vista previa',
  largeLabel: (name: string) => `Imaxe ${name}`,
  close: 'Pechar (Esc)',
  modeWindow: 'Na xanela',
  modeScreen: 'Pantalla completa',
  toggleMode: 'Xanela ou pantalla completa (F)',
  fit: 'Axustar (Z)',
  actual: '100 % (Z)',
  previous: 'Imaxe anterior (←)',
  next: 'Imaxe seguinte (→)',
  position: (i: number, n: number) => `${formatCount(i)} / ${formatCount(n)}`,
  cannotShow: 'Non se pode mostrar esta imaxe.',
  dimensions: (w: number, h: number) => `${formatCount(w)} × ${formatCount(h)}`,
};
