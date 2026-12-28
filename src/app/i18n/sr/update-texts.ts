import type { UPDATE_EN } from '../../features/update/update-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const update: PartialTranslation<typeof UPDATE_EN> = {
  title: 'Провера ажурирања',
  checking: 'Од сервиса GitHub се тражи најновија верзија…',
  upToDate: (v: string) => `Имате најновију верзију (${v}).`,
  available: (v: string) => `Доступна је верзија ${v}.`,
  yours: (v: string) => `Ви имате верзију ${v}.`,
  published: (date: string) => `Објављено ${date}.`,
  notes: 'Белешке о издању',
  notesCut: '(скраћено – потпуне белешке су на страници издања)',
  skipped: 'Изабрали сте да прескочите ову верзију.',
  failed: 'Провера није успела.',
  privacy: 'Један захтев сервису GitHub, без личних података.',
  openPage: 'Отвори страницу издања',
  skip: 'Прескочи ову верзију',
  unskip: 'Подсети ме поново',
  retry: 'Покушај поново',
  close: 'Затвори',
  hint: (v: string) => `Доступан је Files and Folders ${v}.`,
  details: 'Детаљи…',
  dismiss: 'Сакриј',
  aboutCheck: 'Потражи ажурирања',
};
