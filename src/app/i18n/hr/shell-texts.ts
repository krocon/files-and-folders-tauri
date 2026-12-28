import type { SHELL_EN } from '../../features/shell/shell-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries as entryCount } from './words';

/** Texts of the shell bar (design 021). */
export const shell: PartialTranslation<typeof SHELL_EN> = {
  region: 'Ljuska',
  input: 'Naredba ljuske',
  placeholder: 'Unesite naredbu ljuske',
  placeholderArchive: 'Nije dostupno u arhivi',
  placeholderNoFolder: 'Ovaj panel ne prikazuje mapu',
  placeholderDisabled: 'Traka ljuske isključena je u postavkama',
  suggestions: 'Naredbe iz povijesti',
  output: 'Ispis ljuske',
  stop: 'Zaustavi',
  stopTitle: 'Zaustavi naredbu (Esc)',
  copy: 'Kopiraj',
  copyTitle: 'Kopiraj ispis',
  clear: 'Očisti',
  clearTitle: 'Očisti ispis',
  collapse: 'Sakrij ispis',
  expand: 'Prikaži ispis',
  resize: 'Visina ispisa ljuske',
  running: 'izvodi se…',
  interactiveHint:
    'Za interaktivne programe (vim, ssh, top) potreban je terminal: Otvori terminal ovdje.',
  trimmed: '… stariji su redci uklonjeni',
  dropped: (kb) => `… izostavljeno ${kb} KB ispisa`,
  exitCode: (code) => `Izlazni kôd ${code}`,
  signal: (sig) => `Završeno signalom ${sig}`,
  cancelled: 'Prekinuto',
  stillRunning: 'Naredba se još izvodi – Esc je prekida.',
  finished: (code) =>
    code === 0 || code === null
      ? 'Naredba je završila.'
      : `Naredba je završila s izlaznim kodom ${code}.`,
  copied: 'Ispis je kopiran.',
  /** Design 061 E6b: once per run, with the reason (a text of `loginEnvReasons`). */
  loginEnvUnavailable: (reason) =>
    `PATH ljuske za prijavu nije se mogao pročitati (${reason}); upotrebljava se PATH aplikacije uz uobičajene lokacije. Postavke → Ljuska.`,
  /** Reasons by `LoginEnvReason`; the 10 s are `LOGIN_TIMEOUT` in `shell/env.rs`. */
  loginEnvReasons: {
    timeout: 'nema odgovora unutar 10 s',
    noEof: 'ljuska je završila, ali program koji je pokrenula drži ispis otvorenim',
    exitStatus: 'ljuska je završila s pogreškom prije nego što je ispisala svoje okruženje',
    incomplete: 'ljuska je završila prije nego što je ispisala svoje okruženje',
    noPath: 'njezino okruženje nema PATH',
    spawn: 'ljuska se nije mogla pokrenuti',
    tooLarge: 'previše ispisa',
    notPosix: 'nije POSIX ljuska',
    unknown: 'nepoznat razlog',
  } as Readonly<Record<string, string>>,
  loginModes: {
    login: 'ljuska za prijavu',
    loginInteractive: 'ljuska za prijavu sa .zshrc/.bashrc',
  } as Readonly<Record<string, string>>,
  loginStatusOff: 'PATH za prijavu: isključeno (Postavke → Ljuska).',
  loginStatusNotPosix: 'PATH za prijavu: ne upotrebljava se na ovom sustavu.',
  loginStatusRunning: (shell) => `PATH za prijavu: upit ljusci ${shell} još traje …`,
  loginStatusOk: (shell, mode, ms, entries) =>
    `PATH za prijavu: pročitano iz ${shell} (${mode}) za ${ms} ms, ${entryCount(entries)}.`,
  loginStatusFailed: (shell, mode, reason, ms) =>
    `PATH za prijavu: nije pročitano iz ${shell} (${mode}): ${reason}, nakon ${ms} ms. Naredbe upotrebljavaju PATH aplikacije uz uobičajene lokacije.`,
};
