import { formatCount } from '../../shared/format';
import type { IMAGE_OVERVIEW_EN } from '../../features/imageoverview/image-overview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const images = (n: number) => (n === 1 ? '1 pilt' : `${formatCount(n)} pilti`);

export const imageOverview: PartialTranslation<typeof IMAGE_OVERVIEW_EN> = {
  region: 'Piltide ülevaade',
  gridLabel: (folder: string) => `Pildid kaustas ${folder}`,
  back: 'Sule',
  backTitle: 'Tagasi paneelide juurde (Mod+Shift+I või Esc)',
  tree: 'Kaustapuu',
  treeTitle: 'Näita või peida kaustapuu',
  treeLabel: 'Kaustad',
  treeResize: 'Kaustapuu laius',
  up: 'Ülemkaust',
  subfolders: 'Kaasa alamkaustad',
  sortLabel: 'Järjekord',
  sorts: { name: 'Nimi', date: 'Kuupäev', size: 'Suurus', type: 'Tüüp' } as Readonly<
    Record<string, string>
  >,
  filter: 'Filter',
  filterPlaceholder: 'Nimi sisaldab…',
  clearFilter: 'Tühjenda filter',
  sizeLabel: 'Paani suurus',
  smaller: 'Väiksemad paanid (Mod+-)',
  larger: 'Suuremad paanid (Mod+=)',
  count: (shown: number, total: number, size: string) =>
    shown === total ? `${images(total)} (${size})` : `${formatCount(shown)} / ${images(total)}`,
  marked: (n: number, size: string) => `märgitud: ${formatCount(n)} (${size})`,
  focused: (name: string, i: number, n: number, marked: boolean) =>
    `${name}, ${formatCount(i)} / ${formatCount(n)}${marked ? ', märgitud' : ''}`,
  loading: 'Piltide otsimine…',
  empty: 'Selles kaustas pole pilte.',
  emptyRecursive: 'Selles kaustas ja selle alamkaustades pole pilte.',
  emptyFilter: 'Ükski pilt ei vasta filtrile.',
  truncated: (n: number) => `ainult esimesed ${images(n)} – piirang`,
  unreadable: (n: number) => `loetamatuid kaustu: ${formatCount(n)}`,
  failed: (why: string) => `Kausta ei saa kuvada: ${why}`,
  notLocal: 'Piltide ülevaade töötab ainult kohalike kaustadega.',
  notHere: 'Piltide ülevaates pole see saadaval',
  noPreview: 'eelvaade puudub',
  largeLabel: (name: string) => `Pilt ${name}`,
  close: 'Sule (Esc)',
  modeWindow: 'Aknas',
  modeScreen: 'Kogu ekraanil',
  toggleMode: 'Aken või kogu ekraan (F)',
  fit: 'Mahuta (Z)',
  actual: '100 % (Z)',
  previous: 'Eelmine pilt (←)',
  next: 'Järgmine pilt (→)',
  position: (i: number, n: number) => `${formatCount(i)} / ${formatCount(n)}`,
  cannotShow: 'Seda pilti ei saa kuvada.',
  dimensions: (w: number, h: number) => `${formatCount(w)} × ${formatCount(h)}`,
};
