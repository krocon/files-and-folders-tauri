import { formatCount } from '../../shared/format';
import { DUP_TEXTS, type DUP_EN } from '../../features/duplicates/duplicates-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { files, groups } from './words';

const copies = (n: number) => `${formatCount(n)} ${n === 1 ? 'αντίγραφο' : 'αντίγραφα'}`;
const copiesGen = (n: number) => `${formatCount(n)} ${n === 1 ? 'αντιγράφου' : 'αντιγράφων'}`;

export const duplicates: PartialTranslation<typeof DUP_EN> = {
  title: 'Εύρεση διπλοτύπων',
  searchIn: 'Αναζήτηση σε',
  markedFolders: (n: number) => (n === 1 ? '1 επιλεγμένος φάκελος' : `${n} επιλεγμένοι φάκελοι`),
  folders: (n: number) => (n === 1 ? `${n} φάκελος` : `${n} φάκελοι`),
  compare: 'Ίδια σημαίνει',
  compareContent: 'ίδιο περιεχόμενο (μέγεθος, μετά SHA-256)',
  compareSize: 'μόνο ίδιο μέγεθος (γρήγορο, απλώς μια ένδειξη)',
  sameName: 'και το ίδιο όνομα',
  minSize: 'Παράβλεψη αρχείων μικρότερων από',
  hidden: 'Κρυφά στοιχεία',
  excludes: 'Εξαίρεση',
  maxFiles: 'Μέγ. αρχεία για σύγκριση',
  find: 'Εύρεση',
  cancel: 'Ακύρωση',
  invalidNumber: 'Πληκτρολογήστε έναν αριθμό.',
  tooLarge: (max: number) => `Το πολύ ${formatCount(max)}.`,
  noFolder: 'Δεν υπάρχει φάκελος για αναζήτηση.',
  // result tab
  header: 'Διπλότυπα',
  summary: (g: number, f: number, redundant: string) =>
    `${groups(g, formatCount(g))}, ${files(f, formatCount(f))}, ${redundant} περιττά`,
  scanning: (n: number) => `σάρωση… ${files(n, formatCount(n))}`,
  hashing: (done: string, total: string) => `σύγκριση περιεχομένων… ${done} από ${total}`,
  keep: 'Διατήρηση:',
  keepNewest: 'νεότερο',
  keepOldest: 'παλαιότερο',
  keepFirst: 'πρώτο',
  keepTitle:
    'Επιλέγει όλα τα αρχεία κάθε ομάδας εκτός από ένα – στη συνέχεια το F8 διαγράφει τα επιλεγμένα (στον κάδο)',
  groupColumn: 'Ομάδα',
  sizeOnlyHeader:
    'μόνο ίδιο μέγεθος – τα περιεχόμενα δεν συγκρίθηκαν, χωρίς βοήθεια για το τι θα διατηρηθεί',
  sizeOnlyDelete:
    'Αυτά τα αρχεία έχουν μόνο ίδιο μέγεθος – τα περιεχόμενά τους δεν συγκρίθηκαν και ίσως διαφέρουν.',
  wholeGroups: (n: number) =>
    n === 1
      ? 'Είναι επιλεγμένα όλα τα αρχεία 1 ομάδας διπλοτύπων – δεν θα μείνει κανένα αντίγραφό της.'
      : `Είναι επιλεγμένα όλα τα αρχεία ${n} ομάδων διπλοτύπων – δεν θα μείνει κανένα αντίγραφό τους.`,
  // design 042: modes, filter, rules
  mode: 'Εύρεση',
  modeExact: 'ακριβή διπλότυπα (ίδιο περιεχόμενο)',
  modeImages: 'παρόμοιες εικόνες',
  modeComics: 'παρόμοια κόμικς (.cbz, .cbr, .cb7)',
  names: 'Μοτίβα ονομάτων αρχείων',
  namesHint: 'π.χ. *.jpg;*.png – κενό = όλα',
  paranoid: 'και σύγκριση byte προς byte (πιο αργό)',
  similarity: 'Ομοιότητα',
  strict: 'αυστηρή',
  loose: 'χαλαρή',
  thresholdValue: (n: number) =>
    n === 1 ? `${n} από 64 bit μπορεί να διαφέρει` : `${n} από 64 bit μπορούν να διαφέρουν`,
  formats: 'JPEG, PNG, GIF, WebP, BMP, TIFF – τα HEIC και AVIF δεν υποστηρίζονται',
  ruleSet: 'Μετά, επιλογή με',
  ruleSetHint: 'μόνο επιλέγει – τίποτα δεν διαγράφεται πριν επιβεβαιώσετε',
  noRules: 'χωρίς κανόνες (καμία επιλογή)',
  builtIn: {
    copyNamesThenOldest: 'Τα αρχεία με όνομα αντιγράφου φεύγουν, αλλιώς μένει το παλαιότερο',
    oldest: 'Διατήρηση του παλαιότερου',
    newest: 'Διατήρηση του νεότερου',
    shortestPath: 'Διατήρηση της συντομότερης διαδρομής',
    resolution: 'Διατήρηση της υψηλότερης ανάλυσης, μετά του μεγαλύτερου αρχείου',
  } as Record<string, string>,
  // result tab
  modeLabel: (mode: string) =>
    mode === 'similarImages'
      ? 'παρόμοιες εικόνες'
      : mode === 'comics'
        ? 'παρόμοια κόμικς'
        : 'ακριβή',
  toDelete: (n: number, bytes: string) =>
    n === 0
      ? 'τίποτα επιλεγμένο'
      : `για διαγραφή ${files(n, formatCount(n))}, ελευθερώνονται ${bytes}`,
  undecided: (n: number) => `${groups(n, formatCount(n))} χωρίς απόφαση`,
  withoutKeep: (n: number) => `${groups(n, formatCount(n))} χωρίς αρχείο που να διατηρείται`,
  imaging: (done: number, total: number) =>
    `ανάγνωση εικόνων… ${formatCount(done)} από ${formatCount(total)}`,
  unsupported: (n: number) =>
    n === 1
      ? `παραλείφθηκε ${formatCount(n)} HEIC/AVIF`
      : `παραλείφθηκαν ${formatCount(n)} HEIC/AVIF`,
  apply: 'Εφαρμογή',
  applyTitle:
    'Επιλογή των αντιγράφων βάσει των τρεχόντων κανόνων (αντικαθιστά την υπάρχουσα επιλογή)',
  rulesButton: 'Κανόνες…',
  deleteButton: 'Διαγραφή…',
  deleteTitle: 'Διαγραφή των επιλεγμένων αντιγράφων – πρώτα επιβεβαιώνετε (F8)',
  ruleSetLabel: 'Σύνολο κανόνων',
  replaceManual: 'Να εφαρμοστούν οι κανόνες και να αντικατασταθεί η δική σας επιλογή αρχείων;',
  // decisions (column and group view)
  decisionColumn: 'Απόφαση',
  decision: {
    keep: 'διατήρηση',
    delete: 'διαγραφή',
    same: 'ίδιο αρχείο',
    spare: 'σκληρός σύνδεσμος',
    undecided: 'χωρίς απόφαση',
  } as Record<string, string>,
  decisionTitle: {
    same: 'Άλλο όνομα (σκληρός σύνδεσμος) ενός αρχείου αυτής της ομάδας – το ίδιο αρχείο, δεν διαγράφεται ποτέ',
    spare:
      'Αυτό το αρχείο έχει και άλλα ονόματα (σκληρούς συνδέσμους) – η διαγραφή του δεν θα ελευθέρωνε χώρο',
    undecided: 'Κανένας κανόνας δεν ξεχώρισε αυτά τα αρχεία – δεν επιλέχθηκε τίποτα',
  } as Record<string, string>,
  reasonManual: 'από εσάς',
  reasonLinks: 'έχει σκληρούς συνδέσμους',
  sameFileNoMark:
    'Το ίδιο αρχείο με ένα άλλο της ομάδας (σκληρός σύνδεσμος) – η διαγραφή του δεν ελευθερώνει χώρο.',
  resolutionColumn: 'Pixel',
  pages: (n: number) => (n === 1 ? '1 σελίδα' : `${formatCount(n)} σελίδες`),
  distance: (n: number) =>
    n === 0 ? 'ίδια εμφάνιση' : n === 1 ? `διαφέρει ${n} bit` : `διαφέρουν ${n} bit`,
  // group view (other side)
  groupOf: (g: number, n: number) => `Ομάδα ${formatCount(g)} από ${formatCount(n)}`,
  groupRegion: 'Αρχεία της ομάδας διπλοτύπων κάτω από τον δρομέα',
  keepThis: 'Διατήρηση αυτού (Enter)',
  noGroup: 'Τοποθετήστε τον δρομέα σε ένα διπλότυπο για να δείτε εδώ την ομάδα του.',
  // rules
  rule: {
    oldest: 'παλαιότερο αρχείο (τροποποίηση)',
    newest: 'νεότερο αρχείο (τροποποίηση)',
    shortestName: 'συντομότερο όνομα',
    longestName: 'μεγαλύτερο όνομα',
    shortestPath: 'συντομότερη διαδρομή',
    longestPath: 'μεγαλύτερη διαδρομή',
    pathPattern: 'η διαδρομή ταιριάζει με μοτίβο',
    inFolder: 'βρίσκεται σε φάκελο',
    noCopySuffix: 'όνομα χωρίς «copy» (Kopie, copy, (1) …)',
    largerResolution: 'υψηλότερη ανάλυση',
    largerFile: 'μεγαλύτερο αρχείο',
    firstFound: 'βρέθηκε πρώτο',
  } as Record<string, string>,
  ruleShort: {
    oldest: 'παλαιότερο',
    newest: 'νεότερο',
    shortestName: 'συντομότερο όνομα',
    longestName: 'μεγαλύτερο όνομα',
    shortestPath: 'συντομότερη διαδρομή',
    longestPath: 'μεγαλύτερη διαδρομή',
    pathPattern: 'μοτίβο',
    inFolder: 'φάκελος',
    noCopySuffix: 'όχι όνομα αντιγράφου',
    largerResolution: 'ανάλυση',
    largerFile: 'μεγαλύτερο αρχείο',
    firstFound: 'βρέθηκε πρώτο',
  } as Record<string, string>,
  preferKeep: 'διατήρηση αυτών',
  preferDelete: 'διαγραφή αυτών',
  glob: 'Glob',
  regex: 'Κανονική έκφραση',
  caseSensitive: 'Διάκριση πεζών-κεφαλαίων',
  pattern: 'Μοτίβο',
  folder: 'Φάκελος',
  folderFromOther: 'Φάκελος της άλλης πλευράς',
  ruleErrors: {
    emptyPattern: 'Κανόνας {n}: πληκτρολογήστε ένα μοτίβο.',
    badRegex: 'Κανόνας {n}: η κανονική έκφραση δεν είναι έγκυρη.',
    noFolder: 'Κανόνας {n}: επιλέξτε έναν φάκελο.',
  } as Record<string, string>,
  ruleError: (reason: string, n: number) =>
    (DUP_TEXTS.ruleErrors[reason] ?? 'Ο κανόνας {n} δεν είναι έγκυρος.').replace('{n}', String(n)),
  // rules dialog
  rulesTitle: 'Ποιο αρχείο μένει;',
  rulesIntro:
    'Οι κανόνες εφαρμόζονται με τη σειρά. Αποφασίζει ο πρώτος που ξεχωρίζει τα αρχεία μιας ομάδας, οι επόμενοι λύνουν τις ισοπαλίες. Αν δεν τα ξεχωρίσει κανένας, στην ομάδα δεν επιλέγεται τίποτα.',
  addRule: 'Προσθήκη κανόνα',
  removeRule: 'Αφαίρεση',
  moveUp: 'Επάνω',
  moveDown: 'Κάτω',
  rulesPreview: (decided: number, undecided: number) =>
    `${groups(decided, formatCount(decided))} με απόφαση, ${formatCount(undecided)} χωρίς`,
  presetName: 'Αποθήκευση ως',
  save: 'Αποθήκευση',
  deletePreset: 'Διαγραφή συνόλου',
  applyAndClose: 'Εφαρμογή',
  close: 'Κλείσιμο',
  rulesList: 'Κανόνες',
  // delete confirmation
  dedupeTitle: 'Διαγραφή διπλοτύπων',
  dedupeSummary: (n: number, g: number, bytes: string) =>
    `${copies(n)} από ${groups(g, formatCount(g))} · ελευθερώνονται ${bytes}`,
  dedupeSkipped: (undecided: number, withoutKeep: number) =>
    [
      undecided > 0 ? DUP_TEXTS.undecided(undecided) : '',
      withoutKeep > 0
        ? `${DUP_TEXTS.withoutKeep(withoutKeep)} – από αυτές δεν διαγράφεται τίποτα`
        : '',
    ]
      .filter((s) => s !== '')
      .join(' · '),
  action: 'Τι θα γίνει με τα αντίγραφα',
  actionTrash: 'Στον κάδο',
  actionPermanent: 'Οριστική διαγραφή',
  actionMove: 'Μετακίνηση σε φάκελο',
  moveTarget: (path: string) => `Σε: ${path}`,
  noMoveTarget: 'Η άλλη πλευρά δεν εμφανίζει φάκελο.',
  verifyContent: 'Ακριβώς πριν, κάθε αντίγραφο συγκρίνεται byte προς byte με το αρχείο που μένει.',
  verifyUnchanged:
    'Ακριβώς πριν, ελέγχεται ότι κανένα αρχείο δεν άλλαξε μετά την αναζήτηση. Παρόμοια αρχεία δεν σημαίνει ίδια – δείτε τις εικόνες.',
  groupsTitle: 'Ομάδες',
  groupPage: (from: number, to: number, n: number) => `${from}–${to} από ${n}`,
  previous: 'Προηγούμενες',
  next: 'Επόμενες',
  stays: 'μένει',
  goes: 'φεύγει',
  confirm: (n: number) => `Διαγραφή ${copiesGen(n)}`,
  confirmMove: (n: number) => `Μετακίνηση ${copiesGen(n)}`,
  confirmPermanent: 'Σίγουρα οριστική διαγραφή;',
  nothingMarked: 'Δεν έχουν επιλεγεί αντίγραφα – εφαρμόστε κανόνες ή επιλέξτε πρώτα αντίγραφα.',
  dedupeFinished: (title: string, n: number) =>
    `${title}: ${files(n, formatCount(n))} ${n === 1 ? 'έμεινε ανέπαφο' : 'έμειναν ανέπαφα'} – δείτε τις Εργασίες.`,
};
