import type { ACTION_EN } from '../../core/actions/action-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const actionMessages: PartialTranslation<typeof ACTION_EN> = {
  defaultKeymap: 'Προεπιλεγμένες συντομεύσεις',
  shortcutFile: 'Αρχείο συντομεύσεων',
  invalidShortcut: (source: string, raw: string, action: string) =>
    `${source}: το «${raw}» για την ενέργεια «${action}» δεν είναι έγκυρη συντόμευση.`,
  reservedShortcut: (source: string, shortcut: string, action: string) =>
    `${source}: η συντόμευση ${shortcut} για την ενέργεια «${action}» είναι δεσμευμένη και αγνοήθηκε.`,
  unknownDefault: (id: string) => `Προεπιλεγμένες συντομεύσεις: άγνωστη ενέργεια «${id}».`,
  unknownOverride: (id: string) => `Αρχείο συντομεύσεων: η άγνωστη ενέργεια «${id}» αγνοήθηκε.`,
  conflict: (s: string, owner: string, action: string) =>
    `Η συντόμευση ${s} χρησιμοποιείται από τις ενέργειες «${owner}» και «${action}». Τη διατηρεί η ενέργεια «${owner}».`,
  chordWins: (s: string, action: string, chord: string, owner: string) =>
    `Η συντόμευση ${s} για την ενέργεια «${action}» δεν έχει αποτέλεσμα: με αυτήν αρχίζει το ${chord} («${owner}»).`,
  extraInvalid: (label: string, shortcut: string) =>
    `${label}: η συντόμευση «${shortcut}» δεν είναι έγκυρη.`,
  extraTaken: (label: string, shortcut: string, owner: string) =>
    `${label}: η συντόμευση ${shortcut} χρησιμοποιείται ήδη από «${owner}».`,
  comingIn: (label: string, prompt: string) => `${label} – έρχεται στο prompt ${prompt}.`,
  failed: (label: string, message: string) => `${label}: ${message}`,
  loadFailed: (message: string) =>
    `Δεν ήταν δυνατή η φόρτωση των συντομεύσεων πληκτρολογίου: ${message}`,
  saveFailed: (message: string) =>
    `Δεν ήταν δυνατή η αποθήκευση των συντομεύσεων πληκτρολογίου: ${message}`,
  menuFailed: (message: string) => `Μενού: ${message}`,
  jobsUnavailable: (message: string) => `Οι εργασίες δεν είναι διαθέσιμες: ${message}`,
  themesLoadFailed: (message: string) =>
    `Δεν ήταν δυνατή η φόρτωση των χρωματικών σχημάτων: ${message}`,
  themesSaveFailed: (message: string) =>
    `Δεν ήταν δυνατή η αποθήκευση των χρωματικών σχημάτων: ${message}`,
  cancel: 'Ακύρωση',
};
