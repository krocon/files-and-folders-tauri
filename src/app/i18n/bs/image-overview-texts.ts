import { formatCount } from '../../shared/format';
import type { IMAGE_OVERVIEW_EN } from '../../features/imageoverview/image-overview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirs, form } from './words';

const images = (n: number): string =>
  `${formatCount(n)} ${form(n, { one: 'slika', few: 'slike', other: 'slika' })}`;

const imagesGen = (n: number): string =>
  `${formatCount(n)} ${form(n, { one: 'slike', few: 'slike', other: 'slika' })}`;

export const imageOverview: PartialTranslation<typeof IMAGE_OVERVIEW_EN> = {
  region: 'Pregled slika',
  gridLabel: (folder: string) => `Slike u ${folder}`,
  back: 'Zatvori',
  backTitle: 'Nazad na panele (Mod+Shift+I ili Esc)',
  tree: 'Stablo fascikli',
  treeTitle: 'Prikaži ili sakrij stablo fascikli',
  treeLabel: 'Fascikle',
  treeResize: 'Širina stabla fascikli',
  up: 'Nadređena fascikla',
  subfolders: 'Uključi podfascikle',
  sortLabel: 'Redoslijed',
  sorts: { name: 'Ime', date: 'Datum', size: 'Veličina', type: 'Vrsta' } as Readonly<
    Record<string, string>
  >,
  filter: 'Filter',
  filterPlaceholder: 'Ime sadrži…',
  clearFilter: 'Očisti filter',
  sizeLabel: 'Veličina pločica',
  smaller: 'Manje pločice (Mod+-)',
  larger: 'Veće pločice (Mod+=)',
  count: (shown: number, total: number, size: string) =>
    shown === total ? `${images(total)} (${size})` : `${formatCount(shown)} od ${imagesGen(total)}`,
  marked: (n: number, size: string) => `označeno: ${formatCount(n)} (${size})`,
  focused: (name: string, i: number, n: number, marked: boolean) =>
    `${name}, ${formatCount(i)} od ${formatCount(n)}${marked ? ', označeno' : ''}`,
  loading: 'Traženje slika…',
  empty: 'U ovoj fascikli nema slika.',
  emptyRecursive: 'U ovoj fascikli i njenim podfasciklama nema slika.',
  emptyFilter: 'Nijedna slika ne odgovara filteru.',
  truncated: (n: number) =>
    `samo ${form(n, { one: 'prva', few: 'prve', other: 'prvih' })} ${images(n)} – granica`,
  unreadable: (n: number) =>
    `${dirs(n, formatCount(n))} ${form(n, {
      one: 'nije mogla biti pročitana',
      few: 'nisu mogle biti pročitane',
      other: 'nije moglo biti pročitano',
    })}`,
  failed: (why: string) => `Fasciklu nije moguće prikazati: ${why}`,
  notLocal: 'Pregled slika radi samo s lokalnim fasciklama.',
  notHere: 'Nije dostupno u pregledu slika',
  noPreview: 'bez pregleda',
  largeLabel: (name: string) => `Slika ${name}`,
  close: 'Zatvori (Esc)',
  modeWindow: 'U prozoru',
  modeScreen: 'Cijeli ekran',
  toggleMode: 'Prozor ili cijeli ekran (F)',
  fit: 'Prilagodi (Z)',
  actual: '100 % (Z)',
  previous: 'Prethodna slika (←)',
  next: 'Sljedeća slika (→)',
  position: (i: number, n: number) => `${formatCount(i)} / ${formatCount(n)}`,
  cannotShow: 'Ovu sliku nije moguće prikazati.',
  dimensions: (w: number, h: number) => `${formatCount(w)} × ${formatCount(h)}`,
};
