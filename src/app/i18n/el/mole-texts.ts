import type { MOLE_EN } from '../../features/mole/mole-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** What Mole itself prints (areas, notes, sizes) stays as Mole wrote it – English. */
export const mole: PartialTranslation<typeof MOLE_EN> = {
  title: 'Καθαρισμός του Mac (Mole)',
  checking: 'Αναζήτηση του Mole…',
  unsupported: 'Το Mole είναι διαθέσιμο μόνο για macOS.',
  missing: 'Το Mole δεν είναι εγκατεστημένο.',
  installInfo:
    'Το Mole είναι ένα δωρεάν πρόγραμμα καθαρισμού για το Mac (GPL-3.0, από τον tw93). Το Files and Folders μπορεί να το εγκαταστήσει με το Homebrew από το homebrew-core. Δεν περιλαμβάνει το Mole και δεν το ενημερώνει – οι ενημερώσεις γίνονται από το Homebrew.',
  noBrew:
    'Το Homebrew δεν βρέθηκε, οπότε το Mole δεν μπορεί να εγκατασταθεί από εδώ. Εγκαταστήστε πρώτα το Homebrew ή εκτελέστε αυτό σε ένα τερματικό:',
  install: 'Εγκατάσταση με Homebrew',
  homepage: 'Άνοιγμα σελίδας του έργου',
  copyCommand: 'Αντιγραφή εντολής',
  installing: 'Εγκατάσταση του Mole με το Homebrew…',
  tooOld: (version: string | null) =>
    version
      ? `Το Mole ${version} είναι πολύ παλιό – το Files and Folders χρειάζεται 1.53.0 ή νεότερη έκδοση. Ενημερώστε το σε ένα τερματικό:`
      : 'Αυτό το Mole δεν δηλώνει την έκδοσή του – το Files and Folders χρειάζεται 1.53.0 ή νεότερη έκδοση. Ενημερώστε το σε ένα τερματικό:',
  scanning:
    'Βήμα 1 από 2 – προεπισκόπηση. Το Mole εξετάζει τι θα μπορούσε να καθαριστεί, δεν διαγράφεται ακόμη τίποτα.',
  stepsLabel: 'Περιοχές που εξέτασε το Mole',
  stepDone: 'έγινε',
  stepRunning: 'σε εξέλιξη',
  starting: 'Εκκίνηση…',
  idle: 'Δεν υπάρχει ακόμη προεπισκόπηση.',
  makePreview: 'Δημιουργία προεπισκόπησης',
  refresh: 'Ανανέωση προεπισκόπησης',
  version: (version: string) => `Mole ${version}`,
  colSection: 'Περιοχή',
  colPath: 'Διαδρομή',
  colSize: 'Μέγεθος',
  tableLabel: 'Τι θα αφαιρούσε το Mole',
  trashEntries: (n: number) => (n === 1 ? '(1 στοιχείο)' : `(${n} στοιχεία)`),
  notesTitle: 'Επίσης, χωρίς διαδρομή',
  systemSkipped: 'Οι κρυφές μνήμες του συστήματος μένουν ανέπαφες (χρειάζονται sudo).',
  summary: (space: string, items: number) =>
    `Δυνατά: ${space} · ${items} ${items === 1 ? 'στοιχείο' : 'στοιχεία'}`,
  protectedCount: (n: number) =>
    n === 1 ? '1 μοτίβο προστατεύεται' : `${n} μοτίβα προστατεύονται`,
  showWhitelist: 'Εμφάνιση λίστας εξαιρέσεων',
  notRecognised:
    'Το Files and Folders δεν αναγνώρισε τη μορφή αυτής της προεπισκόπησης. Αυτό είναι το κείμενο του ίδιου του Mole:',
  adminSession:
    'Το Mole ίσως έχει πρόσβαση διαχειριστή σε αυτό το Mac (sudo χωρίς κωδικό πρόσβασης). Τότε θα καθάριζε και κρυφές μνήμες του συστήματος – το Files and Folders δεν το κάνει αυτό. Εκτελέστε αντί γι’ αυτό σε ένα τερματικό:',
  reveal: 'Εμφάνιση στο πλαίσιο',
  protect: 'Προστασία',
  protectHint:
    'Η «Προστασία» προσθέτει τη διαδρομή στη λίστα εξαιρέσεων (whitelist) του Mole. Το Mole ίσως διατηρήσει τότε περισσότερα από αυτό το ένα στοιχείο (τους φακέλους πάνω από αυτό).',
  clean: 'Καθαρισμός…',
  close: 'Κλείσιμο',
  cancel: 'Ακύρωση',
  cleaning: 'Βήμα 2 από 2 – το Mole καθαρίζει…',
  done: 'Το Mole ολοκλήρωσε.',
  cancelledClean: 'Ακυρώθηκε. Ό,τι διέγραψε το Mole έως τότε παραμένει διαγραμμένο.',
  newPreview: 'Νέα προεπισκόπηση',
  retry: 'Δοκιμή ξανά',
  failed: 'Αυτό δεν πέτυχε.',
  confirmTitle: 'Καθαρισμός τώρα;',
  confirmPermanent: 'Το Mole διαγράφει οριστικά – όχι στον κάδο.',
  confirmTrashCount: (n: number) =>
    n === 1
      ? 'Το Mole αδειάζει τον κάδο (1 στοιχείο).'
      : `Το Mole αδειάζει τον κάδο (${n} στοιχεία).`,
  confirmTrashMaybe: 'Το Mole αδειάζει τον κάδο, αν δεν είναι κενός έως τότε.',
  confirmDecides:
    'Το Mole αποφασίζει ξανά όταν εκτελεστεί. Μπορεί να είναι περισσότερα ή λιγότερα από την προεπισκόπηση.',
  confirmTools: 'Το Mole εκτελεί για αυτό και άλλα προγράμματα (για παράδειγμα Homebrew, npm).',
  confirmSpace: (space: string) => `Η προεπισκόπηση βρήκε περίπου ${space}.`,
  confirmClean: 'Καθαρισμός',
};
