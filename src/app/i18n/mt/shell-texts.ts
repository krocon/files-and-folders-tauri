import type { SHELL_EN } from '../../features/shell/shell-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted } from './words';

const pathEntries = counted('entrata', 'entrati');

export const shell: PartialTranslation<typeof SHELL_EN> = {
  region: 'Shell',
  input: 'Kmand tax-shell',
  placeholder: 'Daħħal kmand tax-shell',
  placeholderArchive: 'Mhux disponibbli ġewwa arkivju',
  placeholderNoFolder: 'Dan il-pannell ma juri l-ebda folder',
  placeholderDisabled: 'Il-barra tax-shell hija mitfija fis-settings',
  suggestions: 'Kmandi mill-istorja',
  output: 'Output tax-shell',
  stop: 'Waqqaf',
  stopTitle: 'Waqqaf il-kmand (Esc)',
  copy: 'Ikkopja',
  copyTitle: 'Ikkopja l-output',
  clear: 'Battal',
  clearTitle: 'Battal l-output',
  collapse: 'Aħbi l-output',
  expand: 'Uri l-output',
  resize: 'Għoli tal-output tax-shell',
  running: 'għaddej…',
  interactiveHint: 'Programmi interattivi (vim, ssh, top) jeħtieġu terminal: Iftaħ terminal hawn.',
  trimmed: '… linji eqdem tneħħew',
  dropped: (kb: number) => `… ${kb} KB ta’ output tħallew barra`,
  exitCode: (code: number) => `Kodiċi tal-ħruġ ${code}`,
  signal: (sig: number) => `Intemm bis-sinjal ${sig}`,
  cancelled: 'Ikkanċellat',
  stillRunning: 'Għad hemm kmand jaħdem – Esc jikkanċellah.',
  finished: (code: number | null) =>
    code === 0 || code === null ? 'Il-kmand lest.' : `Il-kmand intemm bil-kodiċi tal-ħruġ ${code}.`,
  copied: 'L-output ġie kkopjat.',
  loginEnvUnavailable: (reason: string) =>
    `Il-PATH tal-login shell ma setax jinqara (${reason}); qed jintuża l-PATH tal-app flimkien mal-postijiet standard. Settings → Shell.`,
  loginEnvReasons: {
    timeout: 'l-ebda risposta fi żmien 10 s',
    noEof: 'ix-shell intemmet, iżda programm li bdiet għadu jżomm l-output miftuħ',
    exitStatus: 'ix-shell intemmet bi żball qabel ma stampat l-ambjent tagħha',
    incomplete: 'ix-shell intemmet qabel ma stampat l-ambjent tagħha',
    noPath: 'l-ambjent tagħha m’għandux PATH',
    spawn: 'ix-shell ma setgħetx tinbeda',
    tooLarge: 'wisq output',
    notPosix: 'mhux shell POSIX',
    unknown: 'raġuni mhux magħrufa',
  } as Readonly<Record<string, string>>,
  loginModes: {
    login: 'login shell',
    loginInteractive: 'login shell b’.zshrc/.bashrc',
  } as Readonly<Record<string, string>>,
  loginStatusOff: 'PATH tal-login: mitfi (Settings → Shell).',
  loginStatusNotPosix: 'PATH tal-login: ma jintużax f’din is-sistema.',
  loginStatusRunning: (shell: string) => `PATH tal-login: ${shell} għadha qed tiġi mistoqsija …`,
  loginStatusOk: (shell: string, mode: string, ms: number, entries: number) =>
    `PATH tal-login: inqara minn ${shell} (${mode}) fi ${ms} ms, ${pathEntries(entries)}.`,
  loginStatusFailed: (shell: string, mode: string, reason: string, ms: number) =>
    `PATH tal-login: ma nqarax minn ${shell} (${mode}): ${reason}, wara ${ms} ms. Il-kmandi jużaw il-PATH tal-app flimkien mal-postijiet standard.`,
};
