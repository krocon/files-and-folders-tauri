import { formatCount } from '../../shared/format';
import type { FLAT_EN } from '../../features/flat/flat-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the flat view (design 038). */
export const flat: PartialTranslation<typeof FLAT_EN> = {
  header: (folder: string) => `Flaach Usiicht: ${folder}`,
  headerTitle: (root: string) =>
    `All Fichieren ënnert ${root} – Mod+B: zeréck an déi normal Usiicht`,
  tabTitle: (path: string) => `Flaach Usiicht: ${path}`,
  entries: (n: number) => (n === 1 ? '1 Element' : `${formatCount(n)} Elementer`),
  listing: 'Gëtt opgelëscht…',
  refreshing: 'Gëtt aktualiséiert…',
  truncated: (n: number) => `Limitt ${formatCount(n)} – net komplett`,
  cancelled: 'gestoppt – net komplett',
  showDirs: 'Dossiere weisen',
  normalView: 'Normal Usiicht',
  normalViewTitle: 'Zeréck an déi normal Usiicht (Mod+B)',
  finished: (n: number) =>
    `Flaach Usiicht: ${n === 1 ? '1 Element' : `${formatCount(n)} Elementer`}`,
  finishedTruncated: (n: number) =>
    `Flaach Usiicht: ${n === 1 ? '1 Element' : `${formatCount(n)} Elementer`} – Lëscht net komplett (Limitt)`,
  pathColumn: 'Pad',
  notHere: 'Déi flaach Usiicht brauch e lokalen Dossier',
};
