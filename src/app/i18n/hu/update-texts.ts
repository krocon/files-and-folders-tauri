import type { UPDATE_EN } from '../../features/update/update-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const update: PartialTranslation<typeof UPDATE_EN> = {
  title: 'Frissítések keresése',
  checking: 'A legújabb verzió lekérdezése a GitHubról…',
  upToDate: (v: string) => `Ön a legújabb verziót használja (${v}).`,
  available: (v: string) => `Új verzió érhető el: ${v}.`,
  yours: (v: string) => `Az Ön verziója: ${v}.`,
  published: (date: string) => `Megjelent: ${date}.`,
  notes: 'Kiadási megjegyzések',
  notesCut: '(rövidítve – a teljes szöveg a kiadás oldalán olvasható)',
  skipped: 'Ön ennek a verziónak a kihagyását választotta.',
  failed: 'Az ellenőrzés nem sikerült.',
  privacy: 'Egyetlen kérés a GitHubnak, személyes adatok nélkül.',
  openPage: 'Kiadás oldalának megnyitása',
  skip: 'Verzió kihagyása',
  unskip: 'Emlékeztessen újra',
  retry: 'Újrapróbálás',
  close: 'Bezárás',
  hint: (v: string) => `Elérhető a Files and Folders új verziója: ${v}.`,
  details: 'Részletek…',
  dismiss: 'Elrejtés',
  aboutCheck: 'Frissítések keresése',
};
