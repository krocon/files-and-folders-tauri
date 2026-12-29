import { formatCount } from '../../shared/format';
import type { FLAT_EN } from '../../features/flat/flat-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries } from './words';

export const flat: PartialTranslation<typeof FLAT_EN> = {
  header: (folder: string) => `Plakanais skats: ${folder}`,
  headerTitle: (root: string) =>
    `Visi faili mapē ${root} un tās apakšmapēs – Mod+B: atpakaļ uz parasto skatu`,
  tabTitle: (path: string) => `Plakanais skats: ${path}`,
  entries: (n: number) => entries(n, formatCount(n)),
  listing: 'Veido sarakstu…',
  refreshing: 'Atjaunina…',
  truncated: (n: number) => `ierobežojums ${formatCount(n)} – nepilnīgs`,
  cancelled: 'apturēts – nepilnīgs',
  showDirs: 'Rādīt mapes',
  normalView: 'Parastais skats',
  normalViewTitle: 'Atpakaļ uz parasto skatu (Mod+B)',
  finished: (n: number) => `Plakanais skats: ${entries(n, formatCount(n))}`,
  finishedTruncated: (n: number) =>
    `Plakanais skats: ${entries(n, formatCount(n))} – saraksts nepilnīgs (ierobežojums)`,
  pathColumn: 'Ceļš',
  notHere: 'Plakanajam skatam vajadzīga vietēja mape',
};
