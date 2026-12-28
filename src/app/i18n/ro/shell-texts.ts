import type { SHELL_EN } from '../../features/shell/shell-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted } from './words';

export const shell: PartialTranslation<typeof SHELL_EN> = {
  region: 'Shell',
  input: 'Comandă shell',
  placeholder: 'Introduceți o comandă shell',
  placeholderArchive: 'Indisponibil în interiorul unei arhive',
  placeholderNoFolder: 'Acest panou nu afișează niciun dosar',
  placeholderDisabled: 'Bara shell este dezactivată în setări',
  suggestions: 'Comenzi din istoric',
  output: 'Ieșirea shell-ului',
  stop: 'Oprește',
  stopTitle: 'Oprește comanda (Esc)',
  copy: 'Copiază',
  copyTitle: 'Copiază ieșirea',
  clear: 'Golește',
  clearTitle: 'Golește ieșirea',
  collapse: 'Ascunde ieșirea',
  expand: 'Afișează ieșirea',
  resize: 'Înălțimea ieșirii shell-ului',
  running: 'în curs…',
  interactiveHint:
    'Programele interactive (vim, ssh, top) au nevoie de un terminal: „Deschide terminalul aici”.',
  trimmed: '… liniile mai vechi au fost eliminate',
  dropped: (kb: number) => `… ${kb} KB din ieșire au fost omiși`,
  exitCode: (code: number) => `Cod de ieșire ${code}`,
  signal: (sig: number) => `Încheiat de semnalul ${sig}`,
  cancelled: 'Anulată',
  stillRunning: 'O comandă este încă în curs – Esc o anulează.',
  finished: (code: number | null) =>
    code === 0 || code === null
      ? 'Comandă încheiată.'
      : `Comandă încheiată cu codul de ieșire ${code}.`,
  copied: 'Ieșirea a fost copiată.',
  loginEnvUnavailable: (reason: string) =>
    `PATH-ul shell-ului de login nu a putut fi citit (${reason}); se folosesc PATH-ul aplicației și locațiile standard. Setări → Shell.`,
  loginEnvReasons: {
    timeout: 'niciun răspuns în 10 s',
    noEof: 'shell-ul s-a încheiat, dar un program pornit de el ține ieșirea deschisă',
    exitStatus: 'shell-ul s-a încheiat cu o eroare înainte de a-și afișa mediul',
    incomplete: 'shell-ul s-a încheiat înainte de a-și afișa mediul',
    noPath: 'mediul lui nu are PATH',
    spawn: 'shell-ul nu a putut fi pornit',
    tooLarge: 'prea multă ieșire',
    notPosix: 'nu este un shell POSIX',
    unknown: 'motiv necunoscut',
  } as Readonly<Record<string, string>>,
  loginModes: {
    login: 'shell de login',
    loginInteractive: 'shell de login cu .zshrc/.bashrc',
  } as Readonly<Record<string, string>>,
  loginStatusOff: 'PATH de login: dezactivat (Setări → Shell).',
  loginStatusNotPosix: 'PATH de login: nu se folosește pe acest sistem.',
  loginStatusRunning: (shell: string) => `PATH de login: ${shell} este încă interogat …`,
  loginStatusOk: (shell: string, mode: string, ms: number, entries: number) =>
    `PATH de login: citit din ${shell} (${mode}) în ${ms} ms, ${counted('intrare', 'intrări')(entries)}.`,
  loginStatusFailed: (shell: string, mode: string, reason: string, ms: number) =>
    `PATH de login: necitit din ${shell} (${mode}): ${reason}, după ${ms} ms. Comenzile folosesc PATH-ul aplicației și locațiile standard.`,
};
