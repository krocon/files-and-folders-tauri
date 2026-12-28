import type { SHELL_EN } from '../../features/shell/shell-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries as entryWord } from './words';

export const shell: PartialTranslation<typeof SHELL_EN> = {
  region: 'Shell',
  input: 'Naredba shella',
  placeholder: 'Unesite naredbu shella',
  placeholderArchive: 'Nije dostupno unutar arhive',
  placeholderNoFolder: 'Ovaj panel ne prikazuje fasciklu',
  placeholderDisabled: 'Traka shella je isključena u postavkama',
  suggestions: 'Naredbe iz historije',
  output: 'Izlaz shella',
  stop: 'Zaustavi',
  stopTitle: 'Zaustavi naredbu (Esc)',
  copy: 'Kopiraj',
  copyTitle: 'Kopiraj izlaz',
  clear: 'Očisti',
  clearTitle: 'Očisti izlaz',
  collapse: 'Sakrij izlaz',
  expand: 'Prikaži izlaz',
  resize: 'Visina izlaza shella',
  running: 'izvršava se…',
  interactiveHint:
    'Interaktivnim programima (vim, ssh, top) potreban je terminal: Otvori terminal ovdje.',
  trimmed: '… stariji redovi su uklonjeni',
  dropped: (kb: number) => `… izostavljeno ${kb} KB izlaza`,
  exitCode: (code: number) => `Izlazni kod ${code}`,
  signal: (sig: number) => `Prekinuto signalom ${sig}`,
  cancelled: 'Otkazano',
  stillRunning: 'Naredba se još izvršava – Esc je prekida.',
  finished: (code: number | null) =>
    code === 0 || code === null
      ? 'Naredba je završena.'
      : `Naredba je završena s izlaznim kodom ${code}.`,
  copied: 'Izlaz je kopiran.',
  /** Design 061 E6b: once per run, with the reason (a text of `loginEnvReasons`). */
  loginEnvUnavailable: (reason: string) =>
    `PATH prijavnog shella nije moguće pročitati (${reason}); koristi se PATH aplikacije uz standardne lokacije. Postavke → Shell.`,
  /** Reasons by `LoginEnvReason`; the 10 s are `LOGIN_TIMEOUT` in `shell/env.rs`. */
  loginEnvReasons: {
    timeout: 'nema odgovora ni nakon 10 s',
    noEof: 'shell je završio, ali program koji je pokrenuo drži izlaz otvorenim',
    exitStatus: 'shell je završio s greškom prije nego što je ispisao svoje okruženje',
    incomplete: 'shell je završio prije nego što je ispisao svoje okruženje',
    noPath: 'njegovo okruženje nema PATH',
    spawn: 'shell nije moguće pokrenuti',
    tooLarge: 'previše izlaza',
    notPosix: 'nije POSIX shell',
    unknown: 'nepoznat razlog',
  } as Readonly<Record<string, string>>,
  loginModes: {
    login: 'prijavni shell',
    loginInteractive: 'prijavni shell sa .zshrc/.bashrc',
  } as Readonly<Record<string, string>>,
  loginStatusOff: 'PATH prijavnog shella: isključeno (Postavke → Shell).',
  loginStatusNotPosix: 'PATH prijavnog shella: na ovom sistemu se ne koristi.',
  loginStatusRunning: (shell: string) => `PATH prijavnog shella: još se čeka odgovor od ${shell} …`,
  loginStatusOk: (shell: string, mode: string, ms: number, entries: number) =>
    `PATH prijavnog shella: pročitan iz ${shell} (${mode}) za ${ms} ms, ${entryWord(entries)}.`,
  loginStatusFailed: (shell: string, mode: string, reason: string, ms: number) =>
    `PATH prijavnog shella: nije pročitan iz ${shell} (${mode}): ${reason}, nakon ${ms} ms. Naredbe koriste PATH aplikacije uz standardne lokacije.`,
};
