import type { UPDATE_EN } from '../../features/update/update-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the update check (075). */
export const update: PartialTranslation<typeof UPDATE_EN> = {
  title: 'Праверка абнаўленняў',
  checking: 'Запыт апошняй версіі на GitHub…',
  upToDate: (v: string) => `У вас апошняя версія (${v}).`,
  available: (v: string) => `Даступная версія ${v}.`,
  yours: (v: string) => `У вас версія ${v}.`,
  published: (date: string) => `Апублікавана: ${date}.`,
  notes: 'Што новага',
  notesCut: '(скарочана – поўны тэкст на старонцы выпуску)',
  skipped: 'Вы вырашылі прапусціць гэту версію.',
  failed: 'Праверка не ўдалася.',
  privacy: 'Адзін запыт на GitHub, без асабістых даных.',
  openPage: 'Адкрыць старонку выпуску',
  skip: 'Прапусціць гэту версію',
  unskip: 'Нагадаць зноў',
  retry: 'Паспрабаваць зноў',
  close: 'Закрыць',
  hint: (v: string) => `Даступная новая версія Files and Folders: ${v}.`,
  details: 'Падрабязнасці…',
  dismiss: 'Схаваць',
  aboutCheck: 'Праверыць абнаўленні',
};
