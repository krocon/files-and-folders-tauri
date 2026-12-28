import type { WEB_EN } from '../../../web/web-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const web: PartialTranslation<typeof WEB_EN> = {
  interrupted: 'Ez dago zerbitzariarekiko konexiorik. Berriro saiatzen…',
  lost: 'Zerbitzaria berrabiarazi da. Kargatu orria berriro jarraitzeko.',
  reload: 'Birkargatu',
  noAnswer: 'Ez dago zerbitzariarekiko konexiorik.',
  badAnswer: (status: number) => `Ez dago zerbitzariarekiko konexiorik (HTTP ${status}).`,
  password: 'Zerbitzariak pasahitza eskatzen du berriro. Birkargatu orria.',
  wait: 'Pasahitz oker gehiegi – itxaron minutu bat, eta saiatu berriro.',
};
