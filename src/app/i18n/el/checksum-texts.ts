import type { CS_EN } from '../../features/checksum/checksum-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, files, filesGen } from './words';

export const checksum: PartialTranslation<typeof CS_EN> = {
  title: (n: number) => `Δημιουργία αθροισμάτων ελέγχου – ${entries(n)}`,
  algo: 'Αλγόριθμος',
  output: 'Εγγραφή',
  outputList: 'Ένα αρχείο αθροισμάτων για όλα',
  outputPerFile: 'Ένα αρχείο αθροίσματος δίπλα σε κάθε αρχείο',
  name: 'Όνομα αρχείου',
  inFolder: 'Σε',
  exists: 'Το αρχείο υπάρχει – αντικατάστασή του',
  perFileHelp: 'Τα υπάρχοντα αρχεία αθροισμάτων διατηρούνται.',
  foldersHelp: 'Οι φάκελοι περιλαμβάνονται με όλα τα αρχεία τους, οι σύνδεσμοι παραλείπονται.',
  cancel: 'Ακύρωση',
  create: 'Δημιουργία',
  close: 'Κλείσιμο',
  noFolder: 'Αυτή η πλευρά δεν εμφανίζει φάκελο',
  nothingSelected: 'Δεν έχει επιλεγεί τίποτα',
  noFile: 'Ο δρομέας δεν βρίσκεται σε αρχείο',
  noChecksumFile:
    'Ο δρομέας δεν βρίσκεται σε αρχείο αθροισμάτων (.md5, .sha1, .sha256, .sha512, *SUMS)',
  written: (n: number, file: string) =>
    `Τα αθροίσματα ελέγχου ${filesGen(n)} γράφτηκαν στο ${file}`,
  writtenPerFile: (n: number, skipped: number) =>
    (n === 1 ? 'Γράφτηκε 1 αρχείο αθροίσματος' : `Γράφτηκαν ${n} αρχεία αθροισμάτων`) +
    (skipped > 0 ? (skipped === 1 ? `, διατηρήθηκε ${skipped}` : `, διατηρήθηκαν ${skipped}`) : ''),
  copied: (algo: string, name: string) => `Αντιγράφηκε το ${algo} του ${name}`,
  failed: (reason: string) => `Τα αθροίσματα ελέγχου απέτυχαν: ${reason}`,
  // verify
  resultTitle: (name: string) => `Αθροίσματα ελέγχου του ${name}`,
  resultOk: (n: number) => `${files(n)} OK`,
  resultAllOk: (n: number) => (n === 1 ? 'Το 1 αρχείο είναι OK.' : `Και τα ${n} αρχεία είναι OK.`),
  resultProblems: (n: number) => (n === 1 ? '1 πρόβλημα' : `${n} προβλήματα`),
  moreProblems: (n: number) => `… και ${n} ακόμη (δεν εμφανίζονται)`,
  colName: 'Όνομα',
  colStatus: 'Κατάσταση',
  status: {
    mismatch: 'άλλαξε',
    missing: 'λείπει',
    unreadable: 'δεν διαβάζεται',
    invalid: 'δεν είναι γραμμή αθροίσματος',
    refused: 'εκτός του φακέλου – δεν διαβάστηκε',
  },
  markChanged: 'Επιλογή αρχείων που άλλαξαν',
  marked: (n: number) => (n === 1 ? 'Επιλέχθηκε 1 αρχείο' : `Επιλέχθηκαν ${n} αρχεία`),
  cancelled: 'Ο έλεγχος των αθροισμάτων ακυρώθηκε',
};
