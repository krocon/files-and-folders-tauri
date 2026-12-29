import type { WEB_EN } from '../../../web/web-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const web: PartialTranslation<typeof WEB_EN> = {
  interrupted: 'Serveriga pole ühendust. Proovitakse uuesti…',
  lost: 'Server taaskäivitati. Jätkamiseks laadige leht uuesti.',
  reload: 'Laadi uuesti',
  noAnswer: 'Serveriga pole ühendust.',
  badAnswer: (status: number) => `Serveriga pole ühendust (HTTP ${status}).`,
  password: 'Server küsib uuesti parooli. Laadige leht uuesti.',
  wait: 'Liiga palju valesid paroole – oodake minut ja proovige siis uuesti.',
};
