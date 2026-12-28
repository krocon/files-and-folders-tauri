import type { WEB_EN } from '../../../web/web-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const web: PartialTranslation<typeof WEB_EN> = {
  interrupted: 'Geen verbinding met de server. Er wordt opnieuw geprobeerd…',
  lost: 'De server is opnieuw gestart. Laad de pagina opnieuw om verder te gaan.',
  reload: 'Opnieuw laden',
  noAnswer: 'Geen verbinding met de server.',
  badAnswer: (status: number) => `Geen verbinding met de server (HTTP ${status}).`,
  password: 'De server vraagt opnieuw om het wachtwoord. Laad de pagina opnieuw.',
  wait: 'Te veel onjuiste wachtwoorden – wacht een minuut en probeer het dan opnieuw.',
};
