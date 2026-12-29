import type { UPDATE_EN } from '../../features/update/update-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const update: PartialTranslation<typeof UPDATE_EN> = {
  title: 'Se etter oppdateringer',
  checking: 'Spør GitHub om den nyeste versjonen…',
  upToDate: (v: string) => `Du har den nyeste versjonen (${v}).`,
  available: (v: string) => `Versjon ${v} er tilgjengelig.`,
  yours: (v: string) => `Du har versjon ${v}.`,
  published: (date: string) => `Publisert ${date}.`,
  notes: 'Versjonsmerknader',
  notesCut: '(forkortet – de fullstendige merknadene står på utgivelsessiden)',
  skipped: 'Du har valgt å hoppe over denne versjonen.',
  failed: 'Kontrollen mislyktes.',
  privacy: 'Én forespørsel til GitHub, ingen personopplysninger.',
  openPage: 'Åpne utgivelsessiden',
  skip: 'Hopp over denne versjonen',
  unskip: 'Minn meg på det igjen',
  retry: 'Prøv igjen',
  close: 'Lukk',
  hint: (v: string) => `Files and Folders ${v} er tilgjengelig.`,
  details: 'Detaljer…',
  dismiss: 'Skjul',
  aboutCheck: 'Se etter oppdateringer',
};
