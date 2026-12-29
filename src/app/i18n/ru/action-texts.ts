import type { PartialTranslation } from '../../core/i18n/i18n';
import type { ACTION_EN } from '../../core/actions/action-texts';

/** Русские сообщения системы действий и сочетаний клавиш (design 015). */
export const actionMessages: PartialTranslation<typeof ACTION_EN> = {
  defaultKeymap: 'Стандартные сочетания',
  shortcutFile: 'Файл сочетаний',
  invalidShortcut: (source, raw, id) =>
    `${source}: «${raw}» для ${id} не является допустимым сочетанием клавиш.`,
  reservedShortcut: (source, raw, id) =>
    `${source}: «${raw}» для ${id} зарезервировано и было проигнорировано.`,
  unknownDefault: (id) => `Стандартные сочетания: неизвестное действие ${id}.`,
  unknownOverride: (id) => `Файл сочетаний: неизвестное действие ${id} было проигнорировано.`,
  conflict: (s, owner, id) =>
    `Сочетание ${s} используется для ${owner} и ${id}; оно остаётся за ${owner}.`,
  chordBlocked: (first, s) => `Сочетание ${first} блокирует последовательность ${s}.`,
  extraInvalid: (label, shortcut) => `${label}: сочетание «${shortcut}» недопустимо.`,
  extraTaken: (label, shortcut, owner) => `${label}: сочетание ${shortcut} уже занято «${owner}».`,
  comingIn: (label, prompt) => `${label} – появится в промпте ${prompt}.`,
  failed: (label, message) => `${label}: ${message}`,
  loadFailed: (message) => `Не удалось загрузить сочетания клавиш: ${message}`,
  saveFailed: (message) => `Не удалось сохранить сочетания клавиш: ${message}`,
  menuFailed: (message) => `Меню: ${message}`,
  jobsUnavailable: (message) => `Задачи недоступны: ${message}`,
  themesLoadFailed: (message) => `Не удалось загрузить цветовые схемы: ${message}`,
  themesSaveFailed: (message) => `Не удалось сохранить цветовые схемы: ${message}`,
  cancel: 'Отмена',
};
