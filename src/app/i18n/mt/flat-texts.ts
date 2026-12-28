import { formatCount } from '../../shared/format';
import type { FLAT_EN } from '../../features/flat/flat-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries } from './words';

export const flat: PartialTranslation<typeof FLAT_EN> = {
  header: (folder: string) => `Dehra ċatta: ${folder}`,
  headerTitle: (root: string) => `Il-fajls kollha taħt ${root} – Mod+B: lura għad-dehra normali`,
  tabTitle: (path: string) => `Dehra ċatta: ${path}`,
  entries: (n: number) => entries(n, formatCount(n)),
  listing: 'Qed isir l-elenku…',
  refreshing: 'Qed jiġi aġġornat…',
  truncated: (n: number) => `limitu ${formatCount(n)} – mhux komplut`,
  cancelled: 'imwaqqaf – mhux komplut',
  showDirs: 'Uri l-folders',
  normalView: 'Dehra normali',
  normalViewTitle: 'Lura għad-dehra normali (Mod+B)',
  finished: (n: number) => `Dehra ċatta: ${entries(n, formatCount(n))}`,
  finishedTruncated: (n: number) =>
    `Dehra ċatta: ${entries(n, formatCount(n))} – lista mhux kompluta (limitu)`,
  pathColumn: 'Mogħdija',
  notHere: 'Id-dehra ċatta teħtieġ folder lokali',
};
