import type { WEB_EN } from '../../../web/web-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const web: PartialTranslation<typeof WEB_EN> = {
  interrupted: 'Ei yhteyttä palvelimeen. Yritetään uudelleen…',
  lost: 'Palvelin käynnistettiin uudelleen. Jatka lataamalla sivu uudelleen.',
  reload: 'Lataa uudelleen',
  noAnswer: 'Ei yhteyttä palvelimeen.',
  badAnswer: (status: number) => `Ei yhteyttä palvelimeen (HTTP ${status}).`,
  password: 'Palvelin kysyy salasanaa uudelleen. Lataa sivu uudelleen.',
  wait: 'Liian monta väärää salasanaa – odota minuutti ja yritä sitten uudelleen.',
};
