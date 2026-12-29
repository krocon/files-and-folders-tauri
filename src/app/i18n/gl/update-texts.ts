import type { UPDATE_EN } from '../../features/update/update-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const update: PartialTranslation<typeof UPDATE_EN> = {
  title: 'Buscar actualizacións',
  checking: 'Preguntando a GitHub pola última versión…',
  upToDate: (v: string) => `Ten a última versión (${v}).`,
  available: (v: string) => `A versión ${v} está dispoñible.`,
  yours: (v: string) => `Vostede ten a versión ${v}.`,
  published: (date: string) => `Publicada o ${date}.`,
  notes: 'Notas da versión',
  notesCut: '(acurtadas; as notas completas están na páxina da versión)',
  skipped: 'Escolleu omitir esta versión.',
  failed: 'A comprobación fallou.',
  privacy: 'Unha única petición a GitHub, sen datos persoais.',
  openPage: 'Abrir a páxina da versión',
  skip: 'Omitir esta versión',
  unskip: 'Lembrarmo de novo',
  retry: 'Tentar de novo',
  close: 'Pechar',
  hint: (v: string) => `Files and Folders ${v} está dispoñible.`,
  details: 'Detalles…',
  dismiss: 'Ocultar',
  aboutCheck: 'Buscar actualizacións',
};
