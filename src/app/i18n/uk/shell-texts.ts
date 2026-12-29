import type { SHELL_EN } from '../../features/shell/shell-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted } from './words';

/** Texts of the shell bar (design 021). */
export const shell: PartialTranslation<typeof SHELL_EN> = {
  region: 'Оболонка',
  input: 'Команда оболонки',
  placeholder: 'Введіть команду оболонки',
  placeholderArchive: 'Недоступно всередині архіву',
  placeholderNoFolder: 'На цій панелі немає відкритої папки',
  placeholderDisabled: 'Рядок оболонки вимкнено в налаштуваннях',
  suggestions: 'Команди з історії',
  output: 'Вивід оболонки',
  stop: 'Зупинити',
  stopTitle: 'Зупинити команду (Esc)',
  copy: 'Копіювати',
  copyTitle: 'Копіювати вивід',
  clear: 'Очистити',
  clearTitle: 'Очистити вивід',
  collapse: 'Сховати вивід',
  expand: 'Показати вивід',
  resize: 'Висота виводу оболонки',
  running: 'виконується…',
  interactiveHint:
    'Інтерактивним програмам (vim, ssh, top) потрібен термінал: «Відкрити термінал тут».',
  trimmed: '… старіші рядки вилучено',
  dropped: (kb: number) => `… пропущено ${kb} КБ виводу`,
  exitCode: (code: number) => `Код виходу ${code}`,
  signal: (sig: number) => `Завершено сигналом ${sig}`,
  cancelled: 'Скасовано',
  stillRunning: 'Команда ще виконується – Esc скасовує її.',
  finished: (code: number | null) =>
    code === 0 || code === null
      ? 'Команду завершено.'
      : `Команду завершено з кодом виходу ${code}.`,
  copied: 'Вивід скопійовано.',
  /** Design 061 E6b: once per run, with the reason (a text of `loginEnvReasons`). */
  loginEnvUnavailable: (reason: string) =>
    `Не вдалося прочитати PATH оболонки входу (${reason}); використовується PATH застосунку та стандартні розташування. «Налаштування» → «Оболонка».`,
  /** Reasons by `LoginEnvReason`; the 10 s are `LOGIN_TIMEOUT` in `shell/env.rs`. */
  loginEnvReasons: {
    timeout: 'немає відповіді протягом 10 с',
    noEof: 'оболонка завершила роботу, але запущена нею програма тримає вивід відкритим',
    exitStatus: 'оболонка завершилася з помилкою, перш ніж вивела своє середовище',
    incomplete: 'оболонка завершилася, перш ніж вивела своє середовище',
    noPath: 'у її середовищі немає PATH',
    spawn: 'не вдалося запустити оболонку',
    tooLarge: 'забагато виводу',
    notPosix: 'не оболонка POSIX',
    unknown: 'невідома причина',
  } as Readonly<Record<string, string>>,
  loginModes: {
    login: 'оболонка входу',
    loginInteractive: 'оболонка входу з .zshrc/.bashrc',
  } as Readonly<Record<string, string>>,
  loginStatusOff: 'PATH входу: вимкнено («Налаштування» → «Оболонка»).',
  loginStatusNotPosix: 'PATH входу: у цій системі не використовується.',
  loginStatusRunning: (shell: string) => `PATH входу: ${shell} ще опитується …`,
  loginStatusOk: (shell: string, mode: string, ms: number, entries: number) =>
    `PATH входу: прочитано з ${shell} (${mode}) за ${ms} мс, ${counted('запис', 'записи', 'записів')(entries)}.`,
  loginStatusFailed: (shell: string, mode: string, reason: string, ms: number) =>
    `PATH входу: не прочитано з ${shell} (${mode}): ${reason}, через ${ms} мс. Команди використовують PATH застосунку та стандартні розташування.`,
};
