import type { SHELL_EN } from '../../features/shell/shell-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const shell: PartialTranslation<typeof SHELL_EN> = {
  region: 'Shell',
  input: 'Shell-kommando',
  placeholder: 'Skriv en shell-kommando',
  placeholderArchive: 'Ikke tilgængelig inde i et arkiv',
  placeholderNoFolder: 'Dette panel viser ingen mappe',
  placeholderDisabled: 'Shell-linjen er slået fra i indstillingerne',
  suggestions: 'Kommandoer fra historikken',
  output: 'Shell-output',
  stop: 'Stop',
  stopTitle: 'Stop kommandoen (Esc)',
  copy: 'Kopiér',
  copyTitle: 'Kopiér outputtet',
  clear: 'Ryd',
  clearTitle: 'Ryd outputtet',
  collapse: 'Skjul output',
  expand: 'Vis output',
  resize: 'Shell-outputtets højde',
  running: 'kører…',
  interactiveHint: 'Interaktive programmer (vim, ssh, top) kræver en terminal: Åbn terminal her.',
  trimmed: '… ældre linjer er fjernet',
  dropped: (kb: number) => `… ${kb} KB output udeladt`,
  exitCode: (code: number) => `Afslutningskode ${code}`,
  signal: (sig: number) => `Afsluttet af signal ${sig}`,
  cancelled: 'Annulleret',
  stillRunning: 'En kommando kører stadig – Esc annullerer den.',
  finished: (code: number | null) =>
    code === 0 || code === null
      ? 'Kommandoen er færdig.'
      : `Kommandoen er færdig med afslutningskode ${code}.`,
  copied: 'Outputtet er kopieret.',
  loginEnvUnavailable: (reason: string) =>
    `PATH fra login-shellen kunne ikke læses (${reason}); appens PATH plus standardplaceringer bruges. Indstillinger → Shell.`,
  loginEnvReasons: {
    timeout: 'intet svar inden for 10 s',
    noEof: 'shellen er afsluttet, men et program, den startede, holder outputtet åbent',
    exitStatus: 'shellen sluttede med en fejl, før den udskrev sit miljø',
    incomplete: 'shellen sluttede, før den udskrev sit miljø',
    noPath: 'dens miljø har ingen PATH',
    spawn: 'shellen kunne ikke startes',
    tooLarge: 'for meget output',
    notPosix: 'ikke en POSIX-shell',
    unknown: 'ukendt årsag',
  } as Readonly<Record<string, string>>,
  loginModes: {
    login: 'login-shell',
    loginInteractive: 'login-shell med .zshrc/.bashrc',
  } as Readonly<Record<string, string>>,
  loginStatusOff: 'Login-PATH: slået fra (Indstillinger → Shell).',
  loginStatusNotPosix: 'Login-PATH: bruges ikke på dette system.',
  loginStatusRunning: (shell: string) => `Login-PATH: ${shell} spørges stadig …`,
  loginStatusOk: (shell: string, mode: string, ms: number, entries: number) =>
    `Login-PATH: læst fra ${shell} (${mode}) på ${ms} ms, ${entries} ${entries === 1 ? 'post' : 'poster'}.`,
  loginStatusFailed: (shell: string, mode: string, reason: string, ms: number) =>
    `Login-PATH: ikke læst fra ${shell} (${mode}): ${reason}, efter ${ms} ms. Kommandoer bruger appens PATH plus standardplaceringer.`,
};
