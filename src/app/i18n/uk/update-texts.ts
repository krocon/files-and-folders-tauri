import type { UPDATE_EN } from '../../features/update/update-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the update check (075). */
export const update: PartialTranslation<typeof UPDATE_EN> = {
  title: 'Перевірка оновлень',
  checking: 'Запит до GitHub про останню версію…',
  upToDate: (v: string) => `У вас остання версія (${v}).`,
  available: (v: string) => `Доступна версія ${v}.`,
  yours: (v: string) => `У вас версія ${v}.`,
  published: (date: string) => `Опубліковано ${date}.`,
  notes: 'Примітки до випуску',
  notesCut: '(скорочено – повні примітки на сторінці випуску)',
  skipped: 'Ви вирішили пропустити цю версію.',
  failed: 'Не вдалося перевірити.',
  privacy: 'Один запит до GitHub, без особистих даних.',
  openPage: 'Відкрити сторінку випуску',
  skip: 'Пропустити цю версію',
  unskip: 'Нагадувати знову',
  retry: 'Спробувати ще раз',
  close: 'Закрити',
  hint: (v: string) => `Доступна версія Files and Folders ${v}.`,
  details: 'Подробиці…',
  dismiss: 'Приховати',
  aboutCheck: 'Перевірити оновлення',
};
