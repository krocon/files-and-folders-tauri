import { formatCount } from '../../shared/format';
import type { IMAGE_OVERVIEW_EN } from '../../features/imageoverview/image-overview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const images = (n: number) => (n === 1 ? '1 εικόνα' : `${formatCount(n)} εικόνες`);

export const imageOverview: PartialTranslation<typeof IMAGE_OVERVIEW_EN> = {
  region: 'Επισκόπηση εικόνων',
  gridLabel: (folder: string) => `Εικόνες στο ${folder}`,
  back: 'Κλείσιμο',
  backTitle: 'Πίσω στα πλαίσια (Mod+Shift+I ή Esc)',
  tree: 'Δέντρο φακέλων',
  treeTitle: 'Εμφάνιση ή απόκρυψη του δέντρου φακέλων',
  treeLabel: 'Φάκελοι',
  treeResize: 'Πλάτος του δέντρου φακέλων',
  up: 'Γονικός φάκελος',
  subfolders: 'Και οι υποφάκελοι',
  sortLabel: 'Σειρά',
  sorts: {
    name: 'Όνομα',
    date: 'Ημερομηνία',
    size: 'Μέγεθος',
    type: 'Τύπος',
  } as Readonly<Record<string, string>>,
  filter: 'Φίλτρο',
  filterPlaceholder: 'Το όνομα περιέχει…',
  clearFilter: 'Εκκαθάριση του φίλτρου',
  sizeLabel: 'Μέγεθος πλακιδίων',
  smaller: 'Μικρότερα πλακίδια (Mod+-)',
  larger: 'Μεγαλύτερα πλακίδια (Mod+=)',
  count: (shown: number, total: number, size: string) =>
    shown === total ? `${images(total)} (${size})` : `${formatCount(shown)} από ${images(total)}`,
  marked: (n: number, size: string) =>
    `${formatCount(n)} ${n === 1 ? 'επιλεγμένη' : 'επιλεγμένες'} (${size})`,
  focused: (name: string, i: number, n: number, marked: boolean) =>
    `${name}, ${formatCount(i)} από ${formatCount(n)}${marked ? ', επιλεγμένη' : ''}`,
  loading: 'Αναζήτηση εικόνων…',
  empty: 'Δεν υπάρχουν εικόνες σε αυτόν τον φάκελο.',
  emptyRecursive: 'Δεν υπάρχουν εικόνες σε αυτόν τον φάκελο ούτε στους υποφακέλους του.',
  emptyFilter: 'Καμία εικόνα δεν ταιριάζει με το φίλτρο.',
  truncated: (n: number) =>
    n === 1 ? `μόνο η πρώτη ${images(n)} – όριο` : `μόνο οι πρώτες ${images(n)} – όριο`,
  unreadable: (n: number) =>
    n === 1
      ? 'δεν ήταν δυνατή η ανάγνωση 1 φακέλου'
      : `δεν ήταν δυνατή η ανάγνωση ${formatCount(n)} φακέλων`,
  failed: (why: string) => `Ο φάκελος δεν μπορεί να εμφανιστεί: ${why}`,
  notLocal: 'Η επισκόπηση εικόνων λειτουργεί μόνο σε τοπικούς φακέλους.',
  notHere: 'Δεν είναι διαθέσιμο στην επισκόπηση εικόνων',
  noPreview: 'χωρίς προεπισκόπηση',
  largeLabel: (name: string) => `Εικόνα ${name}`,
  close: 'Κλείσιμο (Esc)',
  modeWindow: 'Στο παράθυρο',
  modeScreen: 'Ολόκληρη η οθόνη',
  toggleMode: 'Παράθυρο ή ολόκληρη η οθόνη (F)',
  fit: 'Προσαρμογή (Z)',
  actual: '100 % (Z)',
  previous: 'Προηγούμενη εικόνα (←)',
  next: 'Επόμενη εικόνα (→)',
  position: (i: number, n: number) => `${formatCount(i)} / ${formatCount(n)}`,
  cannotShow: 'Αυτή η εικόνα δεν μπορεί να εμφανιστεί.',
  dimensions: (w: number, h: number) => `${formatCount(w)} × ${formatCount(h)}`,
};
