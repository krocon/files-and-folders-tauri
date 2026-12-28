import { formatCount } from '../../shared/format';
import type { IMAGE_OVERVIEW_EN } from '../../features/imageoverview/image-overview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, folders } from './words';

const imagesOf = counted('immaġni', 'immaġnijiet');
const images = (n: number) => imagesOf(n, formatCount(n));

export const imageOverview: PartialTranslation<typeof IMAGE_OVERVIEW_EN> = {
  region: 'Ħarsa ġenerali tal-immaġnijiet',
  gridLabel: (folder: string) => `Immaġnijiet fi ${folder}`,
  back: 'Agħlaq',
  backTitle: 'Lura għall-pannelli (Mod+Shift+I jew Esc)',
  tree: 'Siġra tal-folders',
  treeTitle: 'Uri jew aħbi s-siġra tal-folders',
  treeLabel: 'Folders',
  treeResize: 'Wisa’ tas-siġra tal-folders',
  up: 'Folder ta’ fuq',
  subfolders: 'Inkludi s-subfolders',
  sortLabel: 'Ordni',
  sorts: { name: 'Isem', date: 'Data', size: 'Daqs', type: 'Tip' } as Readonly<
    Record<string, string>
  >,
  filter: 'Filtru',
  filterPlaceholder: 'L-isem fih…',
  clearFilter: 'Neħħi l-filtru',
  sizeLabel: 'Daqs tal-madum',
  smaller: 'Madum iżgħar (Mod+-)',
  larger: 'Madum akbar (Mod+=)',
  count: (shown: number, total: number, size: string) =>
    shown === total ? `${images(total)} (${size})` : `${formatCount(shown)} minn ${images(total)}`,
  marked: (n: number, size: string) =>
    `${formatCount(n)} ${n === 1 ? 'immarkata' : 'immarkati'} (${size})`,
  focused: (name: string, i: number, n: number, marked: boolean) =>
    `${name}, ${formatCount(i)} minn ${formatCount(n)}${marked ? ', immarkata' : ''}`,
  loading: 'Qed ifittex immaġnijiet…',
  empty: 'M’hemmx immaġnijiet f’dan il-folder.',
  emptyRecursive: 'M’hemmx immaġnijiet f’dan il-folder jew taħtu.',
  emptyFilter: 'L-ebda immaġni ma taqbel mal-filtru.',
  truncated: (n: number) => `l-ewwel ${images(n)} biss – limitu`,
  unreadable: (n: number) =>
    n === 1 ? '1 folder ma setax jinqara' : `${folders(n, formatCount(n))} ma setgħux jinqraw`,
  failed: (why: string) => `Il-folder ma jistax jintwera: ${why}`,
  notLocal: 'Il-ħarsa ġenerali tal-immaġnijiet taħdem biss fuq folders lokali.',
  notHere: 'Mhux disponibbli fil-ħarsa ġenerali tal-immaġnijiet',
  noPreview: 'l-ebda dehra proviżorja',
  largeLabel: (name: string) => `Immaġni ${name}`,
  close: 'Agħlaq (Esc)',
  modeWindow: 'Fit-tieqa',
  modeScreen: 'Skrin sħiħ',
  toggleMode: 'Tieqa jew skrin sħiħ (F)',
  fit: 'Addatta (Z)',
  actual: '100 % (Z)',
  previous: 'Immaġni preċedenti (←)',
  next: 'Immaġni li jmiss (→)',
  position: (i: number, n: number) => `${formatCount(i)} / ${formatCount(n)}`,
  cannotShow: 'Din l-immaġni ma tistax tintwera.',
  dimensions: (w: number, h: number) => `${formatCount(w)} × ${formatCount(h)}`,
};
