import { formatCount } from '../../shared/format';
import type { IMAGE_OVERVIEW_EN } from '../../features/imageoverview/image-overview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, foldersGen } from './words';

const images = counted({ one: 'slika', two: 'sliki', few: 'slike', other: 'slik' });
const imagesGen = counted({ one: 'slike', other: 'slik' });

export const imageOverview: PartialTranslation<typeof IMAGE_OVERVIEW_EN> = {
  region: 'Pregled slik',
  gridLabel: (folder) => `Slike v ${folder}`,
  back: 'Zapri',
  backTitle: 'Nazaj na podokni (Mod+Shift+I ali Esc)',
  tree: 'Drevo map',
  treeTitle: 'Pokaži ali skrij drevo map',
  treeLabel: 'Mape',
  treeResize: 'Širina drevesa map',
  up: 'Nadrejena mapa',
  subfolders: 'Vključi podmape',
  sortLabel: 'Vrstni red',
  sorts: { name: 'Ime', date: 'Datum', size: 'Velikost', type: 'Vrsta' },
  filter: 'Filter',
  filterPlaceholder: 'Ime vsebuje…',
  clearFilter: 'Počisti filter',
  sizeLabel: 'Velikost ploščic',
  smaller: 'Manjše ploščice (Mod+-)',
  larger: 'Večje ploščice (Mod+=)',
  count: (shown, total, size) =>
    shown === total
      ? `${images(total, formatCount(total))} (${size})`
      : `${formatCount(shown)} od ${imagesGen(total, formatCount(total))}`,
  marked: (n, size) =>
    `${counted({ one: 'označena', two: 'označeni', few: 'označene', other: 'označenih' })(n, formatCount(n))} (${size})`,
  focused: (name, i, n, marked) =>
    `${name}, ${formatCount(i)} od ${formatCount(n)}${marked ? ', označeno' : ''}`,
  loading: 'Iskanje slik…',
  empty: 'V tej mapi ni slik.',
  emptyRecursive: 'V tej mapi in njenih podmapah ni slik.',
  emptyFilter: 'Filtru ne ustreza nobena slika.',
  truncated: (n) => `prikazane so samo prve slike – omejitev ${formatCount(n)}`,
  unreadable: (n) => `${foldersGen(n, formatCount(n))} ni bilo mogoče prebrati`,
  failed: (why) => `Mape ni mogoče prikazati: ${why}`,
  notLocal: 'Pregled slik deluje samo v lokalnih mapah.',
  notHere: 'V pregledu slik ni na voljo',
  noPreview: 'ni predogleda',
  largeLabel: (name) => `Slika ${name}`,
  close: 'Zapri (Esc)',
  modeWindow: 'V oknu',
  modeScreen: 'Celoten zaslon',
  toggleMode: 'Okno ali celoten zaslon (F)',
  fit: 'Prilagodi (Z)',
  actual: '100 % (Z)',
  previous: 'Prejšnja slika (←)',
  next: 'Naslednja slika (→)',
  position: (i, n) => `${formatCount(i)} / ${formatCount(n)}`,
  cannotShow: 'Te slike ni mogoče prikazati.',
  dimensions: (w, h) => `${formatCount(w)} × ${formatCount(h)}`,
};
