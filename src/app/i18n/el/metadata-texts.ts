import type { METADATA_EN } from '../../features/metadata/metadata-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const metadata: PartialTranslation<typeof METADATA_EN> = {
  searching: 'Αναζήτηση του ExifTool…',
  found: 'Το ExifTool βρέθηκε.',
  missing: 'Το ExifTool δεν είναι εγκατεστημένο.',
  tooOld: (found: string) => `Το ExifTool είναι πολύ παλιό (βρέθηκε ${found}, χρειάζεται 12.38).`,
  failed: 'Δεν ήταν δυνατή η εκκίνηση του ExifTool.',
  macPackage: 'Ή εγκαταστήστε το πακέτο για macOS από το exiftool.org.',
  windowsPackage: 'Εγκαταστήστε το πακέτο για Windows από το exiftool.org.',
  windowsRename: 'Μετονομάστε το πρόγραμμα του πακέτου – αλλιώς δεν εντοπίζεται:',
  setting:
    'Είναι εγκατεστημένο αλλού; Ορίστε την πλήρη διαδρομή στις Ρυθμίσεις → Εργαλεία → «Πρόγραμμα ExifTool».',
  configuredMissing:
    'Η διαδρομή που έχει οριστεί δεν αντιστοιχεί σε πρόγραμμα. Διορθώστε τη ή σβήστε τη στις Ρυθμίσεις → Εργαλεία → «Πρόγραμμα ExifTool».',
  rescan: 'Νέα αναζήτηση',
  install: 'Εγκατάσταση με Homebrew',
  installing: 'Εγκατάσταση του ExifTool…',
  installInfo:
    'Το ExifTool (άδεια Perl: Artistic ή GPL) εγκαθίσταται μέσω του Homebrew από το homebrew-core. Το Files and Folders ούτε το περιλαμβάνει ούτε το ενημερώνει.',
  homepage: 'Άνοιγμα σελίδας του έργου',
};
