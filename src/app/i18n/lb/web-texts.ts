import type { WEB_EN } from '../../../web/web-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts only the browser version has; Rust's messages come through `describeFsError`. */
export const web: PartialTranslation<typeof WEB_EN> = {
  interrupted: 'Keng Verbindung mam Server. Et gëtt nach eng Kéier probéiert…',
  lost: 'De Server gouf nei gestart. Lued d’Websäit nei, fir weiderzemaachen.',
  reload: 'Nei lueden',
  noAnswer: 'Keng Verbindung mam Server.',
  badAnswer: (status: number) => `Keng Verbindung mam Server (HTTP ${status}).`,
  password: 'De Server freet d’Passwuert nach eng Kéier. Lued d’Websäit nei.',
  wait: 'Ze vill falsch Passwierder – waart eng Minutt a probéiert dann nach eng Kéier.',
};
