import { formatCount } from '../../shared/format';
import type { FLAT_EN } from '../../features/flat/flat-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const flat: PartialTranslation<typeof FLAT_EN> = {
  header: (folder: string) => `Egyszintű nézet: ${folder}`,
  headerTitle: (root: string) =>
    `Minden fájl ez alatt a mappa alatt: ${root} – Mod+B: vissza a normál nézethez`,
  tabTitle: (path: string) => `Egyszintű nézet: ${path}`,
  entries: (n: number) => `${formatCount(n)} elem`,
  listing: 'Lista készítése…',
  refreshing: 'Frissítés…',
  truncated: (n: number) => `határ: ${formatCount(n)} – hiányos`,
  cancelled: 'leállítva – hiányos',
  showDirs: 'Mappák megjelenítése',
  normalView: 'Normál nézet',
  normalViewTitle: 'Vissza a normál nézethez (Mod+B)',
  finished: (n: number) => `Egyszintű nézet: ${formatCount(n)} elem`,
  finishedTruncated: (n: number) =>
    `Egyszintű nézet: ${formatCount(n)} elem – a lista hiányos (határ)`,
  pathColumn: 'Útvonal',
  notHere: 'Az egyszintű nézethez helyi mappa szükséges',
};
