import type { WEB_EN } from '../../../web/web-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const web: PartialTranslation<typeof WEB_EN> = {
  interrupted: 'Нема везе са сервером. Покушава се поново…',
  lost: 'Сервер је поново покренут. Поново учитајте страницу да бисте наставили.',
  reload: 'Учитај поново',
  noAnswer: 'Нема везе са сервером.',
  badAnswer: (status: number) => `Нема везе са сервером (HTTP ${status}).`,
  password: 'Сервер поново тражи лозинку. Поново учитајте страницу.',
  wait: 'Превише погрешних лозинки – сачекајте минут, па покушајте поново.',
};
