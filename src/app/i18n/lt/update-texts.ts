import type { UPDATE_EN } from '../../features/update/update-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const update: PartialTranslation<typeof UPDATE_EN> = {
  title: 'Ieškoti naujinimų',
  checking: 'GitHub klausiama naujausios versijos…',
  upToDate: (v: string) => `Turite naujausią versiją (${v}).`,
  available: (v: string) => `Yra versija ${v}.`,
  yours: (v: string) => `Jūsų versija – ${v}.`,
  published: (date: string) => `Paskelbta ${date}.`,
  notes: 'Laidos apžvalga',
  notesCut: '(sutrumpinta – visa apžvalga yra laidos puslapyje)',
  skipped: 'Šią versiją pasirinkote praleisti.',
  failed: 'Patikrinti nepavyko.',
  privacy: 'Viena užklausa į GitHub, jokių asmens duomenų.',
  openPage: 'Atidaryti laidos puslapį',
  skip: 'Praleisti šią versiją',
  unskip: 'Vėl priminti',
  retry: 'Bandyti dar kartą',
  close: 'Uždaryti',
  hint: (v: string) => `Yra „Files and Folders“ ${v}.`,
  details: 'Išsamiau…',
  dismiss: 'Slėpti',
  aboutCheck: 'Ieškoti naujinimų',
};
