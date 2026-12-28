import { formatCount } from '../../shared/format';
import type { FLAT_EN } from '../../features/flat/flat-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const flat: PartialTranslation<typeof FLAT_EN> = {
  header: (folder: string) => `Flad visning: ${folder}`,
  headerTitle: (root: string) =>
    `Alle filer under ${root} – Mod+B: tilbage til den normale visning`,
  tabTitle: (path: string) => `Flad visning: ${path}`,
  entries: (n: number) => (n === 1 ? '1 element' : `${formatCount(n)} elementer`),
  listing: 'Læser…',
  refreshing: 'Opdaterer…',
  truncated: (n: number) => `grænse ${formatCount(n)} – ufuldstændig`,
  cancelled: 'stoppet – ufuldstændig',
  showDirs: 'Vis mapper',
  normalView: 'Normal visning',
  normalViewTitle: 'Tilbage til den normale visning (Mod+B)',
  finished: (n: number) => `Flad visning: ${n === 1 ? '1 element' : `${formatCount(n)} elementer`}`,
  finishedTruncated: (n: number) =>
    `Flad visning: ${n === 1 ? '1 element' : `${formatCount(n)} elementer`} – listen er ufuldstændig (grænse)`,
  pathColumn: 'Sti',
  notHere: 'Flad visning kræver en lokal mappe',
};
