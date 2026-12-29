import type { UPDATE_EN } from '../../features/update/update-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const update: PartialTranslation<typeof UPDATE_EN> = {
  title: 'Проверка за актуализации',
  checking: 'Запитване към GitHub за последната версия…',
  upToDate: (v: string) => `Имате последната версия (${v}).`,
  available: (v: string) => `Налична е версия ${v}.`,
  yours: (v: string) => `Вашата версия е ${v}.`,
  published: (date: string) => `Публикувана на ${date}.`,
  notes: 'Бележки към изданието',
  notesCut: '(съкратено – пълните бележки са на страницата на изданието)',
  skipped: 'Избрали сте да пропуснете тази версия.',
  failed: 'Проверката е неуспешна.',
  privacy: 'Една заявка до GitHub, без лични данни.',
  openPage: 'Отваряне на страницата на изданието',
  skip: 'Пропускане на тази версия',
  unskip: 'Напомняне отново',
  retry: 'Нов опит',
  close: 'Затваряне',
  hint: (v: string) => `Налична е Files and Folders ${v}.`,
  details: 'Подробности…',
  dismiss: 'Скриване',
  aboutCheck: 'Проверка за актуализации',
};
