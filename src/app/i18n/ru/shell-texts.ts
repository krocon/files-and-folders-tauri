import type { PartialTranslation } from '../../core/i18n/i18n';
import type { SHELL_EN } from '../../features/shell/shell-texts';

function ru(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n);
  const m10 = a % 10;
  const m100 = a % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
}

/** Русские тексты строки оболочки (design 021). */
export const shell: PartialTranslation<typeof SHELL_EN> = {
  region: 'Оболочка',
  input: 'Команда оболочки',
  placeholder: 'Введите команду оболочки',
  placeholderArchive: 'Недоступно внутри архива',
  placeholderNoFolder: 'В этой панели не открыта папка',
  placeholderDisabled: 'Строка оболочки отключена в настройках',
  suggestions: 'Команды из истории',
  output: 'Вывод оболочки',
  stop: 'Остановить',
  stopTitle: 'Остановить команду (Esc)',
  copy: 'Копировать',
  copyTitle: 'Копировать вывод',
  clear: 'Очистить',
  clearTitle: 'Очистить вывод',
  collapse: 'Скрыть вывод',
  expand: 'Показать вывод',
  resize: 'Высота вывода оболочки',
  running: 'выполняется…',
  interactiveHint:
    'Интерактивным программам (vim, ssh, top) нужен терминал: Открыть терминал здесь.',
  trimmed: '… более старые строки были удалены',
  dropped: (kb) => `… пропущено ${kb} КБ вывода`,
  exitCode: (code) => `Код выхода ${code}`,
  signal: (sig) => `Завершено по сигналу ${sig}`,
  cancelled: 'Отменено',
  stillRunning: 'Команда ещё выполняется – Esc отменит её.',
  finished: (code) =>
    code === 0 || code === null
      ? 'Команда завершена.'
      : `Команда завершена с кодом выхода ${code}.`,
  copied: 'Вывод скопирован.',
  loginEnvUnavailable: (reason) =>
    `Не удалось прочитать PATH оболочки входа (${reason}); используется PATH приложения и стандартные пути. Настройки → Оболочка.`,
  loginEnvReasons: {
    timeout: 'нет ответа в течение 10 с',
    noEof: 'оболочка завершилась, но запущенная ею программа удерживает вывод открытым',
    exitStatus: 'оболочка завершилась с ошибкой, не выведя окружение',
    incomplete: 'оболочка завершилась, не выведя окружение',
    noPath: 'в её окружении нет переменной PATH',
    spawn: 'не удалось запустить оболочку',
    tooLarge: 'слишком большой вывод',
    notPosix: 'не POSIX-оболочка',
    unknown: 'неизвестная причина',
  },
  loginModes: {
    login: 'оболочка входа',
    loginInteractive: 'оболочка входа с .zshrc/.bashrc',
  },
  loginStatusOff: 'PATH оболочки входа: выключен (Настройки → Оболочка).',
  loginStatusNotPosix: 'PATH оболочки входа: не используется в этой системе.',
  loginStatusRunning: (shell) => `PATH оболочки входа: опрос ${shell} …`,
  loginStatusOk: (shell, mode, ms, entries) =>
    `PATH оболочки входа: прочитан из ${shell} (${mode}) за ${ms} мс, ${entries} ${ru(entries, 'запись', 'записи', 'записей')}.`,
  loginStatusFailed: (shell, mode, reason, ms) =>
    `PATH оболочки входа: не прочитан из ${shell} (${mode}): ${reason}, спустя ${ms} мс. Команды используют PATH приложения и стандартные пути.`,
};
