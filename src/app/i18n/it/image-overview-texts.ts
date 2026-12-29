import { formatCount } from '../../shared/format';
import type { IMAGE_OVERVIEW_EN } from '../../features/imageoverview/image-overview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const images = (n: number) => (n === 1 ? '1 immagine' : `${formatCount(n)} immagini`);

export const imageOverview: PartialTranslation<typeof IMAGE_OVERVIEW_EN> = {
  region: 'Panoramica immagini',
  gridLabel: (folder: string) => `Immagini in ${folder}`,
  back: 'Chiudi',
  backTitle: 'Torna ai pannelli (Mod+Shift+I o Esc)',
  tree: 'Albero delle cartelle',
  treeTitle: 'Mostra o nascondi l’albero delle cartelle',
  treeLabel: 'Cartelle',
  treeResize: 'Larghezza dell’albero delle cartelle',
  up: 'Cartella superiore',
  subfolders: 'Includi sottocartelle',
  sortLabel: 'Ordine',
  sorts: { name: 'Nome', date: 'Data', size: 'Dimensione', type: 'Tipo' } as Readonly<
    Record<string, string>
  >,
  filter: 'Filtro',
  filterPlaceholder: 'Il nome contiene…',
  clearFilter: 'Cancella il filtro',
  sizeLabel: 'Dimensione dei riquadri',
  smaller: 'Riquadri più piccoli (Mod+-)',
  larger: 'Riquadri più grandi (Mod+=)',
  count: (shown: number, total: number, size: string) =>
    shown === total ? `${images(total)} (${size})` : `${formatCount(shown)} di ${images(total)}`,
  marked: (n: number, size: string) =>
    `${formatCount(n)} ${n === 1 ? 'selezionata' : 'selezionate'} (${size})`,
  focused: (name: string, i: number, n: number, marked: boolean) =>
    `${name}, ${formatCount(i)} di ${formatCount(n)}${marked ? ', selezionata' : ''}`,
  loading: 'Ricerca delle immagini…',
  empty: 'Nessuna immagine in questa cartella.',
  emptyRecursive: 'Nessuna immagine in questa cartella o nelle sue sottocartelle.',
  emptyFilter: 'Nessuna immagine corrisponde al filtro.',
  truncated: (n: number) =>
    n === 1 ? `solo la prima immagine – limite` : `solo le prime ${images(n)} – limite`,
  unreadable: (n: number) =>
    n === 1
      ? 'non è stato possibile leggere 1 cartella'
      : `non è stato possibile leggere ${formatCount(n)} cartelle`,
  failed: (why: string) => `Impossibile mostrare la cartella: ${why}`,
  notLocal: 'La panoramica immagini funziona solo con cartelle locali.',
  notHere: 'Non disponibile nella panoramica immagini',
  noPreview: 'nessuna anteprima',
  largeLabel: (name: string) => `Immagine ${name}`,
  close: 'Chiudi (Esc)',
  modeWindow: 'Nella finestra',
  modeScreen: 'Schermo intero',
  toggleMode: 'Finestra o schermo intero (F)',
  fit: 'Adatta (Z)',
  actual: '100 % (Z)',
  previous: 'Immagine precedente (←)',
  next: 'Immagine successiva (→)',
  position: (i: number, n: number) => `${formatCount(i)} / ${formatCount(n)}`,
  cannotShow: 'Impossibile mostrare questa immagine.',
  dimensions: (w: number, h: number) => `${formatCount(w)} × ${formatCount(h)}`,
};
