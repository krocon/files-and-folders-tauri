import type { SHELL_EN } from '../../features/shell/shell-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const shell: PartialTranslation<typeof SHELL_EN> = {
  region: 'Shell',
  input: 'Shell komandoa',
  placeholder: 'Idatzi shell komandoa',
  placeholderArchive: 'Ez dago erabilgarri artxibo baten barruan',
  placeholderNoFolder: 'Panel honek ez du karpetarik erakusten',
  placeholderDisabled: 'Shell-barra desaktibatuta dago ezarpenetan',
  suggestions: 'Historiako komandoak',
  output: 'Shell-aren irteera',
  stop: 'Gelditu',
  stopTitle: 'Gelditu komandoa (Esc)',
  copy: 'Kopiatu',
  copyTitle: 'Kopiatu irteera',
  clear: 'Garbitu',
  clearTitle: 'Garbitu irteera',
  collapse: 'Ezkutatu irteera',
  expand: 'Erakutsi irteera',
  resize: 'Shell-aren irteeraren altuera',
  running: 'exekutatzen…',
  interactiveHint:
    'Programa interaktiboek (vim, ssh, top) terminal bat behar dute: Ireki terminala hemen.',
  trimmed: '… lerro zaharragoak kendu dira',
  dropped: (kb: number) => `… irteeraren ${kb} KB kanpoan utzi dira`,
  exitCode: (code: number) => `Irteera-kodea: ${code}`,
  signal: (sig: number) => `${sig} seinaleak amaituta`,
  cancelled: 'Bertan behera utzita',
  stillRunning: 'Komando bat exekutatzen ari da oraindik – Esc teklak bertan behera uzten du.',
  finished: (code: number | null) =>
    code === 0 || code === null
      ? 'Komandoa amaitu da.'
      : `Komandoa amaitu da, irteera-kodea: ${code}.`,
  copied: 'Irteera kopiatu da.',
  /** Design 061 E6b: once per run, with the reason (a text of `loginEnvReasons`). */
  loginEnvUnavailable: (reason: string) =>
    `Ezin izan da saio-hasierako shell-aren PATH irakurri (${reason}); aplikazioaren PATH eta ohiko kokalekuak erabiltzen dira. Ezarpenak → Shell.`,
  /** Reasons by `LoginEnvReason`; the 10 s are `LOGIN_TIMEOUT` in `shell/env.rs`. */
  loginEnvReasons: {
    timeout: 'ez da erantzunik izan 10 s igaro arte',
    noEof: 'shell-a amaitu da, baina hark abiarazitako programa batek irteera irekita dauka',
    exitStatus: 'shell-a errore batekin amaitu da bere ingurunea inprimatu baino lehen',
    incomplete: 'shell-a bere ingurunea inprimatu baino lehen amaitu da',
    noPath: 'haren inguruneak ez du PATH aldagairik',
    spawn: 'ezin izan da shell-a abiarazi',
    tooLarge: 'irteera gehiegi',
    notPosix: 'ez da POSIX shell bat',
    unknown: 'arrazoi ezezaguna',
  } as Readonly<Record<string, string>>,
  loginModes: {
    login: 'saio-hasierako shell-a',
    loginInteractive: 'saio-hasierako shell-a .zshrc/.bashrc barne',
  } as Readonly<Record<string, string>>,
  loginStatusOff: 'Saio-hasierako PATH: desaktibatuta (Ezarpenak → Shell).',
  loginStatusNotPosix: 'Saio-hasierako PATH: ez da erabiltzen sistema honetan.',
  loginStatusRunning: (sh: string) =>
    `Saio-hasierako PATH: ${sh} shell-ari galdetzen ari zaio oraindik …`,
  loginStatusOk: (sh: string, mode: string, ms: number, entries: number) =>
    `Saio-hasierako PATH: ${sh} shell-etik irakurri da (${mode}), ${ms} ms, ${entries} sarrera.`,
  loginStatusFailed: (sh: string, mode: string, reason: string, ms: number) =>
    `Saio-hasierako PATH: ezin izan da ${sh} shell-etik irakurri (${mode}): ${reason}, ${ms} ms igaro ondoren. Komandoek aplikazioaren PATH eta ohiko kokalekuak erabiltzen dituzte.`,
};
