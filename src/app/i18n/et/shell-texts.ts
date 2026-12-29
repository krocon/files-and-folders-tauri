import type { SHELL_EN } from '../../features/shell/shell-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const shell: PartialTranslation<typeof SHELL_EN> = {
  region: 'Kest',
  input: 'Kesta käsk',
  placeholder: 'Sisestage kesta käsk',
  placeholderArchive: 'Pole arhiivi sees saadaval',
  placeholderNoFolder: 'See paneel ei näita ühtegi kausta',
  placeholderDisabled: 'Kestarida on sätetes välja lülitatud',
  suggestions: 'Käsud ajaloost',
  output: 'Kesta väljund',
  stop: 'Katkesta',
  stopTitle: 'Katkesta käsk (Esc)',
  copy: 'Kopeeri',
  copyTitle: 'Kopeeri väljund',
  clear: 'Tühjenda',
  clearTitle: 'Tühjenda väljund',
  collapse: 'Peida väljund',
  expand: 'Näita väljundit',
  resize: 'Kesta väljundi kõrgus',
  running: 'töötab…',
  interactiveHint:
    'Interaktiivsed programmid (vim, ssh, top) vajavad terminali: „Ava siin terminal”.',
  trimmed: '… vanemad read eemaldati',
  dropped: (kb: number) => `… väljundist jäeti välja ${kb} KB`,
  exitCode: (code: number) => `Väljumiskood ${code}`,
  signal: (sig: number) => `Lõpetas signaal ${sig}`,
  cancelled: 'Katkestatud',
  stillRunning: 'Eelmine käsk alles töötab – Esc katkestab selle.',
  finished: (code: number | null) =>
    code === 0 || code === null ? 'Käsk lõpetas.' : `Käsk lõpetas väljumiskoodiga ${code}.`,
  copied: 'Väljund on kopeeritud.',
  loginEnvUnavailable: (reason: string) =>
    `Sisselogimiskesta PATH-i ei saanud lugeda (${reason}); kasutatakse rakenduse PATH-i ja tavapäraseid asukohti. Sätted → Kest.`,
  loginEnvReasons: {
    timeout: '10 s jooksul vastust ei tulnud',
    noEof: 'kest lõpetas, kuid selle käivitatud programm hoiab väljundit avatuna',
    exitStatus: 'kest lõpetas veaga enne, kui jõudis oma keskkonna väljastada',
    incomplete: 'kest lõpetas enne, kui jõudis oma keskkonna väljastada',
    noPath: 'selle keskkonnas pole PATH-i',
    spawn: 'kesta ei saanud käivitada',
    tooLarge: 'liiga palju väljundit',
    notPosix: 'pole POSIX-i kest',
    unknown: 'teadmata põhjus',
  } as Readonly<Record<string, string>>,
  loginModes: {
    login: 'sisselogimiskest',
    loginInteractive: 'sisselogimiskest koos failiga .zshrc/.bashrc',
  } as Readonly<Record<string, string>>,
  loginStatusOff: 'Sisselogimise PATH: väljas (Sätted → Kest).',
  loginStatusNotPosix: 'Sisselogimise PATH: selles süsteemis ei kasutata.',
  loginStatusRunning: (shell: string) => `Sisselogimise PATH: vastust alles oodatakse (${shell}) …`,
  loginStatusOk: (shell: string, mode: string, ms: number, entries: number) =>
    `Sisselogimise PATH: loetud kestast ${shell} (${mode}), aeg ${ms} ms, ${entries} ${entries === 1 ? 'kirje' : 'kirjet'}.`,
  loginStatusFailed: (shell: string, mode: string, reason: string, ms: number) =>
    `Sisselogimise PATH: kestast ${shell} (${mode}) ei saanud lugeda: ${reason}, aeg ${ms} ms. Käsud kasutavad rakenduse PATH-i ja tavapäraseid asukohti.`,
};
