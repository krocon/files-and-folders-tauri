import type { SHELL_EN } from '../../features/shell/shell-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted } from './words';

/** Texts of the shell bar (design 021). */
export const shell: PartialTranslation<typeof SHELL_EN> = {
  region: 'Абалонка',
  input: 'Каманда абалонкі',
  placeholder: 'Увядзіце каманду абалонкі',
  placeholderArchive: 'Унутры архіва недаступна',
  placeholderNoFolder: 'На гэтай панэлі няма адкрытай папкі',
  placeholderDisabled: 'Радок абалонкі выключаны ў наладах',
  suggestions: 'Каманды з гісторыі',
  output: 'Вывад абалонкі',
  stop: 'Спыніць',
  stopTitle: 'Спыніць каманду (Esc)',
  copy: 'Капіяваць',
  copyTitle: 'Капіяваць вывад',
  clear: 'Ачысціць',
  clearTitle: 'Ачысціць вывад',
  collapse: 'Схаваць вывад',
  expand: 'Паказаць вывад',
  resize: 'Вышыня вываду абалонкі',
  running: 'выконваецца…',
  interactiveHint:
    'Інтэрактыўным праграмам (vim, ssh, top) патрэбен тэрмінал: «Адкрыць тэрмінал тут».',
  trimmed: '… старэйшыя радкі прыбраны',
  dropped: (kb: number) => `… прапушчана ${kb} КБ вываду`,
  exitCode: (code: number) => `Код выхаду ${code}`,
  signal: (sig: number) => `Завершана сігналам ${sig}`,
  cancelled: 'Скасавана',
  stillRunning: 'Каманда яшчэ выконваецца – Esc скасоўвае яе.',
  finished: (code: number | null) =>
    code === 0 || code === null
      ? 'Каманда завершана.'
      : `Каманда завершана з кодам выхаду ${code}.`,
  copied: 'Вывад скапіяваны.',
  /** Design 061 E6b: once per run, with the reason (a text of `loginEnvReasons`). */
  loginEnvUnavailable: (reason: string) =>
    `Не ўдалося прачытаць PATH абалонкі ўваходу (${reason}); выкарыстоўваюцца PATH праграмы і стандартныя размяшчэнні. «Налады» → «Абалонка».`,
  /** Reasons by `LoginEnvReason`; the 10 s are `LOGIN_TIMEOUT` in `shell/env.rs`. */
  loginEnvReasons: {
    timeout: 'няма адказу на працягу 10 с',
    noEof: 'абалонка завершылася, але запушчаная ёю праграма трымае вывад адкрытым',
    exitStatus: 'абалонка завершылася з памылкай, перш чым вывела сваё асяроддзе',
    incomplete: 'абалонка завершылася, перш чым вывела сваё асяроддзе',
    noPath: 'у яе асяроддзі няма PATH',
    spawn: 'не ўдалося запусціць абалонку',
    tooLarge: 'занадта шмат вываду',
    notPosix: 'не абалонка POSIX',
    unknown: 'невядомая прычына',
  } as Readonly<Record<string, string>>,
  loginModes: {
    login: 'абалонка ўваходу',
    loginInteractive: 'абалонка ўваходу з .zshrc/.bashrc',
  } as Readonly<Record<string, string>>,
  loginStatusOff: 'PATH уваходу: выключана («Налады» → «Абалонка»).',
  loginStatusNotPosix: 'PATH уваходу: у гэтай сістэме не выкарыстоўваецца.',
  loginStatusRunning: (shell: string) => `PATH уваходу: ${shell} яшчэ апытваецца …`,
  loginStatusOk: (shell: string, mode: string, ms: number, entries: number) =>
    `PATH уваходу: прачытана з ${shell} (${mode}) за ${ms} мс, ${counted('запіс', 'запісы', 'запісаў')(entries)}.`,
  loginStatusFailed: (shell: string, mode: string, reason: string, ms: number) =>
    `PATH уваходу: не прачытана з ${shell} (${mode}): ${reason}, праз ${ms} мс. Каманды выкарыстоўваюць PATH праграмы і стандартныя размяшчэнні.`,
};
