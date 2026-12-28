import type { SHELL_EN } from '../../features/shell/shell-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const shell: PartialTranslation<typeof SHELL_EN> = {
  region: 'Kommandolinje',
  input: 'Skallkommando',
  placeholder: 'Skriv inn en skallkommando',
  placeholderArchive: 'Ikke tilgjengelig inne i et arkiv',
  placeholderNoFolder: 'Dette panelet viser ingen mappe',
  placeholderDisabled: 'Kommandolinjen er slått av i innstillingene',
  suggestions: 'Kommandoer fra historikken',
  output: 'Utdata fra kommandolinjen',
  stop: 'Stopp',
  stopTitle: 'Stopp kommandoen (Esc)',
  copy: 'Kopier',
  copyTitle: 'Kopier utdataene',
  clear: 'Tøm',
  clearTitle: 'Tøm utdataene',
  collapse: 'Skjul utdata',
  expand: 'Vis utdata',
  resize: 'Høyden på utdataene fra kommandolinjen',
  running: 'kjører…',
  interactiveHint: 'Interaktive programmer (vim, ssh, top) trenger en terminal: Åpne terminal her.',
  trimmed: '… eldre linjer er fjernet',
  dropped: (kb: number) => `… ${kb} KB utdata er utelatt`,
  exitCode: (code: number) => `Avslutningskode ${code}`,
  signal: (sig: number) => `Avsluttet av signal ${sig}`,
  cancelled: 'Avbrutt',
  stillRunning: 'En kommando kjører fortsatt – Esc avbryter den.',
  finished: (code: number | null) =>
    code === 0 || code === null
      ? 'Kommandoen er ferdig.'
      : `Kommandoen er ferdig med avslutningskode ${code}.`,
  copied: 'Utdataene er kopiert.',
  /** Design 061 E6b: once per run, with the reason (a text of `loginEnvReasons`). */
  loginEnvUnavailable: (reason: string) =>
    `PATH fra innloggingsskallet kunne ikke leses (${reason}); bruker appens PATH pluss standardplasseringer. Innstillinger → Skall.`,
  /** Reasons by `LoginEnvReason`; the 10 s are `LOGIN_TIMEOUT` in `shell/env.rs`. */
  loginEnvReasons: {
    timeout: 'ikke noe svar innen 10 s',
    noEof: 'skallet ble avsluttet, men et program det startet, holder utdataene åpne',
    exitStatus: 'skallet ble avsluttet med en feil før det skrev ut miljøet sitt',
    incomplete: 'skallet ble avsluttet før det skrev ut miljøet sitt',
    noPath: 'miljøet har ingen PATH',
    spawn: 'skallet kunne ikke startes',
    tooLarge: 'for mye utdata',
    notPosix: 'ikke et POSIX-skall',
    unknown: 'ukjent årsak',
  } as Readonly<Record<string, string>>,
  loginModes: {
    login: 'innloggingsskall',
    loginInteractive: 'innloggingsskall med .zshrc/.bashrc',
  } as Readonly<Record<string, string>>,
  loginStatusOff: 'Innloggings-PATH: av (Innstillinger → Skall).',
  loginStatusNotPosix: 'Innloggings-PATH: brukes ikke på dette systemet.',
  loginStatusRunning: (shell: string) => `Innloggings-PATH: venter fortsatt på svar fra ${shell} …`,
  loginStatusOk: (shell: string, mode: string, ms: number, entries: number) =>
    `Innloggings-PATH: lest fra ${shell} (${mode}) på ${ms} ms, ${entries} ${entries === 1 ? 'oppføring' : 'oppføringer'}.`,
  loginStatusFailed: (shell: string, mode: string, reason: string, ms: number) =>
    `Innloggings-PATH: ikke lest fra ${shell} (${mode}): ${reason}, etter ${ms} ms. Kommandoer bruker appens PATH pluss standardplasseringer.`,
};
