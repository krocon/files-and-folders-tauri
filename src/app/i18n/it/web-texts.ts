import type { WEB_EN } from '../../../web/web-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const web: PartialTranslation<typeof WEB_EN> = {
  interrupted: 'Nessuna connessione al server. Nuovo tentativo in corso…',
  lost: 'Il server è stato riavviato. Ricarica la pagina per continuare.',
  reload: 'Ricarica',
  noAnswer: 'Nessuna connessione al server.',
  badAnswer: (status: number) => `Nessuna connessione al server (HTTP ${status}).`,
  password: 'Il server chiede di nuovo la password. Ricarica la pagina.',
  wait: 'Troppe password errate – attendi un minuto, poi riprova.',
};
