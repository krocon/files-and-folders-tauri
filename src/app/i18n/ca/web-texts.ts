import type { WEB_EN } from '../../../web/web-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const web: PartialTranslation<typeof WEB_EN> = {
  interrupted: 'No hi ha connexió amb el servidor. S’està tornant a provar…',
  lost: 'El servidor s’ha reiniciat. Torneu a carregar la pàgina per a continuar.',
  reload: 'Recarrega',
  noAnswer: 'No hi ha connexió amb el servidor.',
  badAnswer: (status: number) => `No hi ha connexió amb el servidor (HTTP ${status}).`,
  password: 'El servidor torna a demanar la contrasenya. Recarregueu la pàgina.',
  wait: 'Massa contrasenyes incorrectes: espereu un minut i torneu-ho a provar.',
};
