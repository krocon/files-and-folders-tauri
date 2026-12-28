import { formatCount } from '../../shared/format';
import type { FLAT_EN } from '../../features/flat/flat-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries } from './words';

export const flat: PartialTranslation<typeof FLAT_EN> = {
  header: (folder) => `Ploski pogled: ${folder}`,
  headerTitle: (root) => `Vse datoteke pod ${root} – Mod+B: nazaj na običajni pogled`,
  tabTitle: (path) => `Ploski pogled: ${path}`,
  entries: (n) => entries(n, formatCount(n)),
  listing: 'Branje map…',
  refreshing: 'Posodabljanje…',
  truncated: (n) => `omejitev ${formatCount(n)} – nepopolno`,
  cancelled: 'ustavljeno – nepopolno',
  showDirs: 'Pokaži mape',
  normalView: 'Običajni pogled',
  normalViewTitle: 'Nazaj na običajni pogled (Mod+B)',
  finished: (n) => `Ploski pogled: ${entries(n, formatCount(n))}`,
  finishedTruncated: (n) =>
    `Ploski pogled: ${entries(n, formatCount(n))} – seznam ni popoln (omejitev)`,
  pathColumn: 'Pot',
  notHere: 'Ploski pogled potrebuje lokalno mapo',
};
