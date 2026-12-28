import { formatCount } from '../../shared/format';
import type { IMAGE_OVERVIEW_EN } from '../../features/imageoverview/image-overview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { folders, form, markedF } from './words';

const images = (n: number) =>
  `${formatCount(n)} ${form(n, { one: 'ddelwedd', two: 'ddelwedd', other: 'delwedd' })}`;

export const imageOverview: PartialTranslation<typeof IMAGE_OVERVIEW_EN> = {
  region: 'Trosolwg delweddau',
  gridLabel: (folder: string) => `Delweddau yn ${folder}`,
  back: 'Cau',
  backTitle: 'Yn ôl i’r paneli (Mod+Shift+I neu Esc)',
  tree: 'Coeden ffolderi',
  treeTitle: 'Dangos neu guddio’r goeden ffolderi',
  treeLabel: 'Ffolderi',
  treeResize: 'Lled y goeden ffolderi',
  up: 'Ffolder uwch',
  subfolders: 'Cynnwys is-ffolderi',
  sortLabel: 'Trefn',
  sorts: { name: 'Enw', date: 'Dyddiad', size: 'Maint', type: 'Math' } as Readonly<
    Record<string, string>
  >,
  filter: 'Hidlydd',
  filterPlaceholder: 'Enw’n cynnwys…',
  clearFilter: 'Clirio’r hidlydd',
  sizeLabel: 'Maint y teils',
  smaller: 'Teils llai (Mod+-)',
  larger: 'Teils mwy (Mod+=)',
  count: (shown: number, total: number, size: string) =>
    shown === total ? `${images(total)} (${size})` : `${formatCount(shown)} o ${images(total)}`,
  marked: (n: number, size: string) => `${formatCount(n)} ${markedF(n)} (${size})`,
  focused: (name: string, i: number, n: number, marked: boolean) =>
    `${name}, ${formatCount(i)} o ${formatCount(n)}${marked ? ', wedi’i marcio' : ''}`,
  loading: 'Yn chwilio am ddelweddau…',
  empty: 'Dim delweddau yn y ffolder hon.',
  emptyRecursive: 'Dim delweddau yn y ffolder hon nac oddi tani.',
  emptyFilter: 'Nid oes delwedd yn cyfateb i’r hidlydd.',
  truncated: (n: number) => `dim ond ${images(n)} o’r dechrau – terfyn`,
  unreadable: (n: number) => `Methwyd darllen ${folders(formatCount(n))}`,
  failed: (why: string) => `Nid oes modd dangos y ffolder: ${why}`,
  notLocal: 'Dim ond ar ffolderi lleol y mae’r trosolwg delweddau yn gweithio.',
  notHere: 'Ddim ar gael yn y trosolwg delweddau',
  noPreview: 'dim rhagolwg',
  largeLabel: (name: string) => `Delwedd ${name}`,
  close: 'Cau (Esc)',
  modeWindow: 'Yn y ffenestr',
  modeScreen: 'Sgrin gyfan',
  toggleMode: 'Ffenestr neu sgrin gyfan (F)',
  fit: 'Ffitio (Z)',
  actual: '100 % (Z)',
  previous: 'Delwedd flaenorol (←)',
  next: 'Delwedd nesaf (→)',
  position: (i: number, n: number) => `${formatCount(i)} / ${formatCount(n)}`,
  cannotShow: 'Nid oes modd dangos y ddelwedd hon.',
  dimensions: (w: number, h: number) => `${formatCount(w)} × ${formatCount(h)}`,
};
