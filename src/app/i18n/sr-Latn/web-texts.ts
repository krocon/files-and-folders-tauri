// Made from ../sr/web-texts.ts by `pnpm i18n:sr-latn` – change the Cyrillic text instead.
import type { WEB_EN } from '../../../web/web-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const web: PartialTranslation<typeof WEB_EN> = {
  interrupted: 'Nema veze sa serverom. Pokušava se ponovo…',
  lost: 'Server je ponovo pokrenut. Ponovo učitajte stranicu da biste nastavili.',
  reload: 'Učitaj ponovo',
  noAnswer: 'Nema veze sa serverom.',
  badAnswer: (status: number) => `Nema veze sa serverom (HTTP ${status}).`,
  password: 'Server ponovo traži lozinku. Ponovo učitajte stranicu.',
  wait: 'Previše pogrešnih lozinki – sačekajte minut, pa pokušajte ponovo.',
};
