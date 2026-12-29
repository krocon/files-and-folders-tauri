import type { SHELL_EN } from '../../features/shell/shell-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries } from './words';

export const shell: PartialTranslation<typeof SHELL_EN> = {
  region: 'Ljuska',
  input: 'Komanda ljuske',
  placeholder: 'Unesite komandu ljuske',
  placeholderArchive: 'Nije dostupno unutar arhive',
  placeholderNoFolder: 'Ovaj panel ne prikazuje fasciklu',
  placeholderDisabled: 'Traka ljuske je isključena u podešavanjima',
  suggestions: 'Komande iz istorije',
  output: 'Izlaz ljuske',
  stop: 'Zaustavi',
  stopTitle: 'Zaustavi komandu (Esc)',
  copy: 'Kopiraj',
  copyTitle: 'Kopiraj izlaz',
  clear: 'Obriši',
  clearTitle: 'Obriši izlaz',
  collapse: 'Sakrij izlaz',
  expand: 'Prikaži izlaz',
  resize: 'Visina izlaza ljuske',
  running: 'u toku…',
  interactiveHint:
    'Interaktivnim programima (vim, ssh, top) potreban je terminal: „Otvori terminal ovdje“.',
  trimmed: '… stariji redovi su uklonjeni',
  dropped: (kb: number) => `… izostavljeno je ${kb} KB izlaza`,
  exitCode: (code: number) => `Izlazni kod ${code}`,
  signal: (sig: number) => `Okončano signalom ${sig}`,
  cancelled: 'Otkazano',
  stillRunning: 'Komanda je još u toku – Esc je otkazuje.',
  finished: (code: number | null) =>
    code === 0 || code === null
      ? 'Komanda je završena.'
      : `Komanda je završena sa izlaznim kodom ${code}.`,
  copied: 'Izlaz je kopiran.',
  loginEnvUnavailable: (reason: string) =>
    `PATH ljuske za prijavu nije bilo moguće pročitati (${reason}); koristi se PATH aplikacije i standardna mjesta. Podešavanja → Ljuska.`,
  loginEnvReasons: {
    timeout: 'nema odgovora u roku od 10 s',
    noEof: 'ljuska je završila, ali program koji je pokrenula drži izlaz otvorenim',
    exitStatus: 'ljuska je završila sa greškom prije nego što je ispisala svoje okruženje',
    incomplete: 'ljuska je završila prije nego što je ispisala svoje okruženje',
    noPath: 'u njenom okruženju nema promjenljive PATH',
    spawn: 'ljusku nije bilo moguće pokrenuti',
    tooLarge: 'previše izlaza',
    notPosix: 'nije POSIX ljuska',
    unknown: 'nepoznat razlog',
  } as Readonly<Record<string, string>>,
  loginModes: {
    login: 'ljuska za prijavu',
    loginInteractive: 'ljuska za prijavu sa .zshrc/.bashrc',
  } as Readonly<Record<string, string>>,
  loginStatusOff: 'PATH za prijavu: isključeno (Podešavanja → Ljuska).',
  loginStatusNotPosix: 'PATH za prijavu: ne koristi se na ovom sistemu.',
  loginStatusRunning: (sh: string) => `PATH za prijavu: čeka se odgovor ljuske ${sh} …`,
  loginStatusOk: (sh: string, mode: string, ms: number, n: number) =>
    `PATH za prijavu: pročitan iz ${sh} (${mode}) za ${ms} ms, ${entries(n)}.`,
  loginStatusFailed: (sh: string, mode: string, reason: string, ms: number) =>
    `PATH za prijavu: nije pročitan iz ${sh} (${mode}): ${reason}, poslije ${ms} ms. Komande koriste PATH aplikacije i standardna mjesta.`,
};
