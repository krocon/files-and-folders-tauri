import type { TargetBlock, BuiltinPresetId } from '../../features/urldownload/url-download-logic';
import type {
  UrlReason,
  TemplateReason,
  ToolState,
} from '../../core/urldownload/url-download.models';
import type { URL_DOWNLOAD_EN } from '../../features/urldownload/urldownload-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { files } from './words';

export const urlDownload: PartialTranslation<typeof URL_DOWNLOAD_EN> = {
  title: 'Λήψη από URL',
  searching: 'Αναζήτηση των yt-dlp, ffmpeg και ενός περιβάλλοντος εκτέλεσης JavaScript…',
  target: 'Προορισμός',
  left: 'Αριστερά',
  right: 'Δεξιά',
  activePanel: 'ενεργό πλαίσιο',
  targetEntry: (side: string, path: string) => `${side} · ${path}`,
  targetBlocked: (side: string, reason: string) => `${side} · ${reason}`,
  blocked: {
    noFolder: 'κανένας φάκελος',
    result: 'καρτέλα αποτελεσμάτων – όχι φάκελος',
    archive: 'μέσα σε αρχειοθήκη – δεν είναι δυνατό',
    server: 'σε διακομιστή – δεν είναι δυνατό',
  } satisfies Record<TargetBlock, string>,
  noTarget: 'Καμία από τις δύο πλευρές δεν εμφανίζει τοπικό φάκελο.',
  urls: 'URL (ένα ανά γραμμή)',
  paste: 'Επικόλληση από το πρόχειρο',
  pasted: (n: number) =>
    n === 0
      ? 'Το πρόχειρο δεν έχει νέα διεύθυνση http(s).'
      : n === 1
        ? 'Προστέθηκε 1 διεύθυνση από το πρόχειρο.'
        : `Προστέθηκαν ${n} διευθύνσεις από το πρόχειρο.`,
  pasteFailed: 'Δεν ήταν δυνατή η ανάγνωση του προχείρου – κάντε επικόλληση μέσα στο πεδίο.',
  startHint: (key: string) => `Το Enter ξεκινά εδώ νέα γραμμή, το ${key} ξεκινά τη λήψη.`,
  count: (n: number) => (n === 1 ? '1 URL' : `${n} URL`),
  invalid: (n: number) => (n === 1 ? `${n} μη έγκυρο` : `${n} μη έγκυρα`),
  duplicates: (n: number) => (n === 1 ? '1 επαναλαμβάνεται' : `${n} επαναλαμβάνονται`),
  tooMany: (max: number) => `περισσότερα από ${max} – τα υπόλοιπα παραλείπονται`,
  line: (n: number, reason: string) => `γραμμή ${n}: ${reason}`,
  moreLines: (n: number) => `και ${n} ακόμη`,
  urlReason: {
    invalid: 'δεν είναι διεύθυνση',
    scheme: 'μόνο http και https',
    noHost: 'λείπει το όνομα κεντρικού υπολογιστή',
    credentials: 'όνομα χρήστη ή κωδικός πρόσβασης μέσα στη διεύθυνση',
    tooLong: 'πολύ μεγάλη',
  } satisfies Record<UrlReason, string>,
  preset: 'Προρύθμιση',
  presets: {
    best: 'Καλύτερο βίντεο',
    video1080mp4: 'Βίντεο έως 1080p (mp4)',
    audioMp3: 'Μόνο ήχος (mp3)',
    audioBest: 'Μόνο ήχος (αρχικός, m4a/opus)',
  } satisfies Record<BuiltinPresetId, string>,
  presetCustom: '(δική μου επιλογή)',
  ownPreset: (label: string) => `${label} (url-download.json)`,
  ownPresetNote: 'Αυτή η προρύθμιση ορίζει η ίδια τη μορφή και την ποιότητα.',
  presetGone: 'Η προρύθμιση δεν υπάρχει πλέον στο url-download.json.',
  presetProblems: (n: number, file: string) =>
    n === 1
      ? `Απορρίφθηκε 1 προρύθμιση στο ${file}:`
      : `Απορρίφθηκαν ${n} προρυθμίσεις στο ${file}:`,
  presetReason: (id: string, reason: string, option: string) =>
    `${id || '?'}: ${reason}${option ? ` (${option})` : ''}`,
  presetReasons: {
    id: 'μη έγκυρο id',
    label: 'χωρίς ετικέτα',
    duplicate: 'το id χρησιμοποιείται δύο φορές',
    tooManyArgs: 'πάρα πολλά ορίσματα',
    notAllowed: 'η επιλογή δεν επιτρέπεται',
    missingValue: 'λείπει η τιμή',
    badValue: 'η τιμή δεν επιτρέπεται',
    unexpectedValue: 'δεν παίρνει τιμή',
  } as Readonly<Record<string, string>>,
  presetFileBroken: 'Δεν ήταν δυνατή η ανάγνωση του url-download.json, το αρχείο τέθηκε στην άκρη.',
  content: 'Περιεχόμενο',
  video: 'Βίντεο',
  audioOnly: 'μόνο ήχος',
  maxHeight: 'Το πολύ',
  anyHeight: 'οποιοδήποτε',
  height: (h: number) => `${h}p`,
  container: 'Περιέκτης',
  containerAuto: 'όπως παρέχεται',
  containerPrefer: (name: string) => `${name} (κατά προτίμηση)`,
  audio: 'Ήχος',
  audioBest: 'αρχικός',
  template: 'Όνομα αρχείου',
  templateFields: 'Πεδία για το όνομα',
  templateHelp:
    'Πεδία: %(title)s, %(id)s, %(uploader)s, %(upload_date>%Y-%m-%d)s, %(playlist_index)02d, %(ext)s. Για συντόμευση ενός μεγάλου τίτλου: %(title).100B.',
  example: (name: string) => `π.χ. «${name}»`,
  templateReason: {
    empty: 'Το πρότυπο είναι κενό.',
    tooLong: 'Το πρότυπο είναι πολύ μεγάλο.',
    separator: 'Χωρίς «/» ή «\\» – τα αρχεία αποθηκεύονται πάντα στον φάκελο προορισμού.',
    escape:
      'Χωρίς «..», «~», «$», «:» ή «-» στην αρχή – το αρχείο πρέπει να μείνει στον φάκελο προορισμού.',
    character: 'Ένας χαρακτήρας που δεν μπορεί να υπάρχει σε ονόματα αρχείων.',
    field: 'Ένα «%» που δεν είναι πεδίο όπως %(title)s.',
    extension: 'Το πρότυπο πρέπει να τελειώνει με .%(ext)s (και να έχει πριν ένα όνομα).',
  } satisfies Record<TemplateReason, string>,
  playlist: 'Λίστα αναπαραγωγής',
  playlistNo: 'μόνο το βίντεο του URL',
  playlistYes: 'ολόκληρη η λίστα αναπαραγωγής',
  playlistSubfolder: 'ένας φάκελος ανά λίστα αναπαραγωγής',
  extras: 'Πρόσθετα',
  subtitles: 'Υπότιτλοι',
  subLangs: 'Γλώσσες υποτίτλων',
  subLangsBad: 'Γλώσσες όπως «en» ή «de,en».',
  embedThumbnail: 'Ενσωμάτωση μικρογραφίας',
  embedMetadata: 'Ενσωμάτωση μεταδεδομένων',
  overwrite: 'Αντικατάσταση υπαρχόντων αρχείων',
  login: 'Είσοδος με λογαριασμό',
  cookies: 'Cookies από πρόγραμμα περιήγησης',
  cookiesNone: 'κανένα',
  cookiesHint:
    'Το yt-dlp διαβάζει τα cookies αυτού του προγράμματος περιήγησης, για να κατεβάσει ό,τι χρειάζεται είσοδο με τον λογαριασμό σας. Το σύστημα ίσως ζητήσει πρόσβαση στην κλειδοθήκη.',
  needsFfmpeg: 'χρειάζεται ffmpeg',
  noFfmpeg: 'Το ffmpeg δεν βρέθηκε: μόνο ήχος, mp4/mkv και ενσωμάτωση δεν είναι διαθέσιμα.',
  noJsRuntime:
    'Δεν βρέθηκε περιβάλλον εκτέλεσης JavaScript (deno ή node) – το YouTube χρειάζεται ένα.',
  jsTooOld: (name: string, version: string) =>
    `Το ${name} ${version} είναι πολύ παλιό για το yt-dlp – το YouTube χρειάζεται νεότερο.`,
  outdated: (version: string) =>
    `Το yt-dlp ${version} είναι παλαιότερο από 90 ημέρες – οι ιστότοποι αλλάζουν, ενημερώστε το με τον διαχειριστή πακέτων σας.`,
  toolState: {
    ok: 'βρέθηκε',
    missing: 'δεν βρέθηκε',
    tooOld: 'πολύ παλιό',
    failed: 'δεν ξεκινά',
  } satisfies Record<ToolState, string>,
  tool: (name: string, version: string, state: string) =>
    version ? `${name} ${version} – ${state}` : `${name} – ${state}`,
  jsRuntime: 'Περιβάλλον εκτέλεσης JavaScript',
  rescan: 'Νέα αναζήτηση',
  copyCommand: 'Αντιγραφή εντολής',
  commandCopied: (shell: string) => `Η εντολή για ${shell} βρίσκεται στο πρόχειρο.`,
  commandNotForShell:
    'Το cmd.exe δεν μπορεί να δεχτεί με ασφάλεια αυτή την εντολή (αναπτύσσει το «%…%» ακόμη και μέσα σε εισαγωγικά). Επιλέξτε PowerShell στις Ρυθμίσεις → Κέλυφος και αντιγράψτε ξανά – δεν αντιγράφηκε τίποτα.',
  yourShell: 'το κέλυφός σας (sh, zsh, bash)',
  targetByMcp: (client: string) =>
    `Το «${client}» άνοιξε αυτόν τον φάκελο μέσω MCP – ελέγξτε τον προορισμό πριν από τη λήψη.`,
  missingTitle: 'Το yt-dlp δεν βρέθηκε',
  missingIntro:
    'Αυτό το παράθυρο χρησιμοποιεί το πρόγραμμα yt-dlp, που δεν αποτελεί μέρος του Files and Folders. Εγκαταστήστε το και επιλέξτε «Νέα αναζήτηση»:',
  missingFailed: (path: string) => `Το yt-dlp βρέθηκε αλλά δεν ξεκινά: ${path}`,
  missingConfigured:
    'Η διαδρομή που έχει οριστεί στις ρυθμίσεις για το yt-dlp δεν οδηγεί σε πρόγραμμα.',
  installMac: 'macOS (Homebrew)',
  installWindows: 'Windows (winget)',
  installLinux: 'Linux / οποιοδήποτε σύστημα (pipx)',
  projectPage: 'Σελίδα του έργου',
  missingSetting:
    'Είναι εγκατεστημένο αλλού; Ορίστε την πλήρη διαδρομή στις Ρυθμίσεις → Εργαλεία → «yt-dlp (Λήψη από URL)».',
  rights: 'Εσείς είστε υπεύθυνοι να έχετε το δικαίωμα λήψης του περιεχομένου.',
  cancel: 'Ακύρωση',
  start: 'Λήψη',
  started: (n: number) => `Ξεκίνησε η λήψη από ${n} URL.`,
  done: (f: number, present: number) =>
    `Η λήψη ολοκληρώθηκε: ${files(f)}${
      present > 0 ? ` (${present} ${present === 1 ? 'υπήρχε' : 'υπήρχαν'} ήδη)` : ''
    }.`,
  doneWithErrors: (failed: number) =>
    failed === 1
      ? 'Η λήψη ολοκληρώθηκε – απέτυχε 1 URL (δείτε τις Εργασίες).'
      : `Η λήψη ολοκληρώθηκε – απέτυχαν ${failed} URL (δείτε τις Εργασίες).`,
  failed: (reason: string) => `Η λήψη απέτυχε: ${reason}`,
  cancelled:
    'Η λήψη ακυρώθηκε – τα αρχεία που είχαν ξεκινήσει μένουν ως .part και συνεχίζονται την επόμενη φορά.',
};
