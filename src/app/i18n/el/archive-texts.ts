import type { ArchiveFormat } from '../../core/fs/fs.models';
import { ARCHIVE_TEXTS, type ARCHIVE_EN } from '../../features/archive/archive-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries } from './words';

export const archive: PartialTranslation<typeof ARCHIVE_EN> = {
  packTitle: 'Συμπίεση',
  unpackTitle: 'Αποσυμπίεση',
  extractTitle: 'Εξαγωγή από την αρχειοθήκη',
  entries: (n: number) => entries(n),
  archives: (n: number) => (n === 1 ? '1 αρχειοθήκη' : `${n} αρχειοθήκες`),
  name: 'Όνομα αρχειοθήκης',
  format: 'Μορφή',
  formats: {
    zip: 'ZIP',
    tar: 'TAR',
    tarGz: 'TAR.GZ',
    sevenZ: '7Z',
    rar: 'RAR',
  } as Readonly<Record<ArchiveFormat, string>>,
  level: 'Συμπίεση',
  levelHint: (n: number) =>
    n === 0
      ? '0 (χωρίς συμπίεση)'
      : n === 1
        ? '1 (ταχύτερη)'
        : n === 9
          ? '9 (μικρότερο μέγεθος)'
          : `${n}`,
  to: 'Στον φάκελο',
  suggestions: 'Προτάσεις',
  intoSubfolder: (name: string) => `Σε υποφάκελο «${name}»`,
  intoSubfolderMany: 'Κάθε αρχειοθήκη σε υποφάκελο με το όνομά της',
  ifExists: 'Αν υπάρχει ήδη ένα αρχείο',
  linksHint: 'Οι σύνδεσμοι δεν συμπιέζονται (αναφέρονται στο τέλος).',
  unpackHint:
    'Οι σύνδεσμοι και τα στοιχεία με μη ασφαλή ονόματα (.., απόλυτες διαδρομές) δεν εξάγονται ποτέ.',
  pack: 'Συμπίεση',
  unpack: 'Αποσυμπίεση',
  cancel: 'Ακύρωση',
  emptyName: 'Πληκτρολογήστε ένα όνομα.',
  emptyTarget: 'Πληκτρολογήστε έναν φάκελο προορισμού.',
  targetIsFile: 'Ο προορισμός είναι αρχείο – επιλέξτε έναν φάκελο.',
  noArchive:
    'Δεν έχει επιλεγεί αρχειοθήκη – τοποθετήστε τον δρομέα σε ένα αρχείο .zip, .7z, .rar, .tar ή .tar.gz.',
  readOnly: 'Δεν είναι δυνατό μέσα σε αρχειοθήκη – κάντε πρώτα εξαγωγή των στοιχείων (F5).',
  intoArchive:
    'Δεν είναι δυνατή η αντιγραφή σε αρχειοθήκη 7z ή RAR – μπορούν να αλλάξουν μόνο οι ZIP, TAR και TAR.GZ.',
  readOnlyFormat:
    'Οι αρχειοθήκες 7z και RAR είναι μόνο για ανάγνωση – μπορούν να αλλάξουν οι ZIP, TAR και TAR.GZ.',
  noRenameInto: 'Κατά την αντιγραφή σε αρχειοθήκη δεν μπορεί να δοθεί νέο όνομα.',
  linkIntoArchive: 'Δεν μπορούν να δημιουργηθούν σύνδεσμοι μέσα σε αρχειοθήκη.',
  deleteNoTrash:
    'Τα στοιχεία μιας αρχειοθήκης αφαιρούνται οριστικά – οι αρχειοθήκες δεν έχουν κάδο.',
  unsafeHidden: (n: number) =>
    n === 1 ? '1 μη ασφαλές στοιχείο σε απόκρυψη' : `${n} μη ασφαλή στοιχεία σε απόκρυψη`,
  archiveBadge: (format: ArchiveFormat) =>
    format === 'sevenZ' || format === 'rar'
      ? `${ARCHIVE_TEXTS.formats[format]} · μόνο για ανάγνωση`
      : ARCHIVE_TEXTS.formats[format],
  encryptedBadge: 'κρυπτογραφημένη',
  password: 'Κωδικός πρόσβασης',
  passwordOptional: 'Κωδικός πρόσβασης (αν είναι κρυπτογραφημένη)',
  packPassword: 'Κωδικός πρόσβασης (προαιρετικά)',
  passwordRepeat: 'Επανάληψη κωδικού πρόσβασης',
  passwordTitle: 'Κρυπτογραφημένη αρχειοθήκη',
  passwordIntro: (path: string) =>
    `Το «${path}» είναι κρυπτογραφημένο. Πληκτρολογήστε τον κωδικό πρόσβασης:`,
  passwordWrongBefore: 'Ο κωδικός πρόσβασης δεν ταίριαξε – δοκιμάστε ξανά.',
  passwordKept: 'Διατηρείται στη μνήμη έως το κλείσιμο της εφαρμογής – δεν αποθηκεύεται ποτέ.',
  open: 'Άνοιγμα',
  emptyPassword: 'Πληκτρολογήστε τον κωδικό πρόσβασης.',
  passwordsDiffer: 'Οι δύο κωδικοί πρόσβασης διαφέρουν.',
  passwordTooLongRar: (n: number) => `Οι κωδικοί πρόσβασης RAR έχουν το πολύ ${n} χαρακτήρες.`,
  passwordNeeded: (path: string) =>
    `Το «${path}» είναι κρυπτογραφημένο – δοκιμάστε ξανά για να δώσετε τον κωδικό πρόσβασης.`,
  zipAesHint:
    'Το ZIP με κωδικό πρόσβασης χρησιμοποιεί AES-256: η Εξερεύνηση των Windows και το Archive Utility του macOS δεν μπορούν να το ανοίξουν (τα 7-Zip, WinZip και Keka μπορούν).',
  sevenZHint: 'Το 7z με κωδικό πρόσβασης κρυπτογραφεί και τα ονόματα των αρχείων.',
};
