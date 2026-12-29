import type { WEB_EN } from '../../../web/web-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const web: PartialTranslation<typeof WEB_EN> = {
  interrupted: 'Brak połączenia z serwerem. Ponawianie…',
  lost: 'Serwer został uruchomiony ponownie. Wczytaj stronę jeszcze raz, aby kontynuować.',
  reload: 'Wczytaj ponownie',
  noAnswer: 'Brak połączenia z serwerem.',
  badAnswer: (status: number) => `Brak połączenia z serwerem (HTTP ${status}).`,
  password: 'Serwer ponownie prosi o hasło. Wczytaj stronę jeszcze raz.',
  wait: 'Zbyt wiele błędnych haseł – odczekaj minutę i spróbuj ponownie.',
};
