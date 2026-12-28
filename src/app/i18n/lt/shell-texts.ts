import type { SHELL_EN } from '../../features/shell/shell-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const shell: PartialTranslation<typeof SHELL_EN> = {
  region: 'Apvalkalas',
  input: 'Apvalkalo komanda',
  placeholder: 'Įveskite apvalkalo komandą',
  placeholderArchive: 'Archyve neprieinama',
  placeholderNoFolder: 'Šiame skydelyje nerodomas joks aplankas',
  placeholderDisabled: 'Apvalkalo juosta išjungta nustatymuose',
  suggestions: 'Istorijos komandos',
  output: 'Apvalkalo išvestis',
  stop: 'Sustabdyti',
  stopTitle: 'Sustabdyti komandą (Esc)',
  copy: 'Kopijuoti',
  copyTitle: 'Kopijuoti išvestį',
  clear: 'Išvalyti',
  clearTitle: 'Išvalyti išvestį',
  collapse: 'Slėpti išvestį',
  expand: 'Rodyti išvestį',
  resize: 'Apvalkalo išvesties aukštis',
  running: 'vykdoma…',
  interactiveHint:
    'Interaktyviosioms programoms (vim, ssh, top) reikia terminalo: „Atidaryti terminalą čia“.',
  trimmed: '… senesnės eilutės pašalintos',
  dropped: (kb: number) => `… praleista ${kb} KB išvesties`,
  exitCode: (code: number) => `Baigties kodas ${code}`,
  signal: (sig: number) => `Nutraukta signalu ${sig}`,
  cancelled: 'Atšaukta',
  stillRunning: 'Komanda tebevykdoma – Esc ją atšaukia.',
  finished: (code: number | null) =>
    code === 0 || code === null ? 'Komanda baigta.' : `Komanda baigta, baigties kodas ${code}.`,
  copied: 'Išvestis nukopijuota.',
  loginEnvUnavailable: (reason: string) =>
    `Prisijungimo apvalkalo PATH perskaityti nepavyko (${reason}); naudojamas programos PATH ir standartinės vietos. „Nustatymai“ → „Apvalkalas“.`,
  loginEnvReasons: {
    timeout: 'per 10 s neatsakė',
    noEof: 'apvalkalas baigė darbą, bet jo paleista programa laiko išvestį atvirą',
    exitStatus: 'apvalkalas baigė darbą su klaida, dar neišvedęs savo aplinkos',
    incomplete: 'apvalkalas baigė darbą, dar neišvedęs savo aplinkos',
    noPath: 'jo aplinkoje nėra PATH',
    spawn: 'apvalkalo paleisti nepavyko',
    tooLarge: 'per daug išvesties',
    notPosix: 'ne POSIX apvalkalas',
    unknown: 'nežinoma priežastis',
  } as Readonly<Record<string, string>>,
  loginModes: {
    login: 'prisijungimo apvalkalas',
    loginInteractive: 'prisijungimo apvalkalas su .zshrc/.bashrc',
  } as Readonly<Record<string, string>>,
  loginStatusOff: 'Prisijungimo PATH: išjungta („Nustatymai“ → „Apvalkalas“).',
  loginStatusNotPosix: 'Prisijungimo PATH: šioje sistemoje nenaudojama.',
  loginStatusRunning: (name: string) => `Prisijungimo PATH: dar laukiama ${name} atsakymo …`,
  loginStatusOk: (name: string, mode: string, ms: number, n: number) =>
    `Prisijungimo PATH: perskaityta iš ${name} (${mode}) per ${ms} ms, ${n} ${form(n, { one: 'įrašas', few: 'įrašai', other: 'įrašų' })}.`,
  loginStatusFailed: (name: string, mode: string, reason: string, ms: number) =>
    `Prisijungimo PATH: iš ${name} (${mode}) neperskaityta: ${reason}, po ${ms} ms. Komandos naudoja programos PATH ir standartines vietas.`,
};
