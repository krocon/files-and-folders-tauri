import { formatCount } from '../../shared/format';
import type { FLAT_EN } from '../../features/flat/flat-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entryWord } from './words';

const entries = (n: number) => `${formatCount(n)} ${entryWord(n)}`;

export const flat: PartialTranslation<typeof FLAT_EN> = {
  header: (folder: string) => `Golwg fflat: ${folder}`,
  headerTitle: (root: string) => `Pob ffeil o dan ${root} – Mod+B: yn ôl i’r olwg arferol`,
  tabTitle: (path: string) => `Golwg fflat: ${path}`,
  entries: (n: number) => entries(n),
  listing: 'Yn rhestru…',
  refreshing: 'Yn diweddaru…',
  truncated: (n: number) => `terfyn ${formatCount(n)} – anghyflawn`,
  cancelled: 'wedi’i stopio – anghyflawn',
  showDirs: 'Dangos ffolderi',
  normalView: 'Golwg arferol',
  normalViewTitle: 'Yn ôl i’r olwg arferol (Mod+B)',
  finished: (n: number) => `Golwg fflat: ${entries(n)}`,
  finishedTruncated: (n: number) => `Golwg fflat: ${entries(n)} – rhestr anghyflawn (terfyn)`,
  pathColumn: 'Llwybr',
  notHere: 'Mae angen ffolder leol ar yr olwg fflat',
};
