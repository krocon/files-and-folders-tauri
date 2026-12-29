import type { ACTION_EN } from '../../core/actions/action-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Messages of the action system and the keymap (design 015). */
export const actionMessages: PartialTranslation<typeof ACTION_EN> = {
  defaultKeymap: 'Прадвызначаныя спалучэнні клавіш',
  shortcutFile: 'Файл спалучэнняў клавіш',
  invalidShortcut: (source: string, raw: string, id: string) =>
    `${source}: «${raw}» для ${id} – несапраўднае спалучэнне клавіш.`,
  reservedShortcut: (source: string, raw: string, id: string) =>
    `${source}: «${raw}» для ${id} зарэзервавана, таму праігнаравана.`,
  unknownDefault: (id: string) => `Прадвызначаныя спалучэнні клавіш: невядомае дзеянне ${id}.`,
  unknownOverride: (id: string) =>
    `Файл спалучэнняў клавіш: невядомае дзеянне ${id} праігнаравана.`,
  conflict: (s: string, owner: string, id: string) =>
    `Спалучэнне ${s} выкарыстоўваюць ${owner} і ${id}; яно застаецца за ${owner}.`,
  chordBlocked: (first: string, s: string) =>
    `Спалучэнне ${first} блакуе паслядоўнасць клавіш ${s}.`,
  extraInvalid: (label: string, shortcut: string) =>
    `${label}: спалучэнне клавіш «${shortcut}» несапраўднае.`,
  extraTaken: (label: string, shortcut: string, owner: string) =>
    `${label}: спалучэнне клавіш ${shortcut} ужо занята: «${owner}».`,
  comingIn: (label: string, prompt: string) => `${label} – з’явіцца ў промпце ${prompt}.`,
  failed: (label: string, message: string) => `${label}: ${message}`,
  loadFailed: (message: string) => `Не ўдалося загрузіць спалучэнні клавіш: ${message}`,
  saveFailed: (message: string) => `Не ўдалося захаваць спалучэнні клавіш: ${message}`,
  menuFailed: (message: string) => `Меню: ${message}`,
  jobsUnavailable: (message: string) => `Задачы недаступныя: ${message}`,
  themesLoadFailed: (message: string) => `Не ўдалося загрузіць каляровыя схемы: ${message}`,
  themesSaveFailed: (message: string) => `Не ўдалося захаваць каляровыя схемы: ${message}`,
  cancel: 'Скасаваць',
};
