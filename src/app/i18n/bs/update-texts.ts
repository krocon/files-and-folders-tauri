import type { UPDATE_EN } from '../../features/update/update-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const update: PartialTranslation<typeof UPDATE_EN> = {
  title: 'Provjera ažuriranja',
  checking: 'Upit GitHubu za najnoviju verziju…',
  upToDate: (v: string) => `Imate najnoviju verziju (${v}).`,
  available: (v: string) => `Dostupna je verzija ${v}.`,
  yours: (v: string) => `Imate verziju ${v}.`,
  published: (date: string) => `Objavljeno ${date}.`,
  notes: 'Napomene uz izdanje',
  notesCut: '(skraćeno – potpune napomene su na stranici izdanja)',
  skipped: 'Izabrali ste da preskočite ovu verziju.',
  failed: 'Provjera nije uspjela.',
  privacy: 'Jedan zahtjev GitHubu, bez ličnih podataka.',
  openPage: 'Otvori stranicu izdanja',
  skip: 'Preskoči ovu verziju',
  unskip: 'Ponovo me podsjeti',
  retry: 'Pokušaj ponovo',
  close: 'Zatvori',
  hint: (v: string) => `Dostupan je Files and Folders ${v}.`,
  details: 'Detalji…',
  dismiss: 'Sakrij',
  aboutCheck: 'Provjeri ažuriranja',
};
