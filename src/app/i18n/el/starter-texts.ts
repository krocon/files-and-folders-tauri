import type { StarterKind, StarterProblemCode } from '../../core/starter/starter.models';
import type { STARTER_EN } from '../../features/starter/starter-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const starter: PartialTranslation<typeof STARTER_EN> = {
  category: 'Μενού έναρξης',
  title: 'Αλλαγή μενού έναρξης',
  intro:
    'Το δικό σας μενού γρήγορης εκκίνησης (μενού «Έναρξη», Alt+S): προγράμματα και σενάρια με παραμέτρους, φάκελοι για μετάβαση, υπομενού. Τίποτα δεν περνά από κέλυφος – κάθε λέξη των παραμέτρων είναι ένα όρισμα.',
  entries: 'Καταχωρίσεις',
  noEntries: 'Δεν υπάρχουν ακόμη καταχωρίσεις – προσθέστε μία με τα κουμπιά παρακάτω.',
  listHelp:
    'Το Alt+↑/↓ μετακινεί, το Alt+→/← βάζει / βγάζει από το υπομενού επάνω, το Delete αφαιρεί.',
  kinds: {
    program: 'Πρόγραμμα',
    folder: 'Φάκελος',
    submenu: 'Υπομενού',
    separator: 'Διαχωριστικό',
  } as Readonly<Record<StarterKind, string>>,
  addFolder: 'Φάκελος',
  addSubmenu: 'Υπομενού',
  addSeparator: 'Διαχωριστικό',
  addCurrentFolder: 'Τρέχων φάκελος',
  addCursorFile: 'Αρχείο κάτω από τον δρομέα',
  addGroup: 'Προσθήκη',
  arrangeGroup: 'Διάταξη',
  moveUp: 'Επάνω',
  moveDown: 'Κάτω',
  indent: 'Μέσα στο υπομενού',
  outdent: 'Έξω από το υπομενού',
  remove: 'Αφαίρεση',
  details: 'Καταχώριση',
  noSelection: 'Επιλέξτε μια καταχώριση αριστερά ή προσθέστε μία.',
  label: 'Τίτλος',
  program: 'Εντολή (πρόγραμμα ή σενάριο)',
  programHelp:
    'Όνομα προγράμματος που βρίσκεται στο PATH (code, notepad.exe) ή απόλυτη διαδρομή. Το ~ είναι ο προσωπικός σας φάκελος. Στο macOS και μια .app.',
  params: 'Παράμετροι',
  paramsHelp:
    '%P%N αρχείο κάτω από τον δρομέα (πλήρης διαδρομή) · %N το όνομά του · %O όνομα χωρίς επέκταση · %E επέκταση · %P / %T φάκελος του ενεργού / του άλλου πλαισίου · %S όλα τα επιλεγμένα στοιχεία · %% σύμβολο ποσοστού. Τα εισαγωγικά ομαδοποιούν λέξεις.',
  workingDir: 'Φάκελος εκκίνησης',
  workingDirHelp: 'Κενό = φάκελος του ενεργού πλαισίου. Επιτρέπονται τα %P, %T και ~.',
  terminal: 'Εκτέλεση σε παράθυρο τερματικού',
  terminalHelp: 'Εμφανίζει την έξοδο. Το παράθυρο μένει ανοιχτό και μετά.',
  folder: 'Φάκελος',
  folderHelp: 'Απόλυτη διαδρομή ή ~/… – εκεί μεταβαίνει το ενεργό πλαίσιο.',
  shortcut: 'Συντόμευση',
  shortcutHelp: 'Προαιρετικά, με τη γραφή των συντομεύσεων, όπως Alt+Shift+1 ή Mod+Shift+E.',
  shortcutInvalid: 'Αυτή δεν είναι έγκυρη συντόμευση.',
  shortcutTaken: (owner: string) => `Χρησιμοποιείται ήδη από «${owner}».`,
  separatorInfo: 'Μια διαχωριστική γραμμή ανάμεσα στις καταχωρίσεις.',
  submenuInfo: 'Οι καταχωρίσεις από κάτω με μεγαλύτερη εσοχή ανήκουν σε αυτό το υπομενού.',
  newProgram: 'Νέο πρόγραμμα',
  newFolder: 'Νέος φάκελος',
  newSubmenu: 'Νέο υπομενού',
  problems: {
    label: 'Ο τίτλος είναι κενός.',
    program:
      'Η εντολή πρέπει να είναι όνομα προγράμματος ή απόλυτη διαδρομή, χωρίς σύμβολα υποκατάστασης.',
    folder: 'Ο φάκελος πρέπει να είναι απόλυτη διαδρομή (ή να αρχίζει με ~).',
    params_quote: 'Ένα εισαγωγικό στις παραμέτρους δεν έχει κλείσει.',
    params_files: 'Το %S πρέπει να είναι ξεχωριστή λέξη στις παραμέτρους.',
    working_dir:
      'Ο φάκελος εκκίνησης πρέπει να είναι απόλυτη διαδρομή (ή να αρχίζει με %P, %T ή ~).',
    too_deep: 'Πάρα πολλά υπομενού το ένα μέσα στο άλλο.',
    too_long: 'Πάρα πολλές παράμετροι.',
  } as Readonly<Record<StarterProblemCode, string>>,
  problemCount: (n: number) =>
    n === 1
      ? '1 καταχώριση χρειάζεται διόρθωση πριν από την αποθήκευση.'
      : `${n} καταχωρίσεις χρειάζονται διόρθωση πριν από την αποθήκευση.`,
  file: (path: string) => `Αποθηκεύεται στο ${path}`,
  cancel: 'Ακύρωση',
  save: 'Αποθήκευση',
  saveFailed: (reason: string) => `Η αποθήκευση απέτυχε: ${reason}`,
  loadFailed: (reason: string) => `Δεν ήταν δυνατή η φόρτωση του μενού έναρξης: ${reason}`,
  invalidEntry: (label: string, problem: string) => `${label}: ${problem}`,
  started: (label: string, n: number) =>
    n === 1 ? `Ξεκίνησε: ${label}` : `Ξεκίνησε ${n} φορές: ${label}`,
  noFolder: 'Δεν υπάρχει φάκελος στο ενεργό πλαίσιο.',
  tooMany: (max: number) => `Το πολύ ${max} καταχωρίσεις.`,
};
