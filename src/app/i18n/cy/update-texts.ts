import type { UPDATE_EN } from '../../features/update/update-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const update: PartialTranslation<typeof UPDATE_EN> = {
  title: 'Chwilio am ddiweddariadau',
  checking: 'Yn holi GitHub am y fersiwn diweddaraf…',
  upToDate: (v: string) => `Mae’r fersiwn diweddaraf gennych (${v}).`,
  available: (v: string) => `Mae fersiwn ${v} ar gael.`,
  yours: (v: string) => `Mae fersiwn ${v} gennych.`,
  published: (date: string) => `Cyhoeddwyd ar ${date}.`,
  notes: 'Nodiadau rhyddhau',
  notesCut: '(wedi’u byrhau – mae’r nodiadau llawn ar y dudalen ryddhau)',
  skipped: 'Dewisoch hepgor y fersiwn hwn.',
  failed: 'Methodd y gwiriad.',
  privacy: 'Un cais at GitHub, dim data personol.',
  openPage: 'Agor y dudalen ryddhau',
  skip: 'Hepgor y fersiwn hwn',
  unskip: 'Fy atgoffa eto',
  retry: 'Rhoi cynnig arall arni',
  close: 'Cau',
  hint: (v: string) => `Mae Files and Folders ${v} ar gael.`,
  details: 'Manylion…',
  dismiss: 'Diystyru',
  aboutCheck: 'Chwilio am ddiweddariadau',
};
