import type { UPDATE_EN } from '../../features/update/update-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const update: PartialTranslation<typeof UPDATE_EN> = {
  title: 'Kontrollo për përditësime',
  checking: 'Po pyetet GitHub për versionin më të fundit…',
  upToDate: (v: string) => `Keni versionin më të fundit (${v}).`,
  available: (v: string) => `Versioni ${v} është i disponueshëm.`,
  yours: (v: string) => `Ju keni versionin ${v}.`,
  published: (date: string) => `Publikuar më ${date}.`,
  notes: 'Shënimet e versionit',
  notesCut: '(të shkurtuara – shënimet e plota gjenden në faqen e versionit)',
  skipped: 'Keni zgjedhur ta kapërceni këtë version.',
  failed: 'Kontrolli dështoi.',
  privacy: 'Një kërkesë te GitHub, pa të dhëna personale.',
  openPage: 'Hap faqen e versionit',
  skip: 'Kapërce këtë version',
  unskip: 'Kujtomë përsëri',
  retry: 'Provo përsëri',
  close: 'Mbyll',
  hint: (v: string) => `Files and Folders ${v} është i disponueshëm.`,
  details: 'Detajet…',
  dismiss: 'Fshih njoftimin',
  aboutCheck: 'Kontrollo për përditësime',
};
