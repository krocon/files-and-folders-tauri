import type { WEB_EN } from '../../../web/web-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts only the browser version has; Rust's messages come through `describeFsError`. */
export const web: PartialTranslation<typeof WEB_EN> = {
  interrupted: 'Няма злучэння з серверам. Паўторная спроба…',
  lost: 'Сервер быў перазапушчаны. Каб працягнуць, перазагрузіце старонку.',
  reload: 'Перазагрузіць',
  noAnswer: 'Няма злучэння з серверам.',
  badAnswer: (status: number) => `Няма злучэння з серверам (HTTP ${status}).`,
  password: 'Сервер зноў запытвае пароль. Перазагрузіце старонку.',
  wait: 'Занадта шмат няправільных пароляў – пачакайце хвіліну і паспрабуйце зноў.',
};
