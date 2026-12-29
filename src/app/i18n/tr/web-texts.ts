import type { WEB_EN } from '../../../web/web-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const web: PartialTranslation<typeof WEB_EN> = {
  interrupted: 'Sunucuyla bağlantı yok. Yeniden deneniyor…',
  lost: 'Sunucu yeniden başlatıldı. Devam etmek için sayfayı yeniden yükleyin.',
  reload: 'Yeniden yükle',
  noAnswer: 'Sunucuyla bağlantı yok.',
  badAnswer: (status: number) => `Sunucuyla bağlantı yok (HTTP ${status}).`,
  password: 'Sunucu parolayı yeniden soruyor. Sayfayı yeniden yükleyin.',
  wait: 'Çok fazla yanlış parola – bir dakika bekleyip yeniden deneyin.',
};
