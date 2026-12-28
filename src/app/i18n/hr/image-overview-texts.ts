import { formatCount } from '../../shared/format';
import type { IMAGE_OVERVIEW_EN } from '../../features/imageoverview/image-overview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

const images = (n: number) =>
  `${formatCount(n)} ${form(n, { one: 'slika', few: 'slike', other: 'slika' })}`;
const imagesGen = (n: number) =>
  `${formatCount(n)} ${form(n, { one: 'slike', few: 'slike', other: 'slika' })}`;

/** Texts of the image overview (design 074). */
export const imageOverview: PartialTranslation<typeof IMAGE_OVERVIEW_EN> = {
  region: 'Pregled slika',
  gridLabel: (folder) => `Slike u mapi ${folder}`,
  back: 'Zatvori',
  backTitle: 'Natrag na panele (Mod+Shift+I ili Esc)',
  tree: 'Stablo mapa',
  treeTitle: 'Prikaži ili sakrij stablo mapa',
  treeLabel: 'Mape',
  treeResize: 'Širina stabla mapa',
  up: 'Nadređena mapa',
  subfolders: 'Uključi podmape',
  sortLabel: 'Redoslijed',
  sorts: { name: 'Naziv', date: 'Datum', size: 'Veličina', type: 'Vrsta' } as Readonly<
    Record<string, string>
  >,
  filter: 'Filtar',
  filterPlaceholder: 'Naziv sadrži…',
  clearFilter: 'Očisti filtar',
  sizeLabel: 'Veličina pločica',
  smaller: 'Manje pločice (Mod+-)',
  larger: 'Veće pločice (Mod+=)',
  count: (shown, total, size) =>
    shown === total ? `${images(total)} (${size})` : `${formatCount(shown)} od ${imagesGen(total)}`,
  marked: (n, size) => `označeno: ${formatCount(n)} (${size})`,
  focused: (name, i, n, marked) =>
    `${name}, ${formatCount(i)} od ${formatCount(n)}${marked ? ', označeno' : ''}`,
  loading: 'Traženje slika…',
  empty: 'U ovoj mapi nema slika.',
  emptyRecursive: 'Nema slika ni u ovoj mapi ni ispod nje.',
  emptyFilter: 'Nijedna slika ne odgovara filtru.',
  truncated: (n) => `prikazano samo prvih ${formatCount(n)} – ograničenje`,
  unreadable: (n) =>
    `${formatCount(n)} ${form(n, { one: 'mapa se nije mogla pročitati', few: 'mape se nisu mogle pročitati', other: 'mapa se nije moglo pročitati' })}`,
  failed: (why) => `Mapa se ne može prikazati: ${why}`,
  notLocal: 'Pregled slika radi samo s lokalnim mapama.',
  notHere: 'Nije dostupno u pregledu slika',
  noPreview: 'nema pretpregleda',
  largeLabel: (name) => `Slika ${name}`,
  close: 'Zatvori (Esc)',
  modeWindow: 'U prozoru',
  modeScreen: 'Cijeli zaslon',
  toggleMode: 'Prozor ili cijeli zaslon (F)',
  fit: 'Prilagodi (Z)',
  actual: '100 % (Z)',
  previous: 'Prethodna slika (←)',
  next: 'Sljedeća slika (→)',
  position: (i, n) => `${formatCount(i)} / ${formatCount(n)}`,
  cannotShow: 'Ova se slika ne može prikazati.',
  dimensions: (w, h) => `${formatCount(w)} × ${formatCount(h)}`,
};
