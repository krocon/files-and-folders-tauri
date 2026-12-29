import type { ACTION_EN } from '../../core/actions/action-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Messages of the action system and the keymap (design 015). */
export const actionMessages: PartialTranslation<typeof ACTION_EN> = {
  defaultKeymap: 'Типові сполучення клавіш',
  shortcutFile: 'Файл сполучень клавіш',
  invalidShortcut: (source: string, raw: string, action: string) =>
    `${source}: «${raw}» для дії «${action}» – недійсне сполучення клавіш.`,
  reservedShortcut: (source: string, shortcut: string, action: string) =>
    `${source}: сполучення ${shortcut} для дії «${action}» зарезервоване, його проігноровано.`,
  unknownDefault: (id: string) => `Типові сполучення клавіш: невідома дія «${id}».`,
  unknownOverride: (id: string) => `Файл сполучень клавіш: невідому дію «${id}» проігноровано.`,
  conflict: (s: string, owner: string, action: string) =>
    `Сполучення ${s} використовують дії «${owner}» і «${action}»; воно залишається за «${owner}».`,
  chordWins: (s: string, action: string, chord: string, owner: string) =>
    `Сполучення ${s} для дії «${action}» не працює: з нього починається ${chord} («${owner}»).`,
  extraInvalid: (label: string, shortcut: string) =>
    `${label}: сполучення клавіш «${shortcut}» недійсне.`,
  extraTaken: (label: string, shortcut: string, owner: string) =>
    `${label}: сполучення ${shortcut} уже зайняте: «${owner}».`,
  comingIn: (label: string, prompt: string) => `${label} – з’явиться в промпті ${prompt}.`,
  failed: (label: string, message: string) => `${label}: ${message}`,
  loadFailed: (message: string) => `Не вдалося завантажити сполучення клавіш: ${message}`,
  saveFailed: (message: string) => `Не вдалося зберегти сполучення клавіш: ${message}`,
  menuFailed: (message: string) => `Меню: ${message}`,
  jobsUnavailable: (message: string) => `Завдання недоступні: ${message}`,
  themesLoadFailed: (message: string) => `Не вдалося завантажити колірні схеми: ${message}`,
  themesSaveFailed: (message: string) => `Не вдалося зберегти колірні схеми: ${message}`,
  cancel: 'Скасувати',
};
