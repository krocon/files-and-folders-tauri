import { formatCount } from '../../shared/format';
import type { FLAT_EN } from '../../features/flat/flat-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const entries = (n: number) => (n === 1 ? '1 element' : `${formatCount(n)} elemente`);

export const flat: PartialTranslation<typeof FLAT_EN> = {
  header: (folder: string) => `Pamja e sheshtë: ${folder}`,
  headerTitle: (root: string) => `Të gjithë skedarët nën ${root} – Mod+B: kthehu në pamjen normale`,
  tabTitle: (path: string) => `Pamja e sheshtë: ${path}`,
  entries: (n: number) => entries(n),
  listing: 'Po renditet…',
  refreshing: 'Po përditësohet…',
  truncated: (n: number) => `kufiri ${formatCount(n)} – e paplotë`,
  cancelled: 'u ndal – e paplotë',
  showDirs: 'Shfaq dosjet',
  normalView: 'Pamja normale',
  normalViewTitle: 'Kthehu në pamjen normale (Mod+B)',
  finished: (n: number) => `Pamja e sheshtë: ${entries(n)}`,
  finishedTruncated: (n: number) =>
    `Pamja e sheshtë: ${entries(n)} – lista është e paplotë (kufiri)`,
  pathColumn: 'Shtegu',
  notHere: 'Pamja e sheshtë kërkon një dosje lokale',
};
