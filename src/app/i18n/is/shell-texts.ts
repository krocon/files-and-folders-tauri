import type { SHELL_EN } from '../../features/shell/shell-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the shell bar (design 021). */
export const shell: PartialTranslation<typeof SHELL_EN> = {
  region: 'Skel',
  input: 'Skeljarskipun',
  placeholder: 'Sláðu inn skeljarskipun',
  placeholderArchive: 'Ekki tiltækt inni í safnskrá',
  placeholderNoFolder: 'Þetta spjald sýnir enga möppu',
  placeholderDisabled: 'Slökkt er á skeljarstikunni í stillingunum',
  suggestions: 'Skipanir úr ferlinum',
  output: 'Úttak skeljar',
  stop: 'Stöðva',
  stopTitle: 'Stöðva skipunina (Esc)',
  copy: 'Afrita',
  copyTitle: 'Afrita úttakið',
  clear: 'Hreinsa',
  clearTitle: 'Hreinsa úttakið',
  collapse: 'Fela úttak',
  expand: 'Sýna úttak',
  resize: 'Hæð á úttaki skeljar',
  running: 'í gangi…',
  interactiveHint: 'Gagnvirk forrit (vim, ssh, top) þurfa útstöð: Opna útstöð hér.',
  trimmed: '… eldri línur voru fjarlægðar',
  dropped: (kb: number) => `… ${kb} KB af úttaki sleppt`,
  exitCode: (code: number) => `Lokakóði ${code}`,
  signal: (sig: number) => `Stöðvað með merki ${sig}`,
  cancelled: 'Hætt við',
  stillRunning: 'Skipun er enn í gangi – Esc hættir við hana.',
  finished: (code: number | null) =>
    code === 0 || code === null ? 'Skipun lokið.' : `Skipun lokið með lokakóða ${code}.`,
  copied: 'Úttak afritað.',
  /** Design 061 E6b: once per run, with the reason (a text of `loginEnvReasons`). */
  loginEnvUnavailable: (reason: string) =>
    `Ekki tókst að lesa PATH innskráningarskeljarinnar (${reason}); PATH forritsins ásamt stöðluðum staðsetningum er notað. Stillingar → Skel.`,
  /** Reasons by `LoginEnvReason`; the 10 s are `LOGIN_TIMEOUT` in `shell/env.rs`. */
  loginEnvReasons: {
    timeout: 'ekkert svar innan 10 sek.',
    noEof: 'skelinni lauk en forrit sem hún ræsti heldur úttakinu opnu',
    exitStatus: 'skelinni lauk með villu áður en hún skrifaði út umhverfið sitt',
    incomplete: 'skelinni lauk áður en hún skrifaði út umhverfið sitt',
    noPath: 'ekkert PATH er í umhverfi hennar',
    spawn: 'ekki tókst að ræsa skelina',
    tooLarge: 'of mikið úttak',
    notPosix: 'ekki POSIX-skel',
    unknown: 'óþekkt ástæða',
  } as Readonly<Record<string, string>>,
  loginModes: {
    login: 'innskráningarskel',
    loginInteractive: 'innskráningarskel með .zshrc/.bashrc',
  } as Readonly<Record<string, string>>,
  loginStatusOff: 'PATH úr innskráningarskel: slökkt (Stillingar → Skel).',
  loginStatusNotPosix: 'PATH úr innskráningarskel: ekki notað á þessu kerfi.',
  loginStatusRunning: (shell: string) =>
    `PATH úr innskráningarskel: enn er beðið eftir svari frá ${shell} …`,
  loginStatusOk: (shell: string, mode: string, ms: number, entries: number) =>
    `PATH úr innskráningarskel: lesið úr ${shell} (${mode}) á ${ms} ms, ${entries} atriði.`,
  loginStatusFailed: (shell: string, mode: string, reason: string, ms: number) =>
    `PATH úr innskráningarskel: ekki lesið úr ${shell} (${mode}): ${reason}, eftir ${ms} ms. Skipanir nota PATH forritsins ásamt stöðluðum staðsetningum.`,
};
