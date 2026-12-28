import type { SHELL_EN } from '../../features/shell/shell-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries as countEntries } from './words';

export const shell: PartialTranslation<typeof SHELL_EN> = {
  region: 'Blaosc',
  input: 'Ordú blaoisce',
  placeholder: 'Cuir isteach ordú blaoisce',
  placeholderArchive: 'Níl sé ar fáil taobh istigh de chartlann',
  placeholderNoFolder: 'Níl fillteán ar taispeáint sa phainéal seo',
  placeholderDisabled: 'Tá barra na blaoisce casta as sna socruithe',
  suggestions: 'Orduithe ón stair',
  output: 'Aschur na blaoisce',
  stop: 'Stop',
  stopTitle: 'Stop an t-ordú (Esc)',
  copy: 'Cóipeáil',
  copyTitle: 'Cóipeáil an t-aschur',
  clear: 'Glan',
  clearTitle: 'Glan an t-aschur',
  collapse: 'Folaigh an t-aschur',
  expand: 'Taispeáin an t-aschur',
  resize: 'Airde aschur na blaoisce',
  running: 'ag rith…',
  interactiveHint:
    'Tá teirminéal de dhíth ar chláir idirghníomhacha (vim, ssh, top): Oscail teirminéal anseo.',
  trimmed: '… baineadh línte níos sine',
  dropped: (kb: number) => `… fágadh ${kb} KB den aschur ar lár`,
  exitCode: (code: number) => `Cód scortha ${code}`,
  signal: (sig: number) => `Chuir comhartha ${sig} deireadh leis`,
  cancelled: 'Cealaithe',
  stillRunning: 'Tá ordú fós ag rith – cealaíonn Esc é.',
  finished: (code: number | null) =>
    code === 0 || code === null
      ? 'Ordú críochnaithe.'
      : `Ordú críochnaithe le cód scortha ${code}.`,
  copied: 'Cóipeáladh an t-aschur.',
  loginEnvUnavailable: (reason: string) =>
    `Níorbh fhéidir PATH na blaoisce logála isteach a léamh (${reason}); úsáidtear PATH na haipe móide na gnáthshuímh. Socruithe → Blaosc.`,
  loginEnvReasons: {
    timeout: 'gan freagra laistigh de 10 s',
    noEof: 'chríochnaigh an bhlaosc, ach coinníonn clár a thosaigh sí an t-aschur oscailte',
    exitStatus: 'chríochnaigh an bhlaosc le hearráid sular phriontáil sí a timpeallacht',
    incomplete: 'chríochnaigh an bhlaosc sular phriontáil sí a timpeallacht',
    noPath: 'níl PATH ina timpeallacht',
    spawn: 'níorbh fhéidir an bhlaosc a thosú',
    tooLarge: 'an iomarca aschuir',
    notPosix: 'ní blaosc POSIX í',
    unknown: 'cúis anaithnid',
  } as Readonly<Record<string, string>>,
  loginModes: {
    login: 'blaosc logála isteach',
    loginInteractive: 'blaosc logála isteach le .zshrc/.bashrc',
  } as Readonly<Record<string, string>>,
  loginStatusOff: 'PATH logála isteach: casta as (Socruithe → Blaosc).',
  loginStatusNotPosix: 'PATH logála isteach: ní úsáidtear é ar an gcóras seo.',
  loginStatusRunning: (shell: string) =>
    `PATH logála isteach: táthar fós ag fanacht le freagra ó ${shell} …`,
  loginStatusOk: (shell: string, mode: string, ms: number, entries: number) =>
    `PATH logála isteach: léite ó ${shell} (${mode}) i ${ms} ms, ${countEntries(entries)}.`,
  loginStatusFailed: (shell: string, mode: string, reason: string, ms: number) =>
    `PATH logála isteach: níor léadh é ó ${shell} (${mode}): ${reason}, tar éis ${ms} ms. Úsáideann orduithe PATH na haipe móide na gnáthshuímh.`,
};
