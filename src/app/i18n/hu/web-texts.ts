import type { WEB_EN } from '../../../web/web-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const web: PartialTranslation<typeof WEB_EN> = {
  interrupted: 'Nincs kapcsolat a kiszolgálóval. Újrapróbálkozás…',
  lost: 'A kiszolgáló újraindult. A folytatáshoz töltse be újra az oldalt.',
  reload: 'Újratöltés',
  noAnswer: 'Nincs kapcsolat a kiszolgálóval.',
  badAnswer: (status: number) => `Nincs kapcsolat a kiszolgálóval (HTTP ${status}).`,
  password: 'A kiszolgáló újra kéri a jelszót. Töltse be újra az oldalt.',
  wait: 'Túl sok hibás jelszó – várjon egy percet, majd próbálja újra.',
};
