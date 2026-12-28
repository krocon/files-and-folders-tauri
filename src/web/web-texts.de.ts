import type { Translation } from '../app/core/i18n/i18n';
import type { WEB_EN } from './web-texts';

export const WEB_DE: Translation<typeof WEB_EN> = {
  interrupted: 'Keine Verbindung zum Server. Neuer Versuch läuft…',
  lost: 'Der Server wurde neu gestartet. Bitte die Seite neu laden.',
  reload: 'Neu laden',
  noAnswer: 'Keine Verbindung zum Server.',
  badAnswer: (status: number) => `Keine Verbindung zum Server (HTTP ${status}).`,
  password: 'Der Server fragt erneut nach dem Passwort. Bitte die Seite neu laden.',
  wait: 'Zu viele falsche Passwörter – eine Minute warten, dann erneut versuchen.',
};
