import type { WEB_EN } from '../../../web/web-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const web: PartialTranslation<typeof WEB_EN> = {
  interrupted: 'Níl ceangal leis an bhfreastalaí. Iarracht eile á déanamh…',
  lost: 'Atosaíodh an freastalaí. Lódáil an leathanach arís chun leanúint ar aghaidh.',
  reload: 'Athlódáil',
  noAnswer: 'Níl ceangal leis an bhfreastalaí.',
  badAnswer: (status: number) => `Níl ceangal leis an bhfreastalaí (HTTP ${status}).`,
  password: 'Iarrann an freastalaí an pasfhocal arís. Athlódáil an leathanach.',
  wait: 'An iomarca pasfhocal mícheart – fan nóiméad, ansin bain triail eile as.',
};
