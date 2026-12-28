import type { WEB_EN } from '../../../web/web-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts only the browser version has; Rust's messages come through `describeFsError`. */
export const web: PartialTranslation<typeof WEB_EN> = {
  interrupted: 'Ingen anslutning till servern. Försöker igen…',
  lost: 'Servern har startats om. Läs in sidan igen för att fortsätta.',
  reload: 'Läs in igen',
  noAnswer: 'Ingen anslutning till servern.',
  badAnswer: (status: number) => `Ingen anslutning till servern (HTTP ${status}).`,
  password: 'Servern frågar efter lösenordet igen. Läs in sidan igen.',
  wait: 'För många felaktiga lösenord – vänta en minut och försök sedan igen.',
};
