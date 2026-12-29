import type { MrAreaId } from '../../features/mrimport/mr-import-logic';
import type { MrScan, MrSkipReason } from '../../core/mrimport/mr-import.models';
import type { MR_IMPORT_EN } from '../../features/mrimport/mr-import-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const mrImport: PartialTranslation<typeof MR_IMPORT_EN> = {
  title: 'Εισαγωγή από το Files and Folders (παλιά έκδοση)',
  intro:
    'Μεταφέρει όσα αλλάξατε στην παλιά έκδοση (files-and-folders-mr): συντομεύσεις, κουμπιά, τύπους αρχείων, μοτίβα αναζήτησης, εργαλεία, χρωματικά σχήματα και δύο ρυθμίσεις.',
  folder: 'Φάκελος της παλιάς εγκατάστασης',
  folderHelp: 'Ο φάκελος του αποθετηρίου, το apps/fnf-api/src/assets ή ο φάκελος assets του.',
  search: 'Αναζήτηση',
  searching: 'Αναζήτηση…',
  found: (root: string) => `Βρέθηκε: ${root}`,
  notFound: (path: string) => `Δεν βρέθηκε διαμόρφωση της παλιάς έκδοσης στο ${path}.`,
  areasLegend: 'Τι θα εισαχθεί',
  areaNames: {
    shortcuts: 'Συντομεύσεις πληκτρολογίου',
    buttons: 'Κουμπιά',
    fileTypes: 'Τύποι αρχείων',
    search: 'Μοτίβα αναζήτησης',
    tools: 'Εργαλεία',
    colors: 'Χρωματικά σχήματα',
    setup: 'Ρυθμίσεις',
  } as Readonly<Record<MrAreaId, string>>,
  osNames: { osx: 'macOS', windows: 'Windows', linux: 'Linux' } as Readonly<
    Record<MrScan['os'], string>
  >,
  shortcutsOf: (os: string) => `Συντομεύσεις πληκτρολογίου (${os})`,
  toImport: (n: number) => `${n} για εισαγωγή`,
  conflicts: (n: number) => (n === 1 ? '1 διένεξη' : `${n} διενέξεις`),
  skipped: (n: number) => `${n} εκτός μεταφοράς`,
  unchanged: (n: number) => `${n} χωρίς αλλαγή`,
  nothingNew: 'τίποτα νέο',
  notFoundArea: 'δεν βρέθηκε',
  details: 'Λεπτομέρειες',
  conflictsHeading: 'Διενέξεις',
  skippedHeading: 'Δεν μεταφέρονται',
  shortcutConflict: (shortcut: string, from: string, to: string) => `${shortcut}: ${from} → ${to}`,
  replaced: (name: string) => `${name} – η δική σας καταχώριση αντικαθίσταται`,
  copied: (name: string) => `${name} – υπάρχει ήδη, προστίθεται ως αντίγραφο`,
  changedSetting: (name: string) => `${name} – η δική σας τιμή αντικαθίσταται`,
  reasons: {
    table_navigation: 'τα πλήκτρα πλοήγησης ανήκουν πλέον στη λίστα αρχείων',
    no_equivalent: 'αυτή η λειτουργία δεν υπάρχει πλέον',
    unknown_action: 'άγνωστη ενέργεια',
    never_fired: 'δεν λειτούργησε ποτέ στην παλιά έκδοση',
    meta_key: 'χρησιμοποιεί το πλήκτρο Windows',
    unknown_key: 'άγνωστο πλήκτρο',
    removed: 'είχε αφαιρεθεί στην παλιά έκδοση – μένει όπως είναι',
    too_many: 'πάρα πολλές καταχωρίσεις',
    old_script: 'χρησιμοποιεί σενάριο της παλιάς έκδοσης',
    invalid: 'μη έγκυρη καταχώριση',
    not_applicable: 'δεν χρειάζεται – τα παράθυρα διαλόγου ανοίγουν στο κύριο παράθυρο',
    too_big: 'το αρχείο είναι πολύ μεγάλο',
    broken: 'το αρχείο δεν είναι έγκυρο',
    unreadable: 'δεν ήταν δυνατή η ανάγνωση του αρχείου',
    invalid_shortcut: 'μη έγκυρη συντόμευση',
    reserved: 'δεσμευμένη συντόμευση',
  } as Readonly<Record<MrSkipReason, string>>,
  toolsWarning: 'Τα εργαλεία εκκινούν προγράμματα – ελέγξτε τα μετά την εισαγωγή.',
  modeLegend: 'Σε διενέξεις',
  merge: 'Συγχώνευση – υπερισχύει η εισαγωγή',
  replace: 'Αντικατάσταση των δικών μου καταχωρίσεων στις επιλεγμένες περιοχές',
  modeHelp:
    'Τα χρωματικά σχήματα προστίθενται πάντα. Εργαλεία: η αντικατάσταση διατηρεί τη ρύθμιση τερματικού.',
  backupsNote: 'Δίπλα σε κάθε αρχείο που αλλάζει διατηρείται ένα αντίγραφο ασφαλείας (.bak).',
  importButton: 'Εισαγωγή',
  close: 'Κλείσιμο',
  confirmTitle: 'Εισαγωγή της παλιάς διαμόρφωσης;',
  confirmConflicts: (n: number) =>
    `${n === 1 ? 'Αλλάζει 1 υπάρχουσα καταχώριση' : `Αλλάζουν ${n} υπάρχουσες καταχωρίσεις`} (δείτε «Λεπτομέρειες»). Αντίγραφα ασφαλείας διατηρούνται δίπλα στα αρχεία.`,
  confirmReplace:
    'Αντικατάσταση: οι δικές σας καταχωρίσεις στις επιλεγμένες περιοχές χάνονται. Αντίγραφα ασφαλείας διατηρούνται δίπλα στα αρχεία.',
  importing: 'Εισαγωγή…',
  done: (areas: string) => `Έγινε εισαγωγή: ${areas}.`,
  doneNothing: 'Δεν έγινε καμία εισαγωγή.',
  backups: (n: number) =>
    n === 1 ? 'Δημιουργήθηκε 1 αντίγραφο ασφαλείας.' : `Δημιουργήθηκαν ${n} αντίγραφα ασφαλείας.`,
  partFailed: (part: string, path: string) => `${part}: η εγγραφή δεν ήταν δυνατή (${path}).`,
  partSkipped: (part: string) =>
    `${part}: παραλείφθηκαν, επειδή το υπάρχον αρχείο δεν διαβάστηκε ή ανήκει σε νεότερη έκδοση.`,
  sourceChanged:
    'Δεν έγινε εισαγωγή των εργαλείων: το αρχείο της παλιάς έκδοσης άλλαξε μετά την προεπισκόπηση – κάντε νέα αναζήτηση.',
  tooManyTools: 'Δεν έγινε εισαγωγή των εργαλείων: τα εργαλεία θα ήταν πάρα πολλά (έως 200).',
  valueRefused: (key: string) =>
    `Το ${key} δεν άλλαξε: η τιμή της εισαγωγής είναι πολύ μεγάλη ή μη έγκυρη.`,
  toolShortcut: (tool: string, shortcut: string, owner: string) =>
    `${tool}: το ${shortcut} ανήκει σε ${owner} – το εργαλείο δεν παίρνει συντόμευση`,
  colorFailed: (name: string, reason: string) => `${name}: ${reason}`,
  failed: (reason: string) => `Η εισαγωγή απέτυχε: ${reason}`,
};
