import type { ACTION_EN } from '../../core/actions/action-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const actionMessages: PartialTranslation<typeof ACTION_EN> = {
  defaultKeymap: 'Клавиши по подразбиране',
  shortcutFile: 'Файл с клавишни комбинации',
  invalidShortcut: (source: string, raw: string, id: string) =>
    `${source}: „${raw}“ за ${id} не е валидна клавишна комбинация.`,
  reservedShortcut: (source: string, raw: string, id: string) =>
    `${source}: „${raw}“ за ${id} е запазена и беше пренебрегната.`,
  unknownDefault: (id: string) => `Клавиши по подразбиране: неизвестно действие ${id}.`,
  unknownOverride: (id: string) =>
    `Файл с клавишни комбинации: неизвестното действие ${id} беше пренебрегнато.`,
  conflict: (s: string, owner: string, id: string) =>
    `Комбинацията ${s} се използва от ${owner} и ${id}; остава за ${owner}.`,
  chordBlocked: (first: string, s: string) =>
    `Комбинацията ${first} блокира поредицата от клавиши ${s}.`,
  extraInvalid: (label: string, shortcut: string) =>
    `${label}: клавишната комбинация „${shortcut}“ не е валидна.`,
  extraTaken: (label: string, shortcut: string, owner: string) =>
    `${label}: клавишната комбинация ${shortcut} е заета от „${owner}“.`,
  comingIn: (label: string, prompt: string) => `${label} – предстои с prompt ${prompt}.`,
  failed: (label: string, message: string) => `${label}: ${message}`,
  loadFailed: (message: string) => `Клавишните комбинации не можаха да се заредят: ${message}`,
  saveFailed: (message: string) => `Клавишните комбинации не можаха да се запишат: ${message}`,
  menuFailed: (message: string) => `Меню: ${message}`,
  jobsUnavailable: (message: string) => `Задачите не са достъпни: ${message}`,
  themesLoadFailed: (message: string) => `Цветовите схеми не можаха да се заредят: ${message}`,
  themesSaveFailed: (message: string) => `Цветовите схеми не можаха да се запишат: ${message}`,
  cancel: 'Отказ',
};
