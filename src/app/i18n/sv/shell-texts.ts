import type { SHELL_EN } from '../../features/shell/shell-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the shell bar (design 021). */
export const shell: PartialTranslation<typeof SHELL_EN> = {
  region: 'Skal',
  input: 'Skalkommando',
  placeholder: 'Ange ett skalkommando',
  placeholderArchive: 'Inte tillgängligt i ett arkiv',
  placeholderNoFolder: 'Den här panelen visar ingen mapp',
  placeholderDisabled: 'Skalraden är avstängd i inställningarna',
  suggestions: 'Kommandon från historiken',
  output: 'Skalets utdata',
  stop: 'Stoppa',
  stopTitle: 'Stoppa kommandot (Esc)',
  copy: 'Kopiera',
  copyTitle: 'Kopiera utdata',
  clear: 'Rensa',
  clearTitle: 'Rensa utdata',
  collapse: 'Dölj utdata',
  expand: 'Visa utdata',
  resize: 'Höjd på skalets utdata',
  running: 'körs…',
  interactiveHint: 'Interaktiva program (vim, ssh, top) behöver en terminal: Öppna terminal här.',
  trimmed: '… äldre rader har tagits bort',
  dropped: (kb: number) => `… ${kb} KB utdata har utelämnats`,
  exitCode: (code: number) => `Slutkod ${code}`,
  signal: (sig: number) => `Avslutat av signal ${sig}`,
  cancelled: 'Avbrutet',
  stillRunning: 'Ett kommando körs fortfarande – Esc avbryter det.',
  finished: (code: number | null) =>
    code === 0 || code === null
      ? 'Kommandot är klart.'
      : `Kommandot avslutades med slutkod ${code}.`,
  copied: 'Utdata har kopierats.',
  /** Design 061 E6b: once per run, with the reason (a text of `loginEnvReasons`). */
  loginEnvUnavailable: (reason: string) =>
    `Inloggningsskalets PATH gick inte att läsa (${reason}); appens PATH och standardplatserna används. Inställningar → Skal.`,
  /** Reasons by `LoginEnvReason`; the 10 s are `LOGIN_TIMEOUT` in `shell/env.rs`. */
  loginEnvReasons: {
    timeout: 'inget svar inom 10 s',
    noEof: 'skalet har avslutats, men ett program som det startade håller utmatningen öppen',
    exitStatus: 'skalet avslutades med ett fel innan det skrev ut sin miljö',
    incomplete: 'skalet avslutades innan det skrev ut sin miljö',
    noPath: 'dess miljö har ingen PATH',
    spawn: 'skalet kunde inte startas',
    tooLarge: 'för mycket utdata',
    notPosix: 'inget POSIX-skal',
    unknown: 'okänd orsak',
  } as Readonly<Record<string, string>>,
  loginModes: {
    login: 'inloggningsskal',
    loginInteractive: 'inloggningsskal med .zshrc/.bashrc',
  } as Readonly<Record<string, string>>,
  loginStatusOff: 'Inloggnings-PATH: av (Inställningar → Skal).',
  loginStatusNotPosix: 'Inloggnings-PATH: används inte på det här systemet.',
  loginStatusRunning: (shell: string) => `Inloggnings-PATH: ${shell} tillfrågas fortfarande …`,
  loginStatusOk: (shell: string, mode: string, ms: number, entries: number) =>
    `Inloggnings-PATH: läst från ${shell} (${mode}) på ${ms} ms, ${entries} ${entries === 1 ? 'post' : 'poster'}.`,
  loginStatusFailed: (shell: string, mode: string, reason: string, ms: number) =>
    `Inloggnings-PATH: inte läst från ${shell} (${mode}): ${reason}, efter ${ms} ms. Kommandon använder appens PATH och standardplatserna.`,
};
