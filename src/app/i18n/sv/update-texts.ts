import type { UPDATE_EN } from '../../features/update/update-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the update check (075). */
export const update: PartialTranslation<typeof UPDATE_EN> = {
  title: 'Sök efter uppdateringar',
  checking: 'Frågar GitHub efter den senaste versionen…',
  upToDate: (v: string) => `Du har den senaste versionen (${v}).`,
  available: (v: string) => `Version ${v} är tillgänglig.`,
  yours: (v: string) => `Du har version ${v}.`,
  published: (date: string) => `Publicerades ${date}.`,
  notes: 'Versionsinformation',
  notesCut: '(förkortad – hela informationen finns på versionssidan)',
  skipped: 'Du har valt att hoppa över den här versionen.',
  failed: 'Sökningen misslyckades.',
  privacy: 'En förfrågan till GitHub, inga personuppgifter.',
  openPage: 'Öppna versionssidan',
  skip: 'Hoppa över den här versionen',
  unskip: 'Påminn mig igen',
  retry: 'Försök igen',
  close: 'Stäng',
  hint: (v: string) => `Files and Folders ${v} är tillgängligt.`,
  details: 'Detaljer…',
  dismiss: 'Dölj',
  aboutCheck: 'Sök efter uppdateringar',
};
