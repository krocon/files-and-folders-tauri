import type { UPDATE_EN } from '../../features/update/update-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the update check (075). */
export const update: PartialTranslation<typeof UPDATE_EN> = {
  title: 'Provjeri ažuriranja',
  checking: 'Traženje najnovije verzije na GitHubu…',
  upToDate: (v) => `Imate najnoviju verziju (${v}).`,
  available: (v) => `Dostupna je verzija ${v}.`,
  yours: (v) => `Vaša je verzija ${v}.`,
  published: (date) => `Objavljeno ${date}.`,
  notes: 'Napomene uz izdanje',
  notesCut: '(skraćeno – cijele su napomene na stranici izdanja)',
  skipped: 'Odlučili ste preskočiti ovu verziju.',
  failed: 'Provjera nije uspjela.',
  privacy: 'Jedan zahtjev GitHubu, bez osobnih podataka.',
  openPage: 'Otvori stranicu izdanja',
  skip: 'Preskoči ovu verziju',
  unskip: 'Ponovno me podsjeti',
  retry: 'Pokušaj ponovno',
  close: 'Zatvori',
  hint: (v) => `Dostupna je aplikacija Files and Folders ${v}.`,
  details: 'Pojedinosti…',
  dismiss: 'Odbaci',
  aboutCheck: 'Provjeri ažuriranja',
};
