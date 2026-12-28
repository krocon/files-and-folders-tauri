import type { WEB_EN } from '../../../web/web-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const web: PartialTranslation<typeof WEB_EN> = {
  interrupted: 'Нема врска со серверот. Повторен обид…',
  lost: 'Серверот е рестартиран. Вчитајте ја страницата повторно за да продолжите.',
  reload: 'Вчитај повторно',
  noAnswer: 'Нема врска со серверот.',
  badAnswer: (status: number) => `Нема врска со серверот (HTTP ${status}).`,
  password: 'Серверот повторно ја бара лозинката. Вчитајте ја страницата повторно.',
  wait: 'Премногу погрешни лозинки – почекајте една минута, па обидете се повторно.',
};
