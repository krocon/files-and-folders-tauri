import { formatCount } from '../../shared/format';
import type { USAGE_EN } from '../../features/diskusage/disk-usage-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirs, entries, files } from './words';

export const diskUsage: PartialTranslation<typeof USAGE_EN> = {
  header: 'Χρήση δίσκου',
  tabLabel: (name: string) => `Χρήση δίσκου: ${name}`,
  chartTabLabel: (name: string) => `Γράφημα: ${name}`,
  showChart: 'Γράφημα',
  showChartTitle: 'Εμφανίζει τους δακτυλίους ή τα πλακίδια και το καλάθι σε δική τους καρτέλα',
  chartGone: 'Αυτή η σάρωση δεν βρίσκεται πλέον στη μνήμη – ξεκινήστε ξανά τη Χρήση δίσκου.',
  noChartTab:
    'Δεν υπάρχει χώρος για την καρτέλα γραφήματος στην άλλη πλευρά – κλείστε εκεί μια καρτέλα.',
  selection: 'Επιλογή',
  headerTitle: 'Χρήση δίσκου – το Enter ανοίγει φάκελο, το Backspace πηγαίνει επάνω, το F8 αφαιρεί',
  objects: (n: number) => `${formatCount(n)} ${n === 1 ? 'αντικείμενο' : 'αντικείμενα'}`,
  scanning: (n: number, size: string) => `σάρωση… ${entries(n, formatCount(n))}, ${size}`,
  scanned: (n: number, seconds: string) => `${entries(n, formatCount(n))} σε ${seconds} δευτ.`,
  asOf: (time: string) => `κατάσταση στις ${time}`,
  incomplete: 'ελλιπής (διακόπηκε)',
  unreadable: (n: number) => (n === 1 ? '1 δεν διαβάζεται' : `${formatCount(n)} δεν διαβάζονται`),
  simplified: 'απλοποιημένη (πάρα πολλά στοιχεία)',
  stop: 'Διακοπή',
  rescan: 'Νέα σάρωση',
  rescanTitle: 'Σαρώνει ξανά τον φάκελο που εμφανίζεται (Ctrl/⌘+R)',
  everything: 'Όλα',
  largest: 'Μεγαλύτερα αρχεία',
  smallFiles: (n: number) =>
    n === 1 ? '1 μικρότερο αρχείο' : `${formatCount(n)} μικρότερα αρχεία`,
  rest: (n: number) => (n === 1 ? '1 μικρότερο στοιχείο' : `${formatCount(n)} μικρότερα στοιχεία`),
  shareColumn: 'Ποσοστό',
  itemsColumn: 'Αντικείμενα',
  // chart
  chartLabel: 'Γράφημα',
  sunburst: 'Δακτύλιοι',
  treemap: 'Πλακίδια',
  chartAria: (name: string, parts: string) => `Χρήση δίσκου του ${name}: ${parts}`,
  up: 'Ένα επίπεδο επάνω',
  tipSize: (allocated: string, logical: string) => `${allocated} στον δίσκο · μέγεθος ${logical}`,
  tipShare: (pct: string) => `${pct} του φακέλου που εμφανίζεται`,
  tipObjects: (f: number, d: number) => `${files(f, formatCount(f))}, ${dirs(d, formatCount(d))}`,
  mountNote: 'άλλη μονάδα – δεν σαρώθηκε',
  unreadableNote: 'δεν ήταν δυνατή η ανάγνωση',
  // basket
  basketTitle: 'Επιλεγμένα για αφαίρεση',
  basketEmpty:
    'Επιλέξτε στοιχεία με το Διάστημα ή το Insert – από όλους τους φακέλους – για να τα συγκεντρώσετε εδώ.',
  basketSum: (n: number, size: string) => `${entries(n, formatCount(n))} · ${size}`,
  remove: 'Αφαίρεση…',
  basketRemoving: (n: number) => (n === 1 ? '1 αφαιρείται' : `${formatCount(n)} αφαιρούνται`),
  removeTitle: 'Μετακινεί τα επιλεγμένα στοιχεία στον κάδο (F8, το Shift+F8 διαγράφει οριστικά)',
  clear: 'Αποεπιλογή όλων',
  unmark: (name: string) => `Αποεπιλογή: ${name}`,
  inMarkedFolder: 'σε επιλεγμένο φάκελο',
  // volume
  volumeUsed: 'σαρώθηκαν',
  volumeUncounted: 'δεν μετρήθηκαν',
  volumeFree: 'ελεύθερα',
  volumeTitle: (scanned: string, uncounted: string, free: string, total: string) =>
    `${scanned} σαρώθηκαν · ${uncounted} δεν μετρήθηκαν (χωρίς πρόσβαση, στιγμιότυπα, σύστημα) · ${free} ελεύθερα από ${total}`,
  // messages
  noFolder: 'Επιλέξτε φακέλους ή τοποθετήστε τον δρομέα σε έναν φάκελο.',
  filesIgnored: 'Τα επιλεγμένα αρχεία παραλείπονται – σαρώνονται μόνο φάκελοι.',
  notInArchive: 'Η χρήση δίσκου λειτουργεί σε πραγματικούς φακέλους, όχι μέσα σε αρχειοθήκη.',
  notInResult: 'Όχι σε καρτέλα αποτελεσμάτων – ανοίξτε πρώτα έναν φάκελο.',
  notHere: 'Όχι στην προβολή χρήσης δίσκου.',
  network: 'Μονάδα δικτύου – η σάρωση ίσως διαρκέσει λίγο.',
  tooManyTabs: 'Πάρα πολλές καρτέλες – κλείστε πρώτα μία.',
  mountNotScanned: 'Αυτή είναι άλλη μονάδα – δεν σαρώθηκε. Σαρώστε την χωριστά.',
  unreadableFolder: 'Δεν ήταν δυνατή η ανάγνωση αυτού του φακέλου.',
  scanAge: (minutes: number) =>
    minutes < 1
      ? 'Η σάρωση έγινε πριν από λιγότερο από ένα λεπτό.'
      : `Η σάρωση έγινε πριν από ${formatCount(minutes)} ${minutes === 1 ? 'λεπτό' : 'λεπτά'} – οι φάκελοι ίσως έχουν αλλάξει από τότε.`,
  cancelled: 'Η σάρωση διακόπηκε πριν ξεκινήσει.',
};
