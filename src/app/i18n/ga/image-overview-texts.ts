import { formatCount } from '../../shared/format';
import type { IMAGE_OVERVIEW_EN } from '../../features/imageoverview/image-overview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirs, images as countImages } from './words';

const images = (n: number) => countImages(n, formatCount(n));

export const imageOverview: PartialTranslation<typeof IMAGE_OVERVIEW_EN> = {
  region: 'Forbhreathnú íomhánna',
  gridLabel: (folder: string) => `Íomhánna san fhillteán ${folder}`,
  back: 'Dún',
  backTitle: 'Ar ais go dtí na painéil (Mod+Shift+I nó Esc)',
  tree: 'Crann fillteán',
  treeTitle: 'Taispeáin nó folaigh an crann fillteán',
  treeLabel: 'Fillteáin',
  treeResize: 'Leithead an chrainn fillteán',
  up: 'Máthairfhillteán',
  subfolders: 'Fofhillteáin san áireamh',
  sortLabel: 'Ord',
  sorts: { name: 'Ainm', date: 'Dáta', size: 'Méid', type: 'Cineál' } as Readonly<
    Record<string, string>
  >,
  filter: 'Scagaire',
  filterPlaceholder: 'Ainm ina bhfuil…',
  clearFilter: 'Glan an scagaire',
  sizeLabel: 'Méid na dtíleanna',
  smaller: 'Tíleanna níos lú (Mod+-)',
  larger: 'Tíleanna níos mó (Mod+=)',
  count: (shown: number, total: number, size: string) =>
    shown === total ? `${images(total)} (${size})` : `${formatCount(shown)} as ${images(total)}`,
  marked: (n: number, size: string) => `${formatCount(n)} marcáilte (${size})`,
  focused: (name: string, i: number, n: number, marked: boolean) =>
    `${name}, ${formatCount(i)} as ${formatCount(n)}${marked ? ', marcáilte' : ''}`,
  loading: 'Íomhánna á lorg…',
  empty: 'Níl aon íomhá san fhillteán seo.',
  emptyRecursive: 'Níl aon íomhá san fhillteán seo ná faoina bhun.',
  emptyFilter: 'Ní mheaitseálann aon íomhá an scagaire.',
  truncated: (n: number) => `an chéad ${images(n)} amháin – teorainn`,
  unreadable: (n: number) => `Níorbh fhéidir ${dirs(n, formatCount(n))} a léamh`,
  failed: (why: string) => `Ní féidir an fillteán a thaispeáint: ${why}`,
  notLocal: 'Ní oibríonn an forbhreathnú íomhánna ach le fillteáin logánta.',
  notHere: 'Níl sé ar fáil san fhorbhreathnú íomhánna',
  noPreview: 'gan réamhamharc',
  largeLabel: (name: string) => `Íomhá ${name}`,
  close: 'Dún (Esc)',
  modeWindow: 'San fhuinneog',
  modeScreen: 'An scáileán iomlán',
  toggleMode: 'Fuinneog nó an scáileán iomlán (F)',
  fit: 'Oiriúnaigh (Z)',
  actual: '100 % (Z)',
  previous: 'An íomhá roimhe seo (←)',
  next: 'An chéad íomhá eile (→)',
  position: (i: number, n: number) => `${formatCount(i)} / ${formatCount(n)}`,
  cannotShow: 'Ní féidir an íomhá seo a thaispeáint.',
  dimensions: (w: number, h: number) => `${formatCount(w)} × ${formatCount(h)}`,
};
