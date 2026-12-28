import type { COLUMNS_EN } from '../../features/columns/columns-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const columns: PartialTranslation<typeof COLUMNS_EN> = {
  title: 'Sütunlar',
  help: 'Boşluk tuşu bir sütunu gösterir veya gizler, Alt+↑ / Alt+↓ sütunu taşır. Seçim iki panel ve tüm sekmeler için geçerlidir; genişlikler her sekmeye özeldir.',
  listLabel: 'Dosya listesinin sütunları',
  always: 'her zaman gösterilir',
  moveUp: 'Yukarı taşı',
  moveDown: 'Aşağı taşı',
  defaults: 'Varsayılanlar',
  cancel: 'İptal',
  ok: 'Tamam',
  shown: (name: string) => `${name}: gösteriliyor`,
  hidden: (name: string) => `${name}: gizlendi`,
  moved: (name: string, position: number, count: number) => `${name}: konum ${position} / ${count}`,
  names: {
    name: 'Ad',
    ext: 'Uzantı',
    size: 'Boyut',
    modifiedMs: 'Değiştirilme',
    createdMs: 'Oluşturulma',
    accessedMs: 'Son erişim',
    attrs: 'İzinler / öznitelikler',
    type: 'Tür',
  },
};
