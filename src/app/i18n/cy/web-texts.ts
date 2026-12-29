import type { WEB_EN } from '../../../web/web-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const web: PartialTranslation<typeof WEB_EN> = {
  interrupted: 'Dim cysylltiad â’r gweinydd. Yn rhoi cynnig arall arni…',
  lost: 'Ailgychwynnwyd y gweinydd. Llwythwch y dudalen eto i fynd ymlaen.',
  reload: 'Ail-lwytho',
  noAnswer: 'Dim cysylltiad â’r gweinydd.',
  badAnswer: (status: number) => `Dim cysylltiad â’r gweinydd (HTTP ${status}).`,
  password: 'Mae’r gweinydd yn gofyn am y cyfrinair eto. Ail-lwythwch y dudalen.',
  wait: 'Gormod o gyfrineiriau anghywir – arhoswch funud, yna rhowch gynnig arall arni.',
};
