import type { UPDATE_EN } from '../../features/update/update-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const update: PartialTranslation<typeof UPDATE_EN> = {
  title: 'Έλεγχος για ενημερώσεις',
  checking: 'Αναζήτηση της νεότερης έκδοσης στο GitHub…',
  upToDate: (v: string) => `Έχετε τη νεότερη έκδοση (${v}).`,
  available: (v: string) => `Η έκδοση ${v} είναι διαθέσιμη.`,
  yours: (v: string) => `Έχετε την έκδοση ${v}.`,
  published: (date: string) => `Δημοσιεύτηκε στις ${date}.`,
  notes: 'Σημειώσεις έκδοσης',
  notesCut: '(συντομευμένες – οι πλήρεις σημειώσεις βρίσκονται στη σελίδα της έκδοσης)',
  skipped: 'Επιλέξατε να παραλειφθεί αυτή η έκδοση.',
  failed: 'Ο έλεγχος απέτυχε.',
  privacy: 'Ένα αίτημα στο GitHub, χωρίς προσωπικά δεδομένα.',
  openPage: 'Άνοιγμα σελίδας της έκδοσης',
  skip: 'Παράλειψη αυτής της έκδοσης',
  unskip: 'Να μου το υπενθυμίσει ξανά',
  retry: 'Δοκιμή ξανά',
  close: 'Κλείσιμο',
  hint: (v: string) => `Το Files and Folders ${v} είναι διαθέσιμο.`,
  details: 'Λεπτομέρειες…',
  dismiss: 'Απόκρυψη',
  aboutCheck: 'Έλεγχος για ενημερώσεις',
};
