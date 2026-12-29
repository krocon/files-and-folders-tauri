import type { WEB_EN } from '../../../web/web-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const web: PartialTranslation<typeof WEB_EN> = {
  interrupted: 'Ingen forbindelse til serveren. Prøver igen…',
  lost: 'Serveren er blevet genstartet. Indlæs siden igen for at fortsætte.',
  reload: 'Genindlæs',
  noAnswer: 'Ingen forbindelse til serveren.',
  badAnswer: (status: number) => `Ingen forbindelse til serveren (HTTP ${status}).`,
  password: 'Serveren beder om adgangskoden igen. Genindlæs siden.',
  wait: 'For mange forkerte adgangskoder – vent et minut, og prøv igen.',
};
