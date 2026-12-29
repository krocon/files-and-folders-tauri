import type { UPDATE_EN } from '../../features/update/update-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the update check (075). */
export const update: PartialTranslation<typeof UPDATE_EN> = {
  title: 'No Updates sichen',
  checking: 'GitHub gëtt no der neister Versioun gefrot…',
  upToDate: (v: string) => `Dir hutt déi neist Versioun (${v}).`,
  available: (v: string) => `D’Versioun ${v} ass disponibel.`,
  yours: (v: string) => `Dir hutt d’Versioun ${v}.`,
  published: (date: string) => `Publizéiert den ${date}.`,
  notes: 'Wat ass nei',
  notesCut: '(verkierzt – de ganzen Text steet op der Release-Säit)',
  skipped: 'Dir hutt gewielt, dës Versioun ze iwwersprangen.',
  failed: 'D’Kontroll ass feelgeschloen.',
  privacy: 'Eng Ufro u GitHub, keng perséinlech Daten.',
  openPage: 'Release-Säit opmaachen',
  skip: 'Dës Versioun iwwersprangen',
  unskip: 'Mech nees drun erënneren',
  retry: 'Nach eng Kéier probéieren',
  close: 'Zoumaachen',
  hint: (v: string) => `Files and Folders ${v} ass disponibel.`,
  details: 'Detailer…',
  dismiss: 'Verstoppen',
  aboutCheck: 'No Updates sichen',
};
