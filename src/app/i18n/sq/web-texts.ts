import type { WEB_EN } from '../../../web/web-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const web: PartialTranslation<typeof WEB_EN> = {
  interrupted: 'Nuk ka lidhje me serverin. Po provohet përsëri…',
  lost: 'Serveri u rinis. Ringarkoni faqen për të vazhduar.',
  reload: 'Ringarko',
  noAnswer: 'Nuk ka lidhje me serverin.',
  badAnswer: (status: number) => `Nuk ka lidhje me serverin (HTTP ${status}).`,
  password: 'Serveri e kërkon përsëri fjalëkalimin. Ringarkoni faqen.',
  wait: 'Tepër shumë fjalëkalime të gabuara – prisni një minutë, pastaj provoni përsëri.',
};
