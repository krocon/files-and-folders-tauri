import type { SHELL_EN } from '../../features/shell/shell-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries as entriesOf } from './words';

export const shell: PartialTranslation<typeof SHELL_EN> = {
  region: 'Cragen',
  input: 'Gorchymyn cragen',
  placeholder: 'Rhowch orchymyn cragen',
  placeholderArchive: 'Ddim ar gael y tu mewn i archif',
  placeholderNoFolder: 'Nid yw’r panel hwn yn dangos ffolder',
  placeholderDisabled: 'Mae’r bar cragen wedi’i ddiffodd yn y gosodiadau',
  suggestions: 'Gorchmynion o’r hanes',
  output: 'Allbwn y gragen',
  stop: 'Stopio',
  stopTitle: 'Stopio’r gorchymyn (Esc)',
  copy: 'Copïo',
  copyTitle: 'Copïo’r allbwn',
  clear: 'Clirio',
  clearTitle: 'Clirio’r allbwn',
  collapse: 'Cuddio’r allbwn',
  expand: 'Dangos yr allbwn',
  resize: 'Uchder allbwn y gragen',
  running: 'yn rhedeg…',
  interactiveHint:
    'Mae angen terfynell ar raglenni rhyngweithiol (vim, ssh, top): Agor terfynell yma.',
  trimmed: '… tynnwyd llinellau hŷn',
  dropped: (kb: number) => `… hepgorwyd ${kb} KB o allbwn`,
  exitCode: (code: number) => `Cod gadael ${code}`,
  signal: (sig: number) => `Terfynwyd gan signal ${sig}`,
  cancelled: 'Canslwyd',
  stillRunning: 'Mae gorchymyn yn dal i redeg – mae Esc yn ei ganslo.',
  finished: (code: number | null) =>
    code === 0 || code === null
      ? 'Gorffennodd y gorchymyn.'
      : `Gorffennodd y gorchymyn gyda chod gadael ${code}.`,
  copied: 'Copïwyd yr allbwn.',
  loginEnvUnavailable: (reason: string) =>
    `Methwyd darllen PATH y gragen fewngofnodi (${reason}); defnyddir PATH yr ap a’r lleoliadau safonol. Gosodiadau → Cragen.`,
  loginEnvReasons: {
    timeout: 'dim ateb o fewn 10 e',
    noEof: 'daeth y gragen i ben, ond mae rhaglen a gychwynnwyd ganddi’n cadw’r allbwn ar agor',
    exitStatus: 'daeth y gragen i ben gyda gwall cyn iddi argraffu ei hamgylchedd',
    incomplete: 'daeth y gragen i ben cyn iddi argraffu ei hamgylchedd',
    noPath: 'nid oes PATH yn ei hamgylchedd',
    spawn: 'methwyd cychwyn y gragen',
    tooLarge: 'gormod o allbwn',
    notPosix: 'nid cragen POSIX',
    unknown: 'rheswm anhysbys',
  } as Readonly<Record<string, string>>,
  loginModes: {
    login: 'cragen fewngofnodi',
    loginInteractive: 'cragen fewngofnodi gyda .zshrc/.bashrc',
  } as Readonly<Record<string, string>>,
  loginStatusOff: 'PATH mewngofnodi: i ffwrdd (Gosodiadau → Cragen).',
  loginStatusNotPosix: 'PATH mewngofnodi: nis defnyddir ar y system hon.',
  loginStatusRunning: (shell: string) => `PATH mewngofnodi: yn dal i holi ${shell} …`,
  loginStatusOk: (shell: string, mode: string, ms: number, entries: number) =>
    `PATH mewngofnodi: darllenwyd o ${shell} (${mode}) mewn ${ms} ms, ${entriesOf(entries)}.`,
  loginStatusFailed: (shell: string, mode: string, reason: string, ms: number) =>
    `PATH mewngofnodi: ni ddarllenwyd o ${shell} (${mode}): ${reason}, ar ôl ${ms} ms. Mae gorchmynion yn defnyddio PATH yr ap a’r lleoliadau safonol.`,
};
