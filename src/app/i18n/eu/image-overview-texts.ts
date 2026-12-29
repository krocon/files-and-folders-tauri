import { formatCount } from '../../shared/format';
import type { IMAGE_OVERVIEW_EN } from '../../features/imageoverview/image-overview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const images = (n: number) => (n === 1 ? 'irudi 1' : `${formatCount(n)} irudi`);

export const imageOverview: PartialTranslation<typeof IMAGE_OVERVIEW_EN> = {
  region: 'Irudien ikuspegi orokorra',
  gridLabel: (folder: string) => `Karpetako irudiak: ${folder}`,
  back: 'Itxi',
  backTitle: 'Itzuli paneletara (Mod+Shift+I edo Esc)',
  tree: 'Karpeta-zuhaitza',
  treeTitle: 'Erakutsi edo ezkutatu karpeta-zuhaitza',
  treeLabel: 'Karpetak',
  treeResize: 'Karpeta-zuhaitzaren zabalera',
  up: 'Guraso-karpeta',
  subfolders: 'Sartu azpikarpetak',
  sortLabel: 'Ordena',
  sorts: { name: 'Izena', date: 'Data', size: 'Tamaina', type: 'Mota' } as Readonly<
    Record<string, string>
  >,
  filter: 'Iragazkia',
  filterPlaceholder: 'Izenak badu…',
  clearFilter: 'Garbitu iragazkia',
  sizeLabel: 'Lauzen tamaina',
  smaller: 'Lauza txikiagoak (Mod+-)',
  larger: 'Lauza handiagoak (Mod+=)',
  count: (shown: number, total: number, size: string) =>
    shown === total ? `${images(total)} (${size})` : `${formatCount(shown)} / ${images(total)}`,
  marked: (n: number, size: string) => `${formatCount(n)} markatuta (${size})`,
  focused: (name: string, i: number, n: number, marked: boolean) =>
    `${name}, ${formatCount(i)} / ${formatCount(n)}${marked ? ', markatuta' : ''}`,
  loading: 'Irudiak bilatzen…',
  empty: 'Ez dago irudirik karpeta honetan.',
  emptyRecursive: 'Ez dago irudirik karpeta honetan, ezta haren azpikoetan ere.',
  emptyFilter: 'Ez dago iragazkiarekin bat datorren irudirik.',
  truncated: (n: number) => `lehen ${images(n)} bakarrik – muga`,
  unreadable: (n: number) =>
    n === 1
      ? 'karpeta 1 ezin izan da irakurri'
      : `${formatCount(n)} karpeta ezin izan dira irakurri`,
  failed: (why: string) => `Ezin da karpeta erakutsi: ${why}`,
  notLocal: 'Irudien ikuspegi orokorrak tokiko karpetekin bakarrik funtzionatzen du.',
  notHere: 'Ez dago erabilgarri irudien ikuspegi orokorrean',
  noPreview: 'aurrebistarik ez',
  largeLabel: (name: string) => `Irudia: ${name}`,
  close: 'Itxi (Esc)',
  modeWindow: 'Leihoan',
  modeScreen: 'Pantaila osoan',
  toggleMode: 'Leihoa edo pantaila osoa (F)',
  fit: 'Doitu (Z)',
  actual: '% 100 (Z)',
  previous: 'Aurreko irudia (←)',
  next: 'Hurrengo irudia (→)',
  position: (i: number, n: number) => `${formatCount(i)} / ${formatCount(n)}`,
  cannotShow: 'Ezin da irudi hau erakutsi.',
  dimensions: (w: number, h: number) => `${formatCount(w)} × ${formatCount(h)}`,
};
