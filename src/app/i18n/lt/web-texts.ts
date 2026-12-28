import type { WEB_EN } from '../../../web/web-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const web: PartialTranslation<typeof WEB_EN> = {
  interrupted: 'Nėra ryšio su serveriu. Bandoma dar kartą…',
  lost: 'Serveris buvo paleistas iš naujo. Norėdami tęsti, įkelkite puslapį iš naujo.',
  reload: 'Įkelti iš naujo',
  noAnswer: 'Nėra ryšio su serveriu.',
  badAnswer: (status: number) => `Nėra ryšio su serveriu (HTTP ${status}).`,
  password: 'Serveris vėl prašo slaptažodžio. Įkelkite puslapį iš naujo.',
  wait: 'Per daug neteisingų slaptažodžių – palaukite minutę ir bandykite dar kartą.',
};
