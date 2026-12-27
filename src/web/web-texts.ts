import { Translation, translatable } from '../app/core/i18n/i18n';

/** Texts only the browser version has; Rust's messages come through `describeFsError`. */
export const WEB_EN = {
  interrupted: 'No connection to the server. Trying again…',
  lost: 'The server was restarted. Load the page again to go on.',
  reload: 'Reload',
};

type Texts = Translation<typeof WEB_EN>;

const de: Texts = {
  interrupted: 'Keine Verbindung zum Server. Neuer Versuch läuft…',
  lost: 'Der Server wurde neu gestartet. Bitte die Seite neu laden.',
  reload: 'Neu laden',
};

const fr: Texts = {
  interrupted: 'Pas de connexion au serveur. Nouvelle tentative…',
  lost: 'Le serveur a redémarré. Rechargez la page pour continuer.',
  reload: 'Recharger',
};

const es: Texts = {
  interrupted: 'Sin conexión con el servidor. Reintentando…',
  lost: 'El servidor se ha reiniciado. Vuelve a cargar la página para continuar.',
  reload: 'Volver a cargar',
};

const pl: Texts = {
  interrupted: 'Brak połączenia z serwerem. Ponawianie…',
  lost: 'Serwer został uruchomiony ponownie. Wczytaj stronę jeszcze raz, aby kontynuować.',
  reload: 'Wczytaj ponownie',
};

const ru: Texts = {
  interrupted: 'Нет связи с сервером. Повторная попытка…',
  lost: 'Сервер был перезапущен. Перезагрузите страницу, чтобы продолжить.',
  reload: 'Перезагрузить',
};

export const WEB_TEXTS = translatable('web', WEB_EN, { de, fr, es, pl, ru });
