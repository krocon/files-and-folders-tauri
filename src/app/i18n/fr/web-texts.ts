import type { WEB_EN } from '../../../web/web-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const web: PartialTranslation<typeof WEB_EN> = {
  interrupted: 'Pas de connexion au serveur. Nouvelle tentative…',
  lost: 'Le serveur a redémarré. Rechargez la page pour continuer.',
  reload: 'Recharger',
  noAnswer: 'Pas de connexion au serveur.',
  badAnswer: (status: number) => `Pas de connexion au serveur (HTTP ${status}).`,
  password: 'Le serveur redemande le mot de passe. Rechargez la page.',
  wait: 'Trop de mots de passe incorrects – attendez une minute, puis réessayez.',
};
