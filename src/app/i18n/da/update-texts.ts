import type { UPDATE_EN } from '../../features/update/update-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const update: PartialTranslation<typeof UPDATE_EN> = {
  title: 'Søg efter opdateringer',
  checking: 'Spørger GitHub om den nyeste version…',
  upToDate: (v: string) => `Du har den nyeste version (${v}).`,
  available: (v: string) => `Version ${v} er tilgængelig.`,
  yours: (v: string) => `Du har version ${v}.`,
  published: (date: string) => `Offentliggjort ${date}.`,
  notes: 'Versionsnoter',
  notesCut: '(forkortet – de fulde noter findes på udgivelsessiden)',
  skipped: 'Du har valgt at springe denne version over.',
  failed: 'Søgningen efter opdateringer mislykkedes.',
  privacy: 'Én forespørgsel til GitHub, ingen personlige data.',
  openPage: 'Åbn udgivelsessiden',
  skip: 'Spring denne version over',
  unskip: 'Mind mig om det igen',
  retry: 'Prøv igen',
  close: 'Luk',
  hint: (v: string) => `Files and Folders ${v} er tilgængelig.`,
  details: 'Detaljer…',
  dismiss: 'Skjul',
  aboutCheck: 'Søg efter opdateringer',
};
