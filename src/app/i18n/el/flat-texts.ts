import { formatCount } from '../../shared/format';
import type { FLAT_EN } from '../../features/flat/flat-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries } from './words';

export const flat: PartialTranslation<typeof FLAT_EN> = {
  header: (folder: string) => `Επίπεδη προβολή: ${folder}`,
  headerTitle: (root: string) =>
    `Όλα τα αρχεία κάτω από ${root} – Mod+B: πίσω στην κανονική προβολή`,
  tabTitle: (path: string) => `Επίπεδη προβολή: ${path}`,
  entries: (n: number) => entries(n, formatCount(n)),
  listing: 'Ανάγνωση…',
  refreshing: 'Ενημέρωση…',
  truncated: (n: number) => `όριο ${formatCount(n)} – ελλιπής`,
  cancelled: 'διακόπηκε – ελλιπής',
  showDirs: 'Εμφάνιση φακέλων',
  normalView: 'Κανονική προβολή',
  normalViewTitle: 'Πίσω στην κανονική προβολή (Mod+B)',
  finished: (n: number) => `Επίπεδη προβολή: ${entries(n, formatCount(n))}`,
  finishedTruncated: (n: number) =>
    `Επίπεδη προβολή: ${entries(n, formatCount(n))} – ελλιπής λίστα (όριο)`,
  pathColumn: 'Διαδρομή',
  notHere: 'Η επίπεδη προβολή χρειάζεται τοπικό φάκελο',
};
