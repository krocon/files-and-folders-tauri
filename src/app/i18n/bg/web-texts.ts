import type { WEB_EN } from '../../../web/web-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const web: PartialTranslation<typeof WEB_EN> = {
  interrupted: 'Няма връзка със сървъра. Прави се нов опит…',
  lost: 'Сървърът беше рестартиран. Заредете страницата отново, за да продължите.',
  reload: 'Презареждане',
  noAnswer: 'Няма връзка със сървъра.',
  badAnswer: (status: number) => `Няма връзка със сървъра (HTTP ${status}).`,
  password: 'Сървърът отново иска паролата. Презаредете страницата.',
  wait: 'Твърде много грешни пароли – изчакайте минута и опитайте отново.',
};
