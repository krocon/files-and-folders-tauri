import { formatCount } from '../../shared/format';
import type { IMAGE_OVERVIEW_EN } from '../../features/imageoverview/image-overview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, form } from './words';

const images = (n: number) => counted('imagine', 'imagini')(n, formatCount(n));

export const imageOverview: PartialTranslation<typeof IMAGE_OVERVIEW_EN> = {
  region: 'Galerie de imagini',
  gridLabel: (folder: string) => `Imagini din ${folder}`,
  back: 'Închide',
  backTitle: 'Înapoi la panouri (Mod+Shift+I sau Esc)',
  tree: 'Arborele dosarelor',
  treeTitle: 'Afișează sau ascunde arborele dosarelor',
  treeLabel: 'Dosare',
  treeResize: 'Lățimea arborelui dosarelor',
  up: 'Dosarul părinte',
  subfolders: 'Include subdosarele',
  sortLabel: 'Ordine',
  sorts: { name: 'Nume', date: 'Dată', size: 'Dimensiune', type: 'Tip' } as Readonly<
    Record<string, string>
  >,
  filter: 'Filtru',
  filterPlaceholder: 'Numele conține…',
  clearFilter: 'Golește filtrul',
  sizeLabel: 'Mărimea dalelor',
  smaller: 'Dale mai mici (Mod+-)',
  larger: 'Dale mai mari (Mod+=)',
  count: (shown: number, total: number, size: string) =>
    shown === total ? `${images(total)} (${size})` : `${formatCount(shown)} din ${images(total)}`,
  marked: (n: number, size: string) =>
    `${formatCount(n)} ${form(n, { one: 'selectată', other: 'selectate' })} (${size})`,
  focused: (name: string, i: number, n: number, marked: boolean) =>
    `${name}, ${formatCount(i)} din ${formatCount(n)}${marked ? ', selectată' : ''}`,
  loading: 'Se caută imagini…',
  empty: 'Nicio imagine în acest dosar.',
  emptyRecursive: 'Nicio imagine în acest dosar sau în subdosarele lui.',
  emptyFilter: 'Nicio imagine nu corespunde filtrului.',
  truncated: (n: number) => `doar primele ${images(n)} – limită`,
  unreadable: (n: number) =>
    counted('dosar nu a putut fi citit', 'dosare nu au putut fi citite')(n, formatCount(n)),
  failed: (why: string) => `Dosarul nu poate fi afișat: ${why}`,
  notLocal: 'Galeria de imagini funcționează doar cu dosare locale.',
  notHere: 'Nu este disponibil în galeria de imagini',
  noPreview: 'fără previzualizare',
  largeLabel: (name: string) => `Imaginea ${name}`,
  close: 'Închide (Esc)',
  modeWindow: 'În fereastră',
  modeScreen: 'Tot ecranul',
  toggleMode: 'Fereastră sau tot ecranul (F)',
  fit: 'Potrivește (Z)',
  actual: '100 % (Z)',
  previous: 'Imaginea anterioară (←)',
  next: 'Imaginea următoare (→)',
  position: (i: number, n: number) => `${formatCount(i)} / ${formatCount(n)}`,
  cannotShow: 'Această imagine nu poate fi afișată.',
  dimensions: (w: number, h: number) => `${formatCount(w)} × ${formatCount(h)}`,
};
