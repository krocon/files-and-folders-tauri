import type { UPDATE_EN } from '../../features/update/update-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const update: PartialTranslation<typeof UPDATE_EN> = {
  title: 'Caută actualizări',
  checking: 'Se cere de la GitHub cea mai recentă versiune…',
  upToDate: (v: string) => `Aveți cea mai recentă versiune (${v}).`,
  available: (v: string) => `Versiunea ${v} este disponibilă.`,
  yours: (v: string) => `Aveți versiunea ${v}.`,
  published: (date: string) => `Publicată pe ${date}.`,
  notes: 'Note de lansare',
  notesCut: '(prescurtate – notele complete se află pe pagina versiunii)',
  skipped: 'Ați ales să omiteți această versiune.',
  failed: 'Verificarea a eșuat.',
  privacy: 'O singură cerere către GitHub, fără date personale.',
  openPage: 'Deschide pagina versiunii',
  skip: 'Omite această versiune',
  unskip: 'Amintește-mi din nou',
  retry: 'Reîncearcă',
  close: 'Închide',
  hint: (v: string) => `Files and Folders ${v} este disponibil.`,
  details: 'Detalii…',
  dismiss: 'Ascunde',
  aboutCheck: 'Caută actualizări',
};
