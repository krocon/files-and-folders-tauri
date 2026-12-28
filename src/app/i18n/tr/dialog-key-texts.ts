import type { DIALOG_KEY_EN } from '../../shared/dialog/dialog-key-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const dialogKeys: PartialTranslation<typeof DIALOG_KEY_EN> = {
  shortcut: (keys: string) => `Kısayol: ${keys}`,
  inDialogs: 'İletişim kutularında',
  enterKey: 'Ana düğme (sağdaki renkli düğme) – metin alanından veya onay kutusundan da',
  escKey: 'İptal et veya kapat; içeride açık bir liste ya da menü varsa önce o kapanır',
  modKey: 'Diğer düğmeler: her biri kendi kısayolunu gösterir',
  modShiftKey: '“Kalıcı olarak sil” gibi geri alınamaz düğmeler – hiçbir zaman Enter ile değil',
};
