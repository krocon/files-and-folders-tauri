import type { UPDATE_EN } from '../../features/update/update-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const update: PartialTranslation<typeof UPDATE_EN> = {
  title: 'Verifica aggiornamenti',
  checking: 'Richiesta a GitHub dell’ultima versione…',
  upToDate: (v: string) => `Hai l’ultima versione (${v}).`,
  available: (v: string) => `È disponibile la versione ${v}.`,
  yours: (v: string) => `Hai la versione ${v}.`,
  published: (date: string) => `Pubblicata il ${date}.`,
  notes: 'Note di rilascio',
  notesCut: '(abbreviate – le note complete sono nella pagina della versione)',
  skipped: 'Hai scelto di saltare questa versione.',
  failed: 'La verifica non è riuscita.',
  privacy: 'Una sola richiesta a GitHub, nessun dato personale.',
  openPage: 'Apri pagina della versione',
  skip: 'Salta questa versione',
  unskip: 'Avvisami di nuovo',
  retry: 'Riprova',
  close: 'Chiudi',
  hint: (v: string) => `È disponibile Files and Folders ${v}.`,
  details: 'Dettagli…',
  dismiss: 'Nascondi',
  aboutCheck: 'Verifica aggiornamenti',
};
