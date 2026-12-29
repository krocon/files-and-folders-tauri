import type { WEB_EN } from '../../../web/web-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const web: PartialTranslation<typeof WEB_EN> = {
  interrupted: 'Sin conexión con el servidor. Reintentando…',
  lost: 'El servidor se ha reiniciado. Vuelve a cargar la página para continuar.',
  reload: 'Volver a cargar',
  noAnswer: 'Sin conexión con el servidor.',
  badAnswer: (status: number) => `Sin conexión con el servidor (HTTP ${status}).`,
  password: 'El servidor vuelve a pedir la contraseña. Vuelve a cargar la página.',
  wait: 'Demasiadas contraseñas incorrectas: espera un minuto e inténtalo de nuevo.',
};
