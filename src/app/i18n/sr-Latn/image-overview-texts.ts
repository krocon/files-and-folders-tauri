// Made from ../sr/image-overview-texts.ts by `pnpm i18n:sr-latn` – change the Cyrillic text instead.
import { formatCount } from '../../shared/format';
import type { IMAGE_OVERVIEW_EN } from '../../features/imageoverview/image-overview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

const images = (n: number) =>
  `${formatCount(n)} ${form(n, { one: 'slika', few: 'slike', other: 'slika' })}`;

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
  subfolders: 'Uključi potfascikle',
  sortLabel: 'Redosled',
  sorts: { name: 'Ime', date: 'Datum', size: 'Veličina', type: 'Tip' } as Readonly<
    Record<string, string>
  >,
  filter: 'Filter',
  filterPlaceholder: 'Ime sadrži…',
  clearFilter: 'Obriši filter',
  sizeLabel: 'Veličina pločica',
  smaller: 'Manje pločice (Mod+-)',
  larger: 'Veće pločice (Mod+=)',
  count: (shown: number, total: number, size: string) =>
    shown === total
      ? `${images(total)} (${size})`
      : `${formatCount(shown)} od ${formatCount(total)} ${form(total, { one: 'slike', few: 'slike', other: 'slika' })}`,
  marked: (n: number, size: string) => `označeno: ${formatCount(n)} (${size})`,
  focused: (name: string, i: number, n: number, marked: boolean) =>
    `${name}, ${formatCount(i)} od ${formatCount(n)}${marked ? ', označeno' : ''}`,
  loading: 'Traženje slika…',
  empty: 'U ovoj fascikli nema slika.',
  emptyRecursive: 'Nema slika u ovoj fascikli ni u njenim potfasciklama.',
  emptyFilter: 'Nijedna slika ne odgovara filteru.',
  truncated: (n: number) => `samo prvih ${formatCount(n)} slika – ograničenje`,
  unreadable: (n: number) =>
    `${formatCount(n)} ${form(n, {
      one: 'fasciklu nije bilo moguće pročitati',
      few: 'fascikle nije bilo moguće pročitati',
      other: 'fascikli nije bilo moguće pročitati',
    })}`,
  failed: (why: string) => `Fascikla ne može da se prikaže: ${why}`,
  notLocal: 'Pregled slika radi samo sa lokalnim fasciklama.',
  notHere: 'Nije dostupno u pregledu slika',
  noPreview: 'nema pregleda',
  largeLabel: (name: string) => `Slika ${name}`,
  close: 'Zatvori (Esc)',
  modeWindow: 'U prozoru',
  modeScreen: 'Ceo ekran',
  toggleMode: 'Prozor ili ceo ekran (F)',
  fit: 'Uklopi (Z)',
  actual: '100 % (Z)',
  previous: 'Prethodna slika (←)',
  next: 'Sledeća slika (→)',
  position: (i: number, n: number) => `${formatCount(i)} / ${formatCount(n)}`,
  cannotShow: 'Ova slika ne može da se prikaže.',
  dimensions: (w: number, h: number) => `${formatCount(w)} × ${formatCount(h)}`,
};
