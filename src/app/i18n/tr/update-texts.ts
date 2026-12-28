import type { UPDATE_EN } from '../../features/update/update-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const update: PartialTranslation<typeof UPDATE_EN> = {
  title: 'Güncellemeleri denetle',
  checking: 'GitHub’dan en son sürüm soruluyor…',
  upToDate: (v: string) => `En son sürümü kullanıyorsunuz (${v}).`,
  available: (v: string) => `Yeni sürüm var: ${v}.`,
  yours: (v: string) => `Sizdeki sürüm: ${v}.`,
  published: (date: string) => `Yayımlanma tarihi: ${date}.`,
  notes: 'Sürüm notları',
  notesCut: '(kısaltıldı – notların tamamı sürüm sayfasında)',
  skipped: 'Bu sürümü atlamayı seçtiniz.',
  failed: 'Denetim başarısız oldu.',
  privacy: 'GitHub’a tek bir istek, kişisel veri yok.',
  openPage: 'Sürüm sayfasını aç',
  skip: 'Bu sürümü atla',
  unskip: 'Yeniden hatırlat',
  retry: 'Yeniden dene',
  close: 'Kapat',
  hint: (v: string) => `Files and Folders için yeni sürüm var: ${v}.`,
  details: 'Ayrıntılar…',
  dismiss: 'Kapat',
  aboutCheck: 'Güncellemeleri denetle',
};
