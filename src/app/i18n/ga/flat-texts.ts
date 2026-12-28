import { formatCount } from '../../shared/format';
import type { FLAT_EN } from '../../features/flat/flat-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries } from './words';

export const flat: PartialTranslation<typeof FLAT_EN> = {
  header: (folder: string) => `Amharc cothrom: ${folder}`,
  headerTitle: (root: string) =>
    `Gach comhad faoi bhun ${root} – Mod+B: ar ais go dtí an gnáthamharc`,
  tabTitle: (path: string) => `Amharc cothrom: ${path}`,
  entries: (n: number) => entries(n, formatCount(n)),
  listing: 'Liosta á dhéanamh…',
  refreshing: 'Á nuashonrú…',
  truncated: (n: number) => `teorainn ${formatCount(n)} – neamhiomlán`,
  cancelled: 'stoptha – neamhiomlán',
  showDirs: 'Taispeáin fillteáin',
  normalView: 'Gnáthamharc',
  normalViewTitle: 'Ar ais go dtí an gnáthamharc (Mod+B)',
  finished: (n: number) => `Amharc cothrom: ${entries(n, formatCount(n))}`,
  finishedTruncated: (n: number) =>
    `Amharc cothrom: ${entries(n, formatCount(n))} – liosta neamhiomlán (teorainn)`,
  pathColumn: 'Conair',
  notHere: 'Tá fillteán logánta de dhíth ar an amharc cothrom',
};
