import type { SHELL_EN } from '../../features/shell/shell-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const shell: PartialTranslation<typeof SHELL_EN> = {
  region: 'Κέλυφος',
  input: 'Εντολή κελύφους',
  placeholder: 'Πληκτρολογήστε εντολή κελύφους',
  placeholderArchive: 'Δεν είναι διαθέσιμο μέσα σε αρχειοθήκη',
  placeholderNoFolder: 'Αυτό το πλαίσιο δεν εμφανίζει φάκελο',
  placeholderDisabled: 'Η γραμμή κελύφους είναι απενεργοποιημένη στις ρυθμίσεις',
  suggestions: 'Εντολές από το ιστορικό',
  output: 'Έξοδος κελύφους',
  stop: 'Διακοπή',
  stopTitle: 'Διακοπή της εντολής (Esc)',
  copy: 'Αντιγραφή',
  copyTitle: 'Αντιγραφή της εξόδου',
  clear: 'Εκκαθάριση',
  clearTitle: 'Εκκαθάριση της εξόδου',
  collapse: 'Απόκρυψη εξόδου',
  expand: 'Εμφάνιση εξόδου',
  resize: 'Ύψος της εξόδου κελύφους',
  running: 'εκτελείται…',
  interactiveHint:
    'Τα διαδραστικά προγράμματα (vim, ssh, top) χρειάζονται τερματικό: Άνοιγμα τερματικού εδώ.',
  trimmed: '… αφαιρέθηκαν παλαιότερες γραμμές',
  dropped: (kb: number) => `… παραλείφθηκαν ${kb} KB εξόδου`,
  exitCode: (code: number) => `Κωδικός εξόδου ${code}`,
  signal: (sig: number) => `Τερματίστηκε από το σήμα ${sig}`,
  cancelled: 'Ακυρώθηκε',
  stillRunning: 'Μια εντολή εκτελείται ακόμη – το Esc την ακυρώνει.',
  finished: (code: number | null) =>
    code === 0 || code === null
      ? 'Η εντολή ολοκληρώθηκε.'
      : `Η εντολή ολοκληρώθηκε με κωδικό εξόδου ${code}.`,
  copied: 'Η έξοδος αντιγράφηκε.',
  loginEnvUnavailable: (reason: string) =>
    `Δεν ήταν δυνατή η ανάγνωση του PATH από το κέλυφος σύνδεσης (${reason}). Χρησιμοποιούνται το PATH της εφαρμογής και οι τυπικές θέσεις. Ρυθμίσεις → Κέλυφος.`,
  loginEnvReasons: {
    timeout: 'καμία απάντηση μέσα σε 10 δευτ.',
    noEof: 'το κέλυφος τερματίστηκε, αλλά ένα πρόγραμμα που ξεκίνησε κρατά ανοιχτή την έξοδο',
    exitStatus: 'το κέλυφος τερματίστηκε με σφάλμα πριν εμφανίσει το περιβάλλον του',
    incomplete: 'το κέλυφος τερματίστηκε πριν εμφανίσει το περιβάλλον του',
    noPath: 'το περιβάλλον του δεν έχει PATH',
    spawn: 'δεν ήταν δυνατή η εκκίνηση του κελύφους',
    tooLarge: 'υπερβολικά μεγάλη έξοδος',
    notPosix: 'δεν είναι κέλυφος POSIX',
    unknown: 'άγνωστος λόγος',
  } as Readonly<Record<string, string>>,
  loginModes: {
    login: 'κέλυφος σύνδεσης',
    loginInteractive: 'κέλυφος σύνδεσης με .zshrc/.bashrc',
  } as Readonly<Record<string, string>>,
  loginStatusOff: 'PATH σύνδεσης: ανενεργό (Ρυθμίσεις → Κέλυφος).',
  loginStatusNotPosix: 'PATH σύνδεσης: δεν χρησιμοποιείται σε αυτό το σύστημα.',
  loginStatusRunning: (sh: string) => `PATH σύνδεσης: αναμονή απάντησης από ${sh} …`,
  loginStatusOk: (sh: string, mode: string, ms: number, entries: number) =>
    `PATH σύνδεσης: διαβάστηκε από ${sh} (${mode}) σε ${ms} ms, ${entries} ${entries === 1 ? 'καταχώριση' : 'καταχωρίσεις'}.`,
  loginStatusFailed: (sh: string, mode: string, reason: string, ms: number) =>
    `PATH σύνδεσης: δεν διαβάστηκε από ${sh} (${mode}): ${reason}, μετά από ${ms} ms. Οι εντολές χρησιμοποιούν το PATH της εφαρμογής και τις τυπικές θέσεις.`,
};
