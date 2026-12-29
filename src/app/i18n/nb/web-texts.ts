import type { WEB_EN } from '../../../web/web-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const web: PartialTranslation<typeof WEB_EN> = {
  interrupted: 'Ingen forbindelse til serveren. Prøver igjen…',
  lost: 'Serveren er startet på nytt. Last inn siden igjen for å fortsette.',
  reload: 'Last inn på nytt',
  noAnswer: 'Ingen forbindelse til serveren.',
  badAnswer: (status: number) => `Ingen forbindelse til serveren (HTTP ${status}).`,
  password: 'Serveren ber om passordet igjen. Last inn siden på nytt.',
  wait: 'For mange feil passord – vent et minutt, og prøv igjen.',
};
