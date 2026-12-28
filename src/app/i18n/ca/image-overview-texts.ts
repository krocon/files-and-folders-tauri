import { formatCount } from '../../shared/format';
import type { IMAGE_OVERVIEW_EN } from '../../features/imageoverview/image-overview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const images = (n: number) => (n === 1 ? '1 imatge' : `${formatCount(n)} imatges`);

export const imageOverview: PartialTranslation<typeof IMAGE_OVERVIEW_EN> = {
  region: 'Vista general d’imatges',
  gridLabel: (folder: string) => `Imatges a ${folder}`,
  back: 'Tanca',
  backTitle: 'Torna als panells (Mod+Shift+I o Esc)',
  tree: 'Arbre de carpetes',
  treeTitle: 'Mostra o amaga l’arbre de carpetes',
  treeLabel: 'Carpetes',
  treeResize: 'Amplada de l’arbre de carpetes',
  up: 'Carpeta superior',
  subfolders: 'Inclou les subcarpetes',
  sortLabel: 'Ordre',
  sorts: { name: 'Nom', date: 'Data', size: 'Mida', type: 'Tipus' } as Readonly<
    Record<string, string>
  >,
  filter: 'Filtre',
  filterPlaceholder: 'El nom conté…',
  clearFilter: 'Esborra el filtre',
  sizeLabel: 'Mida de les miniatures',
  smaller: 'Miniatures més petites (Mod+-)',
  larger: 'Miniatures més grans (Mod+=)',
  count: (shown: number, total: number, size: string) =>
    shown === total ? `${images(total)} (${size})` : `${formatCount(shown)} de ${images(total)}`,
  marked: (n: number, size: string) =>
    `${formatCount(n)} ${n === 1 ? 'marcada' : 'marcades'} (${size})`,
  focused: (name: string, i: number, n: number, marked: boolean) =>
    `${name}, ${formatCount(i)} de ${formatCount(n)}${marked ? ', marcada' : ''}`,
  loading: 'S’estan cercant imatges…',
  empty: 'No hi ha cap imatge en aquesta carpeta.',
  emptyRecursive: 'No hi ha cap imatge en aquesta carpeta ni a les de dins.',
  emptyFilter: 'Cap imatge no coincideix amb el filtre.',
  truncated: (n: number) =>
    n === 1 ? 'només la primera imatge (1) – límit' : `només les primeres ${images(n)} – límit`,
  unreadable: (n: number) =>
    n === 1 ? 'no s’ha pogut llegir 1 carpeta' : `no s’han pogut llegir ${formatCount(n)} carpetes`,
  failed: (why: string) => `No es pot mostrar la carpeta: ${why}`,
  notLocal: 'La vista general d’imatges només funciona amb carpetes locals.',
  notHere: 'No està disponible a la vista general d’imatges',
  noPreview: 'sense previsualització',
  largeLabel: (name: string) => `Imatge ${name}`,
  close: 'Tanca (Esc)',
  modeWindow: 'A la finestra',
  modeScreen: 'Pantalla completa',
  toggleMode: 'Finestra o pantalla completa (F)',
  fit: 'Ajusta (Z)',
  actual: '100 % (Z)',
  previous: 'Imatge anterior (←)',
  next: 'Imatge següent (→)',
  position: (i: number, n: number) => `${formatCount(i)} / ${formatCount(n)}`,
  cannotShow: 'Aquesta imatge no es pot mostrar.',
  dimensions: (w: number, h: number) => `${formatCount(w)} × ${formatCount(h)}`,
};
