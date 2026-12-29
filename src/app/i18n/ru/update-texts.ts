import type { PartialTranslation } from '../../core/i18n/i18n';
import type { UPDATE_EN } from '../../features/update/update-texts';

/** Русские тексты проверки обновлений (075). */
export const update: PartialTranslation<typeof UPDATE_EN> = {
  title: 'Проверить обновления',
  checking: 'Запрос последней версии с GitHub…',
  upToDate: (v) => `У вас установлена последняя версия (${v}).`,
  available: (v) => `Доступна версия ${v}.`,
  yours: (v) => `У вас установлена версия ${v}.`,
  published: (date) => `Опубликовано ${date}.`,
  notes: 'Примечания к выпуску',
  notesCut: '(сокращено – полные примечания на странице выпуска)',
  skipped: 'Вы решили пропустить эту версию.',
  failed: 'Проверка не удалась.',
  privacy: 'Один запрос к GitHub, без личных данных.',
  openPage: 'Открыть страницу выпуска',
  skip: 'Пропустить эту версию',
  unskip: 'Напомнить снова',
  retry: 'Повторить',
  close: 'Закрыть',
  hint: (v) => `Доступна версия Files and Folders ${v}.`,
  details: 'Подробнее…',
  dismiss: 'Скрыть',
  aboutCheck: 'Проверить обновления',
};
