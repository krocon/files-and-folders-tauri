import type { SHELL_EN } from '../../features/shell/shell-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const shell: PartialTranslation<typeof SHELL_EN> = {
  region: 'Обвивка',
  input: 'Команда за обвивката',
  placeholder: 'Въведете команда за обвивката',
  placeholderArchive: 'Не е достъпно в архив',
  placeholderNoFolder: 'Този панел не показва папка',
  placeholderDisabled: 'Лентата на обвивката е изключена в настройките',
  suggestions: 'Команди от хронологията',
  output: 'Изход на обвивката',
  stop: 'Спиране',
  stopTitle: 'Спиране на командата (Esc)',
  copy: 'Копиране',
  copyTitle: 'Копиране на изхода',
  clear: 'Изчистване',
  clearTitle: 'Изчистване на изхода',
  collapse: 'Скриване на изхода',
  expand: 'Показване на изхода',
  resize: 'Височина на изхода на обвивката',
  running: 'изпълнява се…',
  interactiveHint:
    'За интерактивни програми (vim, ssh, top) е нужен терминал: „Отваряне на терминал тук“.',
  trimmed: '… по-старите редове бяха премахнати',
  dropped: (kb: number) => `… пропуснати са ${kb} KB от изхода`,
  exitCode: (code: number) => `Код на изход ${code}`,
  signal: (sig: number) => `Прекратена със сигнал ${sig}`,
  cancelled: 'Прекратена',
  stillRunning: 'Още се изпълнява команда – Esc я прекратява.',
  finished: (code: number | null) =>
    code === 0 || code === null
      ? 'Командата приключи.'
      : `Командата приключи с код на изход ${code}.`,
  copied: 'Изходът е копиран.',
  /** Design 061 E6b: once per run, with the reason (a text of `loginEnvReasons`). */
  loginEnvUnavailable: (reason: string) =>
    `PATH на обвивката при вход не можа да се прочете (${reason}); използва се PATH на приложението плюс стандартните места. Настройки → Обвивка.`,
  /** Reasons by `LoginEnvReason`; the 10 s are `LOGIN_TIMEOUT` in `shell/env.rs`. */
  loginEnvReasons: {
    timeout: 'няма отговор до 10 s',
    noEof: 'обвивката приключи, но стартирана от нея програма държи изхода отворен',
    exitStatus: 'обвивката приключи с грешка, преди да изведе средата си',
    incomplete: 'обвивката приключи, преди да изведе средата си',
    noPath: 'в средата ѝ няма PATH',
    spawn: 'обвивката не можа да се стартира',
    tooLarge: 'твърде голям изход',
    notPosix: 'не е POSIX обвивка',
    unknown: 'неизвестна причина',
  } as Readonly<Record<string, string>>,
  loginModes: {
    login: 'обвивка при вход',
    loginInteractive: 'обвивка при вход с .zshrc/.bashrc',
  } as Readonly<Record<string, string>>,
  loginStatusOff: 'PATH при вход: изключено (Настройки → Обвивка).',
  loginStatusNotPosix: 'PATH при вход: не се използва на тази система.',
  loginStatusRunning: (name: string) => `PATH при вход: ${name} още се запитва …`,
  loginStatusOk: (name: string, mode: string, ms: number, n: number) =>
    `PATH при вход: прочетен от ${name} (${mode}) за ${ms} ms, ${n} ${form(n, { one: 'запис', other: 'записа' })}.`,
  loginStatusFailed: (name: string, mode: string, reason: string, ms: number) =>
    `PATH при вход: не е прочетен от ${name} (${mode}): ${reason}, след ${ms} ms. Командите използват PATH на приложението плюс стандартните места.`,
};
