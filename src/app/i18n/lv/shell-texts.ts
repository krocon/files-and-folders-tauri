import type { SHELL_EN } from '../../features/shell/shell-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries as countEntries } from './words';

export const shell: PartialTranslation<typeof SHELL_EN> = {
  region: 'Čaula',
  input: 'Čaulas komanda',
  placeholder: 'Ievadiet čaulas komandu',
  placeholderArchive: 'Arhīvā nav pieejama',
  placeholderNoFolder: 'Šajā panelī nav parādīta mape',
  placeholderDisabled: 'Čaulas josla ir izslēgta iestatījumos',
  suggestions: 'Komandas no vēstures',
  output: 'Čaulas izvade',
  stop: 'Apturēt',
  stopTitle: 'Apturēt komandu (Esc)',
  copy: 'Kopēt',
  copyTitle: 'Kopēt izvadi',
  clear: 'Notīrīt',
  clearTitle: 'Notīrīt izvadi',
  collapse: 'Paslēpt izvadi',
  expand: 'Rādīt izvadi',
  resize: 'Čaulas izvades augstums',
  running: 'darbojas…',
  interactiveHint:
    'Interaktīvām programmām (vim, ssh, top) vajadzīgs terminālis: „Atvērt termināli šeit”.',
  trimmed: '… vecākās rindas ir noņemtas',
  dropped: (kb: number) => `… izlaisti ${kb} KB izvades`,
  exitCode: (code: number) => `Izejas kods ${code}`,
  signal: (sig: number) => `Beidzās ar signālu ${sig}`,
  cancelled: 'Atcelts',
  stillRunning: 'Vēl tiek izpildīta komanda – Esc to atceļ.',
  finished: (code: number | null) =>
    code === 0 || code === null ? 'Komanda pabeigta.' : `Komanda pabeigta ar izejas kodu ${code}.`,
  copied: 'Izvade nokopēta.',
  loginEnvUnavailable: (reason: string) =>
    `Pieteikšanās čaulas PATH nevarēja nolasīt (${reason}); tiek izmantots lietotnes PATH un standarta atrašanās vietas. Iestatījumi → Čaula.`,
  loginEnvReasons: {
    timeout: 'nav atbildes 10 s laikā',
    noEof: 'čaula beidza darbu, bet tās palaista programma tur izvadi atvērtu',
    exitStatus: 'čaula beidza darbu ar kļūdu, pirms izvadīja savu vidi',
    incomplete: 'čaula beidza darbu, pirms izvadīja savu vidi',
    noPath: 'tās vidē nav PATH',
    spawn: 'čaulu nevarēja palaist',
    tooLarge: 'pārāk liela izvade',
    notPosix: 'nav POSIX čaula',
    unknown: 'nezināms iemesls',
  } as Readonly<Record<string, string>>,
  loginModes: {
    login: 'pieteikšanās čaula',
    loginInteractive: 'pieteikšanās čaula ar .zshrc/.bashrc',
  } as Readonly<Record<string, string>>,
  loginStatusOff: 'Pieteikšanās PATH: izslēgts (Iestatījumi → Čaula).',
  loginStatusNotPosix: 'Pieteikšanās PATH: šajā sistēmā netiek izmantots.',
  loginStatusRunning: (shell: string) => `Pieteikšanās PATH: vēl gaida atbildi no ${shell} …`,
  loginStatusOk: (shell: string, mode: string, ms: number, entries: number) =>
    `Pieteikšanās PATH: nolasīts no ${shell} (${mode}) ${ms} ms laikā, ${countEntries(entries)}.`,
  loginStatusFailed: (shell: string, mode: string, reason: string, ms: number) =>
    `Pieteikšanās PATH: nav nolasīts no ${shell} (${mode}): ${reason}, pēc ${ms} ms. Komandas izmanto lietotnes PATH un standarta atrašanās vietas.`,
};
