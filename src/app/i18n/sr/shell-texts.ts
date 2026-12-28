import type { SHELL_EN } from '../../features/shell/shell-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries } from './words';

export const shell: PartialTranslation<typeof SHELL_EN> = {
  region: 'Љуска',
  input: 'Команда љуске',
  placeholder: 'Унесите команду љуске',
  placeholderArchive: 'Није доступно унутар архиве',
  placeholderNoFolder: 'Овај панел не приказује фасциклу',
  placeholderDisabled: 'Трака љуске је искључена у подешавањима',
  suggestions: 'Команде из историје',
  output: 'Излаз љуске',
  stop: 'Заустави',
  stopTitle: 'Заустави команду (Esc)',
  copy: 'Копирај',
  copyTitle: 'Копирај излаз',
  clear: 'Обриши',
  clearTitle: 'Обриши излаз',
  collapse: 'Сакриј излаз',
  expand: 'Прикажи излаз',
  resize: 'Висина излаза љуске',
  running: 'у току…',
  interactiveHint:
    'Интерактивним програмима (vim, ssh, top) потребан је терминал: „Отвори терминал овде“.',
  trimmed: '… старији редови су уклоњени',
  dropped: (kb: number) => `… изостављено је ${kb} KB излаза`,
  exitCode: (code: number) => `Излазни код ${code}`,
  signal: (sig: number) => `Окончано сигналом ${sig}`,
  cancelled: 'Отказано',
  stillRunning: 'Команда је још у току – Esc је отказује.',
  finished: (code: number | null) =>
    code === 0 || code === null
      ? 'Команда је завршена.'
      : `Команда је завршена са излазним кодом ${code}.`,
  copied: 'Излаз је копиран.',
  loginEnvUnavailable: (reason: string) =>
    `PATH љуске за пријаву није било могуће прочитати (${reason}); користи се PATH апликације и стандардна места. Подешавања → Љуска.`,
  loginEnvReasons: {
    timeout: 'нема одговора у року од 10 s',
    noEof: 'љуска је завршила, али програм који је покренула држи излаз отвореним',
    exitStatus: 'љуска је завршила са грешком пре него што је исписала своје окружење',
    incomplete: 'љуска је завршила пре него што је исписала своје окружење',
    noPath: 'у њеном окружењу нема променљиве PATH',
    spawn: 'љуску није било могуће покренути',
    tooLarge: 'превише излаза',
    notPosix: 'није POSIX љуска',
    unknown: 'непознат разлог',
  } as Readonly<Record<string, string>>,
  loginModes: {
    login: 'љуска за пријаву',
    loginInteractive: 'љуска за пријаву са .zshrc/.bashrc',
  } as Readonly<Record<string, string>>,
  loginStatusOff: 'PATH за пријаву: искључено (Подешавања → Љуска).',
  loginStatusNotPosix: 'PATH за пријаву: не користи се на овом систему.',
  loginStatusRunning: (sh: string) => `PATH за пријаву: чека се одговор љуске ${sh} …`,
  loginStatusOk: (sh: string, mode: string, ms: number, n: number) =>
    `PATH за пријаву: прочитан из ${sh} (${mode}) за ${ms} ms, ${entries(n)}.`,
  loginStatusFailed: (sh: string, mode: string, reason: string, ms: number) =>
    `PATH за пријаву: није прочитан из ${sh} (${mode}): ${reason}, после ${ms} ms. Команде користе PATH апликације и стандардна места.`,
};
