import type { ACTION_EN } from '../../core/actions/action-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const actionMessages: PartialTranslation<typeof ACTION_EN> = {
  defaultKeymap: 'Подразумеване пречице',
  shortcutFile: 'Датотека са пречицама',
  invalidShortcut: (source: string, raw: string, action: string) =>
    `${source}: „${raw}“ за радњу „${action}“ није исправна пречица.`,
  reservedShortcut: (source: string, shortcut: string, action: string) =>
    `${source}: пречица ${shortcut} за радњу „${action}“ је резервисана и зато је занемарена.`,
  unknownDefault: (id: string) => `Подразумеване пречице: непозната радња „${id}“.`,
  unknownOverride: (id: string) => `Датотека са пречицама: непозната радња „${id}“ је занемарена.`,
  conflict: (s: string, owner: string, action: string) =>
    `Пречицу ${s} користе „${owner}“ и „${action}“; задржава је „${owner}“.`,
  chordWins: (s: string, action: string, chord: string, owner: string) =>
    `Пречица ${s} за радњу „${action}“ не ради: њоме почиње ${chord} („${owner}“).`,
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
