import { Translation, translatable } from '../app/core/i18n/i18n';

/** Texts only the browser version has; Rust's messages come through `describeFsError`. */
export const WEB_EN = {
  interrupted: 'No connection to the server. Trying again…',
  lost: 'The server was restarted. Load the page again to go on.',
  reload: 'Reload',
  noAnswer: 'No connection to the server.',
  badAnswer: (status: number) => `No connection to the server (HTTP ${status}).`,
  password: 'The server asks for the password again. Reload the page.',
  wait: 'Too many wrong passwords – wait a minute, then try again.',
};

type Texts = Translation<typeof WEB_EN>;

const de: Texts = {
  interrupted: 'Keine Verbindung zum Server. Neuer Versuch läuft…',
  lost: 'Der Server wurde neu gestartet. Bitte die Seite neu laden.',
  reload: 'Neu laden',
  noAnswer: 'Keine Verbindung zum Server.',
  badAnswer: (status: number) => `Keine Verbindung zum Server (HTTP ${status}).`,
  password: 'Der Server fragt erneut nach dem Passwort. Bitte die Seite neu laden.',
  wait: 'Zu viele falsche Passwörter – eine Minute warten, dann erneut versuchen.',
};

const fr: Texts = {
  interrupted: 'Pas de connexion au serveur. Nouvelle tentative…',
  lost: 'Le serveur a redémarré. Rechargez la page pour continuer.',
  reload: 'Recharger',
  noAnswer: 'Pas de connexion au serveur.',
  badAnswer: (status: number) => `Pas de connexion au serveur (HTTP ${status}).`,
  password: 'Le serveur redemande le mot de passe. Rechargez la page.',
  wait: 'Trop de mots de passe incorrects – attendez une minute, puis réessayez.',
};

const es: Texts = {
  interrupted: 'Sin conexión con el servidor. Reintentando…',
  lost: 'El servidor se ha reiniciado. Vuelve a cargar la página para continuar.',
  reload: 'Volver a cargar',
  noAnswer: 'Sin conexión con el servidor.',
  badAnswer: (status: number) => `Sin conexión con el servidor (HTTP ${status}).`,
  password: 'El servidor vuelve a pedir la contraseña. Vuelve a cargar la página.',
  wait: 'Demasiadas contraseñas incorrectas: espera un minuto e inténtalo de nuevo.',
};

const pl: Texts = {
  interrupted: 'Brak połączenia z serwerem. Ponawianie…',
  lost: 'Serwer został uruchomiony ponownie. Wczytaj stronę jeszcze raz, aby kontynuować.',
  reload: 'Wczytaj ponownie',
  noAnswer: 'Brak połączenia z serwerem.',
  badAnswer: (status: number) => `Brak połączenia z serwerem (HTTP ${status}).`,
  password: 'Serwer ponownie prosi o hasło. Wczytaj stronę jeszcze raz.',
  wait: 'Zbyt wiele błędnych haseł – odczekaj minutę i spróbuj ponownie.',
};

const ru: Texts = {
  interrupted: 'Нет связи с сервером. Повторная попытка…',
  lost: 'Сервер был перезапущен. Перезагрузите страницу, чтобы продолжить.',
  reload: 'Перезагрузить',
  noAnswer: 'Нет связи с сервером.',
  badAnswer: (status: number) => `Нет связи с сервером (HTTP ${status}).`,
  password: 'Сервер снова запрашивает пароль. Перезагрузите страницу.',
  wait: 'Слишком много неверных паролей – подождите минуту и попробуйте снова.',
};

export const WEB_TEXTS = translatable('web', WEB_EN, { de, fr, es, pl, ru });
