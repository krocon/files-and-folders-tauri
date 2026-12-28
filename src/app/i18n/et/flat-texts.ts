import { formatCount } from '../../shared/format';
import type { FLAT_EN } from '../../features/flat/flat-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const entries = (n: number) => (n === 1 ? '1 kirje' : `${formatCount(n)} kirjet`);

export const flat: PartialTranslation<typeof FLAT_EN> = {
  header: (folder: string) => `Lame vaade: ${folder}`,
  headerTitle: (root: string) =>
    `Kõik failid kaustas ${root} ja selle alamkaustades – Mod+B: tagasi tavavaatesse`,
  tabTitle: (path: string) => `Lame vaade: ${path}`,
  entries,
  listing: 'Loendi koostamine…',
  refreshing: 'Värskendamine…',
  truncated: (n: number) => `piirang ${formatCount(n)} – poolik`,
  cancelled: 'katkestatud – poolik',
  showDirs: 'Näita kaustu',
  normalView: 'Tavavaade',
  normalViewTitle: 'Tagasi tavavaatesse (Mod+B)',
  finished: (n: number) => `Lame vaade: ${entries(n)}`,
  finishedTruncated: (n: number) => `Lame vaade: ${entries(n)} – loend on poolik (piirang)`,
  pathColumn: 'Tee',
  notHere: 'Lame vaade vajab kohalikku kausta',
};
