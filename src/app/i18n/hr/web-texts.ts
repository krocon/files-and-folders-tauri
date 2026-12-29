import type { WEB_EN } from '../../../web/web-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts only the browser version has; Rust's messages come through `describeFsError`. */
export const web: PartialTranslation<typeof WEB_EN> = {
  interrupted: 'Nema veze s poslužiteljem. Ponovni pokušaj…',
  lost: 'Poslužitelj je ponovno pokrenut. Za nastavak ponovno učitajte stranicu.',
  reload: 'Ponovno učitaj',
  noAnswer: 'Nema veze s poslužiteljem.',
  badAnswer: (status) => `Nema veze s poslužiteljem (HTTP ${status}).`,
  password: 'Poslužitelj ponovno traži lozinku. Ponovno učitajte stranicu.',
  wait: 'Previše pogrešnih lozinki – pričekajte minutu, a zatim pokušajte ponovno.',
};
