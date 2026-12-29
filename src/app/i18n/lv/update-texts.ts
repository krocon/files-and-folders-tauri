import type { UPDATE_EN } from '../../features/update/update-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const update: PartialTranslation<typeof UPDATE_EN> = {
  title: 'Meklēt atjauninājumus',
  checking: 'Vaicā GitHub par jaunāko versiju…',
  upToDate: (v: string) => `Jums ir jaunākā versija (${v}).`,
  available: (v: string) => `Ir pieejama versija ${v}.`,
  yours: (v: string) => `Jums ir versija ${v}.`,
  published: (date: string) => `Publicēta ${date}.`,
  notes: 'Laidiena piezīmes',
  notesCut: '(saīsināts – pilnās piezīmes ir laidiena lapā)',
  skipped: 'Izvēlējāties šo versiju izlaist.',
  failed: 'Pārbaude neizdevās.',
  privacy: 'Viens pieprasījums uz GitHub, bez personas datiem.',
  openPage: 'Atvērt laidiena lapu',
  skip: 'Izlaist šo versiju',
  unskip: 'Atgādināt atkal',
  retry: 'Mēģināt vēlreiz',
  close: 'Aizvērt',
  hint: (v: string) => `Ir pieejama Files and Folders ${v}.`,
  details: 'Detaļas…',
  dismiss: 'Paslēpt',
  aboutCheck: 'Meklēt atjauninājumus',
};
