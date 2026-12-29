import type { SHELL_EN } from '../../features/shell/shell-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the shell bar (design 021). */
export const shell: PartialTranslation<typeof SHELL_EN> = {
  region: 'Shell',
  input: 'Shell-Kommando',
  placeholder: 'Shell-Kommando aginn',
  placeholderArchive: 'An engem Archiv net disponibel',
  placeholderNoFolder: 'Dës Säit weist keen Dossier',
  placeholderDisabled: 'D’Shell-Leescht ass an den Astellungen ausgeschalt',
  suggestions: 'Kommandoen aus dem Verlaf',
  output: 'Shell-Ausgab',
  stop: 'Stoppen',
  stopTitle: 'De Kommando stoppen (Esc)',
  copy: 'Kopéieren',
  copyTitle: 'D’Ausgab kopéieren',
  clear: 'Läschen',
  clearTitle: 'D’Ausgab läschen',
  collapse: 'Ausgab verstoppen',
  expand: 'Ausgab weisen',
  resize: 'Héicht vun der Shell-Ausgab',
  running: 'leeft…',
  interactiveHint:
    'Interaktiv Programmer (vim, ssh, top) brauchen en Terminal: „Terminal hei opmaachen“.',
  trimmed: '… méi al Zeile goufen ewechgeholl',
  dropped: (kb: number) => `… ${kb} KB vun der Ausgab ewechgelooss`,
  exitCode: (code: number) => `Exit-Code ${code}`,
  signal: (sig: number) => `Duerch Signal ${sig} beent`,
  cancelled: 'Ofgebrach',
  stillRunning: 'Et leeft nach e Kommando – Esc brécht en of.',
  finished: (code: number | null) =>
    code === 0 || code === null ? 'Kommando fäerdeg.' : `Kommando fäerdeg, mam Exit-Code ${code}.`,
  copied: 'Ausgab kopéiert.',
  /** Design 061 E6b: once per run, with the reason (a text of `loginEnvReasons`). */
  loginEnvUnavailable: (reason: string) =>
    `De PATH vun der Login-Shell konnt net gelies ginn (${reason}); de PATH vun der App an d’Standardplaze gi benotzt. Astellungen → Shell.`,
  /** Reasons by `LoginEnvReason`; the 10 s are `LOGIN_TIMEOUT` in `shell/env.rs`. */
  loginEnvReasons: {
    timeout: 'keng Äntwert bannent 10 s',
    noEof: 'd’Shell ass fäerdeg, mä e Programm, dee si gestart huet, hält d’Ausgab op',
    exitStatus: 'd’Shell ass mat engem Feeler ofgebrach, ier si hir Ëmgéigend ausginn huet',
    incomplete: 'd’Shell war fäerdeg, ier si hir Ëmgéigend ausginn huet',
    noPath: 'hir Ëmgéigend huet kee PATH',
    spawn: 'd’Shell konnt net gestart ginn',
    tooLarge: 'ze vill Ausgab',
    notPosix: 'keng POSIX-Shell',
    unknown: 'onbekannte Grond',
  } as Readonly<Record<string, string>>,
  loginModes: {
    login: 'Login-Shell',
    loginInteractive: 'Login-Shell mat .zshrc/.bashrc',
  } as Readonly<Record<string, string>>,
  loginStatusOff: 'Login-PATH: aus (Astellungen → Shell).',
  loginStatusNotPosix: 'Login-PATH: gëtt op dësem System net benotzt.',
  loginStatusRunning: (shell: string) => `Login-PATH: ${shell} gëtt nach gefrot …`,
  loginStatusOk: (shell: string, mode: string, ms: number, entries: number) =>
    `Login-PATH: vun ${shell} (${mode}) an ${ms} ms gelies, ${entries === 1 ? '1 Element' : `${entries} Elementer`}.`,
  loginStatusFailed: (shell: string, mode: string, reason: string, ms: number) =>
    `Login-PATH: net vun ${shell} (${mode}) gelies: ${reason}, no ${ms} ms. Kommandoe benotzen de PATH vun der App an d’Standardplazen.`,
};
