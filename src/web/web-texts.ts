import { translatable } from '../app/core/i18n/i18n';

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

export const WEB_TEXTS = translatable('web', WEB_EN);
