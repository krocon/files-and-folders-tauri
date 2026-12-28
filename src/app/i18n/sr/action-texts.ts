import type { ACTION_EN } from '../../core/actions/action-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const actionMessages: PartialTranslation<typeof ACTION_EN> = {
  defaultKeymap: 'Подразумеване пречице',
  shortcutFile: 'Датотека са пречицама',
  invalidShortcut: (source: string, raw: string, id: string) =>
    `${source}: „${raw}“ за ${id} није исправна пречица.`,
  reservedShortcut: (source: string, raw: string, id: string) =>
    `${source}: „${raw}“ за ${id} је резервисано и занемарено је.`,
  unknownDefault: (id: string) => `Подразумеване пречице: непозната радња ${id}.`,
  unknownOverride: (id: string) => `Датотека са пречицама: непозната радња ${id} је занемарена.`,
  conflict: (s: string, owner: string, id: string) =>
    `Пречицу ${s} користе ${owner} и ${id}; задржава је ${owner}.`,
  chordBlocked: (first: string, s: string) => `Пречица ${first} блокира комбинацију ${s}.`,
  extraInvalid: (label: string, shortcut: string) =>
    `${label}: пречица „${shortcut}“ није исправна.`,
  extraTaken: (label: string, shortcut: string, owner: string) =>
    `${label}: пречицу ${shortcut} већ користи „${owner}“.`,
  comingIn: (label: string, prompt: string) => `${label} – стиже у промпту ${prompt}.`,
  failed: (label: string, message: string) => `${label}: ${message}`,
  loadFailed: (message: string) => `Учитавање тастерских пречица није успело: ${message}`,
  saveFailed: (message: string) => `Чување тастерских пречица није успело: ${message}`,
  menuFailed: (message: string) => `Мени: ${message}`,
  jobsUnavailable: (message: string) => `Задаци нису доступни: ${message}`,
  themesLoadFailed: (message: string) => `Учитавање шема боја није успело: ${message}`,
  themesSaveFailed: (message: string) => `Чување шема боја није успело: ${message}`,
  cancel: 'Откажи',
};
