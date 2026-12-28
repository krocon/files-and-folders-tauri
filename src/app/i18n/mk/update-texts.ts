import type { UPDATE_EN } from '../../features/update/update-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const update: PartialTranslation<typeof UPDATE_EN> = {
  title: 'Провери за ажурирања',
  checking: 'GitHub се прашува за најновата верзија…',
  upToDate: (v: string) => `Ја имате најновата верзија (${v}).`,
  available: (v: string) => `Достапна е верзијата ${v}.`,
  yours: (v: string) => `Вие ја имате верзијата ${v}.`,
  published: (date: string) => `Објавена на ${date}.`,
  notes: 'Белешки за изданието',
  notesCut: '(скратено – целосните белешки се на страницата на изданието)',
  skipped: 'Избравте да ја прескокнете оваа верзија.',
  failed: 'Проверката не успеа.',
  privacy: 'Едно барање до GitHub, без лични податоци.',
  openPage: 'Отвори ја страницата на изданието',
  skip: 'Прескокни ја оваа верзија',
  unskip: 'Потсети ме повторно',
  retry: 'Обиди се повторно',
  close: 'Затвори',
  hint: (v: string) => `Достапна е Files and Folders ${v}.`,
  details: 'Детали…',
  dismiss: 'Скриј',
  aboutCheck: 'Провери за ажурирања',
};
