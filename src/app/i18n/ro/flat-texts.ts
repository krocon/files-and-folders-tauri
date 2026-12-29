import { formatCount } from '../../shared/format';
import type { FLAT_EN } from '../../features/flat/flat-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries } from './words';

export const flat: PartialTranslation<typeof FLAT_EN> = {
  header: (folder: string) => `Vizualizare aplatizată: ${folder}`,
  headerTitle: (root: string) =>
    `Toate fișierele de sub ${root} – Mod+B: înapoi la vizualizarea normală`,
  tabTitle: (path: string) => `Vizualizare aplatizată: ${path}`,
  entries: (n: number) => entries(n, formatCount(n)),
  listing: 'Se listează…',
  refreshing: 'Se actualizează…',
  truncated: (n: number) => `limită ${formatCount(n)} – incomplet`,
  cancelled: 'oprit – incomplet',
  showDirs: 'Afișează dosarele',
  normalView: 'Vizualizare normală',
  normalViewTitle: 'Înapoi la vizualizarea normală (Mod+B)',
  finished: (n: number) => `Vizualizare aplatizată: ${entries(n, formatCount(n))}`,
  finishedTruncated: (n: number) =>
    `Vizualizare aplatizată: ${entries(n, formatCount(n))} – listă incompletă (limită)`,
  pathColumn: 'Cale',
  notHere: 'Vizualizarea aplatizată are nevoie de un dosar local',
};
