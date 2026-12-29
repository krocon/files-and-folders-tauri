import { localeFor, type PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { TEXTS_EN } from '../../features/workspace/texts';
import { dirsAcc, files } from './words';

export const workspace: PartialTranslation<typeof TEXTS_EN> = {
  sideName: (side: 'left' | 'right') => (side === 'left' ? 'Αριστερό πλαίσιο' : 'Δεξί πλαίσιο'),
  pathLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Διαδρομή, αριστερό πλαίσιο' : 'Διαδρομή, δεξί πλαίσιο',
  tabsLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Καρτέλες, αριστερό πλαίσιο' : 'Καρτέλες, δεξί πλαίσιο',
  homeFolder: 'προσωπικός φάκελος',
  homeTitle: 'Προσωπικός φάκελος',
  favoriteAdd: 'Προσθήκη στα αγαπημένα',
  favoriteRemove: 'Αφαίρεση από τα αγαπημένα',
  newTab: 'Κλωνοποίηση καρτέλας',
  closeTab: 'Κλείσιμο καρτέλας',
  tabMenu: {
    reload: 'Επαναφόρτωση',
    close: 'Κλείσιμο καρτέλας',
    moveToOther: (side: 'left' | 'right') =>
      side === 'left'
        ? 'Μετακίνηση καρτέλας στο δεξί πλαίσιο'
        : 'Μετακίνηση καρτέλας στο αριστερό πλαίσιο',
    cloneToOther: (side: 'left' | 'right') =>
      side === 'left'
        ? 'Κλωνοποίηση καρτέλας στο δεξί πλαίσιο'
        : 'Κλωνοποίηση καρτέλας στο αριστερό πλαίσιο',
    moveLeft: 'Μετακίνηση καρτέλας προς τα αριστερά',
    moveRight: 'Μετακίνηση καρτέλας προς τα δεξιά',
    history: 'Ιστορικό',
  },
  /** Dragging tabs (design 031 E2–E4). */
  tabDrag: {
    label: (copy: boolean, title: string, side: 'left' | 'right', position: number) =>
      `${copy ? 'Αντιγραφή' : 'Μετακίνηση'} καρτέλας ${title} → ${side === 'left' ? 'αριστερά' : 'δεξιά'}, θέση ${position}`,
    noTarget: (title: string) => `Καρτέλα ${title} – δεν υπάρχει προορισμός εδώ`,
    lastTab: (isMac: boolean) =>
      `Η τελευταία καρτέλα μιας πλευράς μένει – ${isMac ? '⌥' : 'Ctrl'}: αντιγραφή της`,
    full: 'Αυτή η πλευρά έχει ήδη τον μέγιστο αριθμό καρτελών',
    hint: (isMac: boolean) => `${isMac ? '⌥' : 'Ctrl'}: αντιγραφή · Esc: ακύρωση`,
  },
  splitter: 'Διαχωριστικό πλαισίων (διπλό κλικ: 50 / 50)',
  dismiss: 'Απόκρυψη',
  /** A folder that is not there (a favourite, a recent folder): ways out in the error banner. */
  missing: {
    volume: (name: string) => `Η μονάδα «${name}» δεν είναι συνδεδεμένη.`,
    network:
      'Ο φάκελος δεν βρέθηκε στη μονάδα δικτύου – ίσως απλώς δεν είναι διαθέσιμος αυτή τη στιγμή.',
    removeFavorite: 'Αφαίρεση από τα αγαπημένα',
    goTo: (name: string) => `Μετάβαση σε «${name}»`,
    retry: 'Δοκιμή ξανά',
  },
  sessionLoadFailed: 'Δεν ήταν δυνατή η φόρτωση της αποθηκευμένης συνεδρίας.',
  sessionSaveFailed: 'Δεν ήταν δυνατή η αποθήκευση της συνεδρίας:',
  /** Design 027: `folder-memory.json`. */
  folderMemoryBroken: (bad: string | null) =>
    bad
      ? `Η μνήμη φακέλων (folder-memory.json) δεν ήταν έγκυρη και διατηρήθηκε ως ${bad}, ξεκινά κενή.`
      : 'Η μνήμη φακέλων (folder-memory.json) δεν ήταν έγκυρη, ξεκινά κενή και δεν αποθηκεύεται σε αυτή τη συνεδρία.',
  folderMemoryUnreadable:
    'Δεν ήταν δυνατή η ανάγνωση της μνήμης φακέλων (folder-memory.json), δεν αποθηκεύεται σε αυτή τη συνεδρία.',
  folderMemorySaveFailed: 'Δεν ήταν δυνατή η αποθήκευση της μνήμης φακέλων:',
  folderReplaced: (from: string, to: string) =>
    `Ο φάκελος δεν υπάρχει πλέον: ${from} – εμφανίζεται αντί γι’ αυτόν: ${to}.`,
  comingIn: (prompt: string) => `Έρχεται στο prompt ${prompt}`,
  loading: 'Φόρτωση…',
  /** Design 029 E4/E5: a folder that is slow to open. */
  slowFolder: 'Ο φάκελος αργεί να ανταποκριθεί…',
  cancelLoading: 'Ακύρωση',
  cancelHint: 'Esc',
  openCancelled: 'Το άνοιγμα του φακέλου ακυρώθηκε.',
  retry: 'Δοκιμή ξανά',
  refreshing: 'ανανέωση…',
  /** Design 030 E3/E4: a listing from the cache, not checked yet. */
  cachedAt: (at: Date) =>
    `κατάσταση στις ${at.toLocaleTimeString(localeFor('el'), { hour: '2-digit', minute: '2-digit' })} · έλεγχος…`,
  cachedTitle: (at: Date) =>
    `Εμφανίζεται από τη μνήμη (${at.toLocaleString(localeFor('el'))}) – ο φάκελος διαβάζεται ξανά. Η διαγραφή, η μετακίνηση και η μετονομασία περιμένουν έως τότε.`,
  cachedAnnounce: 'Εμφανίζεται από τη μνήμη, γίνεται έλεγχος του φακέλου.',
  unchecked: 'ο φάκελος ελέγχεται ακόμη – δοκιμάστε ξανά σε λίγο',
  unreadable: (n: number) => (n === 1 ? `${n} δεν διαβάζεται` : `${n} δεν διαβάζονται`),
  /** Folder watching (design 012 E2). */
  notWatched: (reason: string | null) =>
    reason === 'network' ? 'χωρίς αυτόματη ανανέωση (μονάδα δικτύου)' : 'χωρίς αυτόματη ανανέωση',
  slowWatched: 'αυτόματη ανανέωση με περιοδικό έλεγχο',
  watchHint: 'Επαναφόρτωση με την ενέργεια «Επαναφόρτωση» (Ctrl+R / ⌘R)',
  calculating: (n: number) =>
    n === 1 ? 'Υπολογισμός μεγέθους φακέλου…' : `Υπολογισμός μεγέθους ${n} φακέλων…`,
  hiddenMarked: (n: number) =>
    n === 1
      ? `+${n} επιλεγμένο αλλά κρυμμένο από το φίλτρο`
      : `+${n} επιλεγμένα αλλά κρυμμένα από το φίλτρο`,
  removing: 'Αφαιρείται…',
  /** The row of a file a download is writing (setting `view.downloadRows`). */
  arriving: {
    row: 'Γίνεται λήψη – δεν είναι ακόμη αρχείο',
    processing: 'Η λήψη έγινε – γίνεται επεξεργασία…',
    of: (done: string, total: string) => `${done} από ${total}`,
    sofar: (done: string) => `${done} έως τώρα`,
  },
  runProgramTitle: 'Εκτέλεση προγράμματος;',
  runProgramMessage: 'Αυτό το αρχείο είναι πρόγραμμα. Εκτελέστε το μόνο αν το εμπιστεύεστε.',
  runProgramConfirm: 'Εκτέλεση',
  pathInput: 'Μετάβαση σε διαδρομή',
  /** Placeholder of the path field (079): what Enter does with a file path. */
  pathPlaceholder: 'Φάκελος ή αρχείο – ένα αρχείο ανοίγει (Shift+Enter: μόνο μετάβαση εκεί)',
  /** Tooltip of the path field (079). */
  pathFieldHint:
    'Enter: μετάβαση στον φάκελο, η διαδρομή ενός αρχείου ανοίγει και το αρχείο όπως το διπλό κλικ.\nShift+Enter: μόνο μετάβαση εκεί, δεν ανοίγει τίποτα.\nEsc: ακύρωση.',
  enterPathHint: (shortcut: string) =>
    (shortcut
      ? `Κάντε κλικ για να πληκτρολογήσετε διαδρομή (${shortcut})`
      : 'Κάντε κλικ για να πληκτρολογήσετε διαδρομή') +
    ' – η διαδρομή ενός αρχείου ανοίγει το αρχείο',
  folderMenu:
    'Φάκελοι: προσωπικός φάκελος, μονάδες, καρτέλες του άλλου πλαισίου, αγαπημένα, πρόσφατα',
  showHidden: 'Εμφάνιση κρυφών αρχείων',
  filter: 'Φίλτρο',
  filterPlaceholder: '*.txt -draft',
  /** Total Commander-style Quick Search bar at the bottom of the file list. */
  quickSearch: {
    label: 'Γρήγορη αναζήτηση',
    placeholder: 'Γρήγορη αναζήτηση…',
    prevMatch: 'Προηγούμενη αντιστοιχία (↑)',
    nextMatch: 'Επόμενη αντιστοιχία (↓)',
    toggleFilter: (isMac: boolean) =>
      isMac ? 'Φιλτράρισμα προβολής (Ctrl+S / ⌘S)' : 'Φιλτράρισμα προβολής (Ctrl+S)',
    close: 'Κλείσιμο γρήγορης αναζήτησης (Esc)',
    noMatch: 'Καμία αντιστοιχία',
    count: (current: number, total: number) => (current > 0 ? `${current} / ${total}` : `${total}`),
  },
  folderMenuFilter: 'Φιλτράρισμα φακέλων…',
  folderMenuNoMatch: 'Καμία αντιστοιχία',
  menuHome: 'Προσωπικός φάκελος',
  menuOtherTabs: (side: 'left' | 'right') =>
    side === 'left' ? 'Καρτέλες του αριστερού πλαισίου' : 'Καρτέλες του δεξιού πλαισίου',
  menuFavorites: 'Αγαπημένα',
  menuRecent: 'Πρόσφατα',
  menuConnected: 'συνδεδεμένος',
  menuUnreachable: 'μη προσβάσιμη',
  menuEmpty: '(κανένα)',
  emptyFolder: 'Αυτός ο φάκελος είναι κενός.',
  noHits: 'Κανένα αποτέλεσμα (ακόμη).',
  /** Screen-reader prefix of a marked row. */
  marked: 'επιλεγμένο, ',
  lossyName: 'Το όνομα περιέχει μη έγκυρους χαρακτήρες – η πλοήγηση δεν υποστηρίζεται ακόμη',
  columns: {
    name: 'Όνομα',
    ext: 'Επέκτ.',
    size: 'Μέγεθος',
    modified: 'Τροποποίηση',
    folder: 'Φάκελος',
    path: 'Διαδρομή',
    group: 'Ομάδα',
    created: 'Δημιουργία',
    accessed: 'Πρόσβαση',
    attrs: 'Χαρακτ.',
    type: 'Τύπος',
  },
  /** The "Type" column (design 041 E2). */
  types: { folder: 'Φάκελος', link: 'Σύνδεσμος', file: 'Αρχείο' },
  bytesTitle: (marked: number, total: number) =>
    `${formatCount(marked)} / ${formatCount(total)} byte`,
  /** "x of y in 2 / 5 files, 1 / 3 folders": accusative after σε. */
  status: {
    in: 'σε',
    files: (n: number) => files(n),
    folders: (n: number) => dirsAcc(n),
  },
};
