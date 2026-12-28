import type { EDITOR_EN } from '../../features/editor/editor-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const editor: PartialTranslation<typeof EDITOR_EN> = {
  text: 'Dosyanın metni',
  opening: 'Düzenleyici açılıyor …',
  retry: 'Yeniden dene',
  save: 'Kaydet',
  saving: 'Kaydediliyor …',
  readOnly: 'Salt okunur',
  lossy: (encoding: string) =>
    `Bu dosyanın bazı baytlarının şu kodlamada karşılığı yok: ${encoding}. Kaydedilirse kaybolurlar, bu yüzden dosya salt okunur – dosyanın yazıldığı kodlamayı seçin.`,
  changed: 'Başka bir program bu dosyayı değiştirdi.',
  gone: 'Bu dosya artık yok.',
  reload: 'Yeniden yükle',
  keepMine: 'Benim metnimi koru',
  dismiss: 'İletiyi gizle',
  saveAsUtf8: 'UTF-8 olarak kaydet',
  position: (line: number, column: number) => `St ${line}, Süt ${column}`,
  selected: (chars: number) => `${chars} seçili`,
  encoding: (name: string) => `Kodlama: ${name}`,
  readAs: 'Şu kodlamayla yeniden oku',
  saveAs: 'Şu kodlamayla kaydet',
  lineEnding: 'Satır sonları',
  mixed: (kind: string) => `${kind} (karışık)`,
  wrap: 'Satırları kaydır',
  closeTitle: 'Değişiklikler kaydedilsin mi?',
  closeMessage: (name: string) => `“${name}” dosyasında kaydedilmemiş değişiklikler var.`,
  dontSave: 'Kaydetme',
  keepEditing: 'Düzenlemeye devam et',
  conflictTitle: 'Dosya değişti',
  conflictMessage: (name: string) =>
    `Siz açtıktan sonra başka bir program “${name}” dosyasını değiştirdi veya sildi. Üzerine yazmak onun sürümünü sizinkiyle değiştirir; yeniden yüklemek sizin değişikliklerinizi siler.`,
  overwrite: 'Üzerine yaz',
  reloadTitle: 'Değişiklikleriniz atılsın mı?',
  reloadMessage: (name: string) =>
    `“${name}” dosyasını yeniden okumak, kaydetmediğiniz değişiklikleri siler.`,
};
