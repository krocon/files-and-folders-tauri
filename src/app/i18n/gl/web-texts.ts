import type { WEB_EN } from '../../../web/web-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const web: PartialTranslation<typeof WEB_EN> = {
  interrupted: 'Non hai conexión co servidor. Tentando de novo…',
  lost: 'O servidor reiniciouse. Cargue de novo a páxina para continuar.',
  reload: 'Recargar',
  noAnswer: 'Non hai conexión co servidor.',
  badAnswer: (status: number) => `Non hai conexión co servidor (HTTP ${status}).`,
  password: 'O servidor pide de novo o contrasinal. Recargue a páxina.',
  wait: 'Contrasinais incorrectos de máis: agarde un minuto e ténteo de novo.',
};
