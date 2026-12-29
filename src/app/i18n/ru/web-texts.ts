import type { WEB_EN } from '../../../web/web-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const web: PartialTranslation<typeof WEB_EN> = {
  interrupted: 'Нет связи с сервером. Повторная попытка…',
  lost: 'Сервер был перезапущен. Перезагрузите страницу, чтобы продолжить.',
  reload: 'Перезагрузить',
  noAnswer: 'Нет связи с сервером.',
  badAnswer: (status: number) => `Нет связи с сервером (HTTP ${status}).`,
  password: 'Сервер снова запрашивает пароль. Перезагрузите страницу.',
  wait: 'Слишком много неверных паролей – подождите минуту и попробуйте снова.',
};
