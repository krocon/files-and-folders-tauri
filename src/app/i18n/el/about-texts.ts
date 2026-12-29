import type { ABOUT_EN } from '../../features/about/about-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const about: PartialTranslation<typeof ABOUT_EN> = {
  title: 'Πληροφορίες για το Files and Folders',
  version: 'Έκδοση',
  build: 'Τύπος έκδοσης',
  buildDebug: 'έκδοση ανάπτυξης',
  buildRelease: 'τελική έκδοση',
  platform: 'Πλατφόρμα',
  crateMismatch: (v: string) => `πακέτο backend ${v} – οι εκδόσεις διαφέρουν`,
  author: 'Δημιουργός',
  authorValue: 'Marc Kronberg',
  website: 'Ιστότοπος',
  source: 'Πηγαίος κώδικας',
  credits: 'Λίστα αρχείων',
  creditsValue: 'GuiExpert Table',
  editor: 'Επεξεργαστής',
  editorValue: 'Editlicious',
  loading: 'Φόρτωση…',
  noBackend: 'Οι πληροφορίες έκδοσης είναι διαθέσιμες μόνο στην εφαρμογή υπολογιστή.',
  copy: 'Αντιγραφή',
  copied: 'Αντιγράφηκε στο πρόχειρο.',
  close: 'Κλείσιμο',
  os: { macos: 'macOS', windows: 'Windows', linux: 'Linux' } as Record<string, string>,
};
