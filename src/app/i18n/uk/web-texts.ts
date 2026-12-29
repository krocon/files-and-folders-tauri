import type { WEB_EN } from '../../../web/web-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts only the browser version has; Rust's messages come through `describeFsError`. */
export const web: PartialTranslation<typeof WEB_EN> = {
  interrupted: 'Немає зв’язку із сервером. Нова спроба…',
  lost: 'Сервер було перезапущено. Щоб продовжити, перезавантажте сторінку.',
  reload: 'Перезавантажити',
  noAnswer: 'Немає зв’язку із сервером.',
  badAnswer: (status: number) => `Немає зв’язку із сервером (HTTP ${status}).`,
  password: 'Сервер знову запитує пароль. Перезавантажте сторінку.',
  wait: 'Забагато неправильних паролів – зачекайте хвилину й спробуйте ще раз.',
};
