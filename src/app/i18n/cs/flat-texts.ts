import { formatCount } from '../../shared/format';
import type { FLAT_EN } from '../../features/flat/flat-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entryWord } from './words';

const counted = (n: number) => `${formatCount(n)} ${entryWord(n)}`;

/** Texty plochého zobrazení. */
export const flat: PartialTranslation<typeof FLAT_EN> = {
  header: (folder: string) => `Ploché zobrazení: ${folder}`,
  headerTitle: (root: string) => `Všechny soubory pod ${root} – Mod+B: zpět do běžného zobrazení`,
  tabTitle: (path: string) => `Ploché zobrazení: ${path}`,
  entries: counted,
  listing: 'Načítání seznamu…',
  refreshing: 'Aktualizace…',
  truncated: (n: number) => `limit ${formatCount(n)} – neúplné`,
  cancelled: 'zastaveno – neúplné',
  showDirs: 'Zobrazit složky',
  normalView: 'Běžné zobrazení',
  normalViewTitle: 'Zpět do běžného zobrazení (Mod+B)',
  finished: (n: number) => `Ploché zobrazení: ${counted(n)}`,
  finishedTruncated: (n: number) => `Ploché zobrazení: ${counted(n)} – seznam je neúplný (limit)`,
  pathColumn: 'Cesta',
  notHere: 'Ploché zobrazení vyžaduje místní složku',
};
