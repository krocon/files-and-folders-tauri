import type { ACTION_EN } from '../../core/actions/action-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const actionMessages: PartialTranslation<typeof ACTION_EN> = {
  defaultKeymap: 'Стандардни кратенки',
  shortcutFile: 'Датотека со кратенки',
  invalidShortcut: (source: string, raw: string, id: string) =>
    `${source}: „${raw}“ за ${id} не е важечка кратенка.`,
  reservedShortcut: (source: string, raw: string, id: string) =>
    `${source}: „${raw}“ за ${id} е резервирана и беше игнорирана.`,
  unknownDefault: (id: string) => `Стандардни кратенки: непознато дејство ${id}.`,
  unknownOverride: (id: string) =>
    `Датотека со кратенки: непознатото дејство ${id} беше игнорирано.`,
  conflict: (s: string, owner: string, id: string) =>
    `Кратенката ${s} ја користат ${owner} и ${id}; ја задржува ${owner}.`,
  chordBlocked: (first: string, s: string) => `Кратенката ${first} ја блокира низата тастери ${s}.`,
  extraInvalid: (label: string, shortcut: string) =>
    `${label}: кратенката „${shortcut}“ не е важечка.`,
  extraTaken: (label: string, shortcut: string, owner: string) =>
    `${label}: кратенката ${shortcut} е зафатена од „${owner}“.`,
  comingIn: (label: string, prompt: string) => `${label} – доаѓа во промпт ${prompt}.`,
  failed: (label: string, message: string) => `${label}: ${message}`,
  loadFailed: (message: string) => `Кратенките на тастатурата не можеа да се вчитаат: ${message}`,
  saveFailed: (message: string) => `Кратенките на тастатурата не можеа да се зачуваат: ${message}`,
  menuFailed: (message: string) => `Мени: ${message}`,
  jobsUnavailable: (message: string) => `Задачите не се достапни: ${message}`,
  themesLoadFailed: (message: string) => `Шемите на бои не можеа да се вчитаат: ${message}`,
  themesSaveFailed: (message: string) => `Шемите на бои не можеа да се зачуваат: ${message}`,
  cancel: 'Откажи',
};
