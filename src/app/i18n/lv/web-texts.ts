import type { WEB_EN } from '../../../web/web-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const web: PartialTranslation<typeof WEB_EN> = {
  interrupted: 'Nav savienojuma ar serveri. Mēģina vēlreiz…',
  lost: 'Serveris tika restartēts. Lai turpinātu, ielādējiet lapu vēlreiz.',
  reload: 'Pārlādēt',
  noAnswer: 'Nav savienojuma ar serveri.',
  badAnswer: (status: number) => `Nav savienojuma ar serveri (HTTP ${status}).`,
  password: 'Serveris atkal prasa paroli. Pārlādējiet lapu.',
  wait: 'Pārāk daudz nepareizu paroļu – uzgaidiet minūti un mēģiniet vēlreiz.',
};
