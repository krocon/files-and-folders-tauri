import type { UPDATE_EN } from '../../features/update/update-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const update: PartialTranslation<typeof UPDATE_EN> = {
  title: 'Bilatu eguneraketak',
  checking: 'Azken bertsioa GitHub zerbitzuan kontsultatzen…',
  upToDate: (v: string) => `Azken bertsioa duzu (${v}).`,
  available: (v: string) => `${v} bertsioa erabilgarri dago.`,
  yours: (v: string) => `${v} bertsioa duzu.`,
  published: (date: string) => `Argitaratze-data: ${date}.`,
  notes: 'Bertsio-oharrak',
  notesCut: '(laburtuta – ohar osoak argitalpenaren orrian daude)',
  skipped: 'Bertsio hau saltatzea aukeratu duzu.',
  failed: 'Egiaztapenak huts egin du.',
  privacy: 'Eskaera bakarra GitHub zerbitzura, datu pertsonalik gabe.',
  openPage: 'Ireki argitalpenaren orria',
  skip: 'Saltatu bertsio hau',
  unskip: 'Gogorarazi berriro',
  retry: 'Saiatu berriro',
  close: 'Itxi',
  hint: (v: string) => `Files and Folders ${v} erabilgarri dago.`,
  details: 'Xehetasunak…',
  dismiss: 'Baztertu',
  aboutCheck: 'Bilatu eguneraketak',
};
