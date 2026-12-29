import { formatCount } from '../../shared/format';
import type { FLAT_EN } from '../../features/flat/flat-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const flat: PartialTranslation<typeof FLAT_EN> = {
  header: (folder: string) => `Platte weergave: ${folder}`,
  headerTitle: (root: string) =>
    `Alle bestanden onder ${root} – Mod+B: terug naar de normale weergave`,
  tabTitle: (path: string) => `Platte weergave: ${path}`,
  entries: (n: number) => (n === 1 ? '1 item' : `${formatCount(n)} items`),
  listing: 'Inlezen…',
  refreshing: 'Bijwerken…',
  truncated: (n: number) => `limiet ${formatCount(n)} – onvolledig`,
  cancelled: 'gestopt – onvolledig',
  showDirs: 'Mappen tonen',
  normalView: 'Normale weergave',
  normalViewTitle: 'Terug naar de normale weergave (Mod+B)',
  finished: (n: number) => `Platte weergave: ${n === 1 ? '1 item' : `${formatCount(n)} items`}`,
  finishedTruncated: (n: number) =>
    `Platte weergave: ${n === 1 ? '1 item' : `${formatCount(n)} items`} – lijst onvolledig (limiet)`,
  pathColumn: 'Pad',
  notHere: 'De platte weergave heeft een lokale map nodig',
};
