import { formatCount } from '../../shared/format';
import type { FLAT_EN } from '../../features/flat/flat-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const entries = (n: number) => (n === 1 ? 'sarrera 1' : `${formatCount(n)} sarrera`);

export const flat: PartialTranslation<typeof FLAT_EN> = {
  header: (folder: string) => `Ikuspegi laua: ${folder}`,
  headerTitle: (root: string) =>
    `Karpeta honen azpiko fitxategi guztiak: ${root} – Mod+B: itzuli ikuspegi normalera`,
  tabTitle: (path: string) => `Ikuspegi laua: ${path}`,
  entries,
  listing: 'Zerrendatzen…',
  refreshing: 'Eguneratzen…',
  truncated: (n: number) => `muga: ${formatCount(n)} – osatu gabe`,
  cancelled: 'geldituta – osatu gabe',
  showDirs: 'Erakutsi karpetak',
  normalView: 'Ikuspegi normala',
  normalViewTitle: 'Itzuli ikuspegi normalera (Mod+B)',
  finished: (n: number) => `Ikuspegi laua: ${entries(n)}`,
  finishedTruncated: (n: number) => `Ikuspegi laua: ${entries(n)} – zerrenda osatu gabe (muga)`,
  pathColumn: 'Bide-izena',
  notHere: 'Ikuspegi lauak tokiko karpeta bat behar du',
};
