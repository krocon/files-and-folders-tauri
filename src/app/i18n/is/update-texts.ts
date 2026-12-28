import type { UPDATE_EN } from '../../features/update/update-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the update check (075). */
export const update: PartialTranslation<typeof UPDATE_EN> = {
  title: 'Leita að uppfærslum',
  checking: 'Spyr GitHub um nýjustu útgáfuna…',
  upToDate: (v: string) => `Þú ert með nýjustu útgáfuna (${v}).`,
  available: (v: string) => `Útgáfa ${v} er fáanleg.`,
  yours: (v: string) => `Þú ert með útgáfu ${v}.`,
  published: (date: string) => `Birt ${date}.`,
  notes: 'Útgáfuupplýsingar',
  notesCut: '(stytt – allar upplýsingarnar eru á útgáfusíðunni)',
  skipped: 'Þú valdir að sleppa þessari útgáfu.',
  failed: 'Athugunin mistókst.',
  privacy: 'Ein beiðni til GitHub, engin persónuleg gögn.',
  openPage: 'Opna útgáfusíðu',
  skip: 'Sleppa þessari útgáfu',
  unskip: 'Minna mig aftur á',
  retry: 'Reyna aftur',
  close: 'Loka',
  hint: (v: string) => `Files and Folders ${v} er fáanlegt.`,
  details: 'Nánar…',
  dismiss: 'Loka',
  aboutCheck: 'Leita að uppfærslum',
};
