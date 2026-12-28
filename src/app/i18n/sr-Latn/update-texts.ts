// Made from ../sr/update-texts.ts by `pnpm i18n:sr-latn` – change the Cyrillic text instead.
import type { UPDATE_EN } from '../../features/update/update-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const update: PartialTranslation<typeof UPDATE_EN> = {
  title: 'Provera ažuriranja',
  checking: 'Od servisa GitHub se traži najnovija verzija…',
  upToDate: (v: string) => `Imate najnoviju verziju (${v}).`,
  available: (v: string) => `Dostupna je verzija ${v}.`,
  yours: (v: string) => `Vi imate verziju ${v}.`,
  published: (date: string) => `Objavljeno ${date}.`,
  notes: 'Beleške o izdanju',
  notesCut: '(skraćeno – potpune beleške su na stranici izdanja)',
  skipped: 'Izabrali ste da preskočite ovu verziju.',
  failed: 'Provera nije uspela.',
  privacy: 'Jedan zahtev servisu GitHub, bez ličnih podataka.',
  openPage: 'Otvori stranicu izdanja',
  skip: 'Preskoči ovu verziju',
  unskip: 'Podseti me ponovo',
  retry: 'Pokušaj ponovo',
  close: 'Zatvori',
  hint: (v: string) => `Dostupan je Files and Folders ${v}.`,
  details: 'Detalji…',
  dismiss: 'Sakrij',
  aboutCheck: 'Potraži ažuriranja',
};
