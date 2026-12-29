import { formatCount } from '../../shared/format';
import type { FLAT_EN } from '../../features/flat/flat-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const flat: PartialTranslation<typeof FLAT_EN> = {
  header: (folder: string) => `Flat visning: ${folder}`,
  headerTitle: (root: string) => `Alle filer under ${root} – Mod+B: tilbake til vanlig visning`,
  tabTitle: (path: string) => `Flat visning: ${path}`,
  entries: (n: number) => (n === 1 ? '1 element' : `${formatCount(n)} elementer`),
  listing: 'Lister opp…',
  refreshing: 'Oppdaterer…',
  truncated: (n: number) => `grense ${formatCount(n)} – ufullstendig`,
  cancelled: 'stoppet – ufullstendig',
  showDirs: 'Vis mapper',
  normalView: 'Vanlig visning',
  normalViewTitle: 'Tilbake til vanlig visning (Mod+B)',
  finished: (n: number) => `Flat visning: ${n === 1 ? '1 element' : `${formatCount(n)} elementer`}`,
  finishedTruncated: (n: number) =>
    `Flat visning: ${n === 1 ? '1 element' : `${formatCount(n)} elementer`} – listen er ufullstendig (grense)`,
  pathColumn: 'Bane',
  notHere: 'Flat visning krever en lokal mappe',
};
