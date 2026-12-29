import type { ACTION_EN } from '../../core/actions/action-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const actionMessages: PartialTranslation<typeof ACTION_EN> = {
  defaultKeymap: 'Προεπιλεγμένες συντομεύσεις',
  shortcutFile: 'Αρχείο συντομεύσεων',
  invalidShortcut: (source: string, raw: string, id: string) =>
    `${source}: το «${raw}» για ${id} δεν είναι έγκυρη συντόμευση.`,
  reservedShortcut: (source: string, raw: string, id: string) =>
    `${source}: το «${raw}» για ${id} είναι δεσμευμένο και αγνοήθηκε.`,
  unknownDefault: (id: string) => `Προεπιλεγμένες συντομεύσεις: άγνωστη ενέργεια ${id}.`,
  unknownOverride: (id: string) => `Αρχείο συντομεύσεων: η άγνωστη ενέργεια ${id} αγνοήθηκε.`,
  conflict: (s: string, owner: string, id: string) =>
    `Η συντόμευση ${s} χρησιμοποιείται από ${owner} και ${id}. Τη διατηρεί: ${owner}.`,
  chordBlocked: (first: string, s: string) => `Η συντόμευση ${first} εμποδίζει τον συνδυασμό ${s}.`,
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
