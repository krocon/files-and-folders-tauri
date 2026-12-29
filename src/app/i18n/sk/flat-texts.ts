import { formatCount } from '../../shared/format';
import type { FLAT_EN } from '../../features/flat/flat-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entryWord } from './words';

const count = (n: number) => `${formatCount(n)} ${entryWord(n)}`;

/** Texts of the flat view (design 038). */
export const flat: PartialTranslation<typeof FLAT_EN> = {
  header: (folder: string) => `Ploché zobrazenie: ${folder}`,
  headerTitle: (root: string) =>
    `Všetky súbory pod priečinkom ${root} – Mod+B: späť na normálne zobrazenie`,
  tabTitle: (path: string) => `Ploché zobrazenie: ${path}`,
  entries: (n: number) => count(n),
  listing: 'Načítava sa zoznam…',
  refreshing: 'Aktualizuje sa…',
  truncated: (n: number) => `limit ${formatCount(n)} – neúplné`,
  cancelled: 'zastavené – neúplné',
  showDirs: 'Zobraziť priečinky',
  normalView: 'Normálne zobrazenie',
  normalViewTitle: 'Späť na normálne zobrazenie (Mod+B)',
  finished: (n: number) => `Ploché zobrazenie: ${count(n)}`,
  finishedTruncated: (n: number) => `Ploché zobrazenie: ${count(n)} – zoznam je neúplný (limit)`,
  pathColumn: 'Cesta',
  notHere: 'Ploché zobrazenie vyžaduje lokálny priečinok',
};
