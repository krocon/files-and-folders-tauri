import type { OS_EN } from '../../features/osintegration/os-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const os: PartialTranslation<typeof OS_EN> = {
  drives: 'Μονάδες δίσκου',
  readingDrives: 'Ανάγνωση μονάδων…',
  noDrives: '(δεν βρέθηκε καμία)',
  notReachable: 'μη προσβάσιμη',
  nothingSelected: 'Δεν έχει επιλεγεί τίποτα – επιλέξτε στοιχεία ή τοποθετήστε τον δρομέα σε ένα.',
  noFolder: 'Αυτό το πλαίσιο δεν εμφανίζει φάκελο.',
  noEditTool: 'Δεν έχει διαμορφωθεί εργαλείο «edit» (tools.json).',
  copied: (n: number, what: 'names' | 'paths', json: boolean) =>
    `${n === 1 ? 'Αντιγράφηκε' : 'Αντιγράφηκαν'} ${n} ${what === 'names' ? (n === 1 ? 'όνομα' : 'ονόματα') : n === 1 ? 'διαδρομή' : 'διαδρομές'}${json ? ' ως JSON' : ''}.`,
  pasteNoFiles: 'Το πρόχειρο δεν έχει αρχεία – αντιγράψτε τα πρώτα στη διαχείριση αρχείων.',
  pasteGone: 'Τα αρχεία του προχείρου δεν υπάρχουν (πλέον).',
  pasteSameFolder: 'Τα αρχεία του προχείρου βρίσκονται ήδη σε αυτόν τον φάκελο.',
  pasteMissing: (n: number) =>
    n === 1
      ? `${n} στοιχείο του προχείρου δεν υπάρχει και παραλείφθηκε.`
      : `${n} στοιχεία του προχείρου δεν υπάρχουν και παραλείφθηκαν.`,
  toolStarted: (label: string, n: number) =>
    n === 1 ? `Ξεκίνησε: ${label}.` : `Ξεκίνησε ${n} φορές: ${label}.`,
  toolsHeading: 'Εργαλεία',
  toolsPalette: 'Άνοιγμα με εργαλείο',
  configTitle: 'Διαμόρφωση εργαλείων',
  configIntro:
    'Τα εργαλεία διαμορφώνονται σε ένα αρχείο JSON (πρόγραμμα + λίστα ορισμάτων, σύμβολα υποκατάστασης {file}, {files}, {name}, {stem}, {ext}, {dir}, {targetDir} ανά όρισμα, τίποτα δεν περνά από κέλυφος). Καταχωρίσεις στην παλιά μορφή του files-and-folders (cmd, para, $file, $dir) μετατρέπονται κατά τη φόρτωση.',
  configFile: 'Αρχείο',
  configNoFile: '(ο φάκελος διαμόρφωσης της εφαρμογής δεν είναι διαθέσιμος)',
  openFile: 'Άνοιγμα tools.json',
  reload: 'Επαναφόρτωση',
  close: 'Κλείσιμο',
  warnings: 'Προβλήματα',
  perFile: (limit: number) => `μία εκκίνηση ανά στοιχείο, έως ${limit}`,
  allFiles: (limit: number) => `όλα τα στοιχεία σε μία εκκίνηση, έως ${limit}`,
  noFiles: 'δεν χρειάζονται στοιχεία',
  reloaded: (n: number) => (n === 1 ? `Φορτώθηκε ${n} εργαλείο.` : `Φορτώθηκαν ${n} εργαλεία.`),
  freeOf: (free: string, total: string) => `${free} ελεύθερα από ${total}`,
};
