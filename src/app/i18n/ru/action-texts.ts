import type { PartialTranslation } from '../../core/i18n/i18n';
import type { ACTION_EN } from '../../core/actions/action-texts';

/** Русские сообщения системы действий и сочетаний клавиш (design 015). */
export const actionMessages: PartialTranslation<typeof ACTION_EN> = {
  defaultKeymap: 'Стандартные сочетания',
  shortcutFile: 'Файл сочетаний',
  invalidShortcut: (source, raw, action) =>
    `${source}: «${raw}» для действия «${action}» не является допустимым сочетанием клавиш.`,
  reservedShortcut: (source, shortcut, action) =>
    `${source}: сочетание ${shortcut} для действия «${action}» зарезервировано и было проигнорировано.`,
  unknownDefault: (id) => `Стандартные сочетания: неизвестное действие «${id}».`,
  unknownOverride: (id) => `Файл сочетаний: неизвестное действие «${id}» было проигнорировано.`,
  conflict: (s, owner, action) =>
    `Сочетание ${s} назначено действиям «${owner}» и «${action}»; оно остаётся за «${owner}».`,
  chordWins: (s, action, chord, owner) =>
    `Сочетание ${s} для действия «${action}» не работает: с него начинается ${chord} («${owner}»).`,
  extraInvalid: (label, shortcut) => `${label}: сочетание «${shortcut}» недопустимо.`,
  extraTaken: (label, shortcut, owner) => `${label}: сочетание ${shortcut} уже занято: «${owner}».`,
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
