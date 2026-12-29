import { formatCount } from '../../shared/format';
import type { FLAT_EN } from '../../features/flat/flat-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the flat view (design 038). */
export const flat: PartialTranslation<typeof FLAT_EN> = {
  header: (folder: string) => `Platt vy: ${folder}`,
  headerTitle: (root: string) => `Alla filer under ${root} – Mod+B: tillbaka till den vanliga vyn`,
  tabTitle: (path: string) => `Platt vy: ${path}`,
  entries: (n: number) => `${formatCount(n)} objekt`,
  listing: 'Läser in…',
  refreshing: 'Uppdaterar…',
  truncated: (n: number) => `gräns ${formatCount(n)} – ofullständig`,
  cancelled: 'stoppad – ofullständig',
  showDirs: 'Visa mappar',
  normalView: 'Vanlig vy',
  normalViewTitle: 'Tillbaka till den vanliga vyn (Mod+B)',
  finished: (n: number) => `Platt vy: ${formatCount(n)} objekt`,
  finishedTruncated: (n: number) =>
    `Platt vy: ${formatCount(n)} objekt – listan är ofullständig (gräns)`,
  pathColumn: 'Sökväg',
  notHere: 'Den platta vyn kräver en lokal mapp',
};
