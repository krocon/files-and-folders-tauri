import { formatCount } from '../../shared/format';
import type { IMAGE_OVERVIEW_EN } from '../../features/imageoverview/image-overview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const images = (n: number) => `${formatCount(n)} resim`;

export const imageOverview: PartialTranslation<typeof IMAGE_OVERVIEW_EN> = {
  region: 'Resim galerisi',
  gridLabel: (folder: string) => `Resimler, klasör: ${folder}`,
  back: 'Kapat',
  backTitle: 'Panellere dön (Mod+Shift+I veya Esc)',
  tree: 'Klasör ağacı',
  treeTitle: 'Klasör ağacını göster veya gizle',
  treeLabel: 'Klasörler',
  treeResize: 'Klasör ağacının genişliği',
  up: 'Üst klasör',
  subfolders: 'Alt klasörleri dahil et',
  sortLabel: 'Sıralama',
  sorts: { name: 'Ad', date: 'Tarih', size: 'Boyut', type: 'Tür' } as Readonly<
    Record<string, string>
  >,
  filter: 'Filtre',
  filterPlaceholder: 'Ad şunu içerir…',
  clearFilter: 'Filtreyi temizle',
  sizeLabel: 'Kutucuk boyutu',
  smaller: 'Daha küçük kutucuklar (Mod+-)',
  larger: 'Daha büyük kutucuklar (Mod+=)',
  count: (shown: number, total: number, size: string) =>
    shown === total ? `${images(total)} (${size})` : `${formatCount(shown)} / ${images(total)}`,
  marked: (n: number, size: string) => `${formatCount(n)} işaretli (${size})`,
  focused: (name: string, i: number, n: number, marked: boolean) =>
    `${name}, ${formatCount(i)} / ${formatCount(n)}${marked ? ', işaretli' : ''}`,
  loading: 'Resimler aranıyor…',
  empty: 'Bu klasörde resim yok.',
  emptyRecursive: 'Bu klasörde ve alt klasörlerinde resim yok.',
  emptyFilter: 'Filtreyle eşleşen resim yok.',
  truncated: (n: number) => `yalnızca ilk ${images(n)} – sınır`,
  unreadable: (n: number) => `${formatCount(n)} klasör okunamadı`,
  failed: (why: string) => `Klasör gösterilemiyor: ${why}`,
  notLocal: 'Resim galerisi yalnızca yerel klasörlerde çalışır.',
  notHere: 'Resim galerisinde kullanılamaz',
  noPreview: 'önizleme yok',
  largeLabel: (name: string) => `Resim: ${name}`,
  close: 'Kapat (Esc)',
  modeWindow: 'Pencerede',
  modeScreen: 'Tüm ekran',
  toggleMode: 'Pencere veya tüm ekran (F)',
  fit: 'Sığdır (Z)',
  actual: '%100 (Z)',
  previous: 'Önceki resim (←)',
  next: 'Sonraki resim (→)',
  position: (i: number, n: number) => `${formatCount(i)} / ${formatCount(n)}`,
  cannotShow: 'Bu resim gösterilemiyor.',
  dimensions: (w: number, h: number) => `${formatCount(w)} × ${formatCount(h)}`,
};
