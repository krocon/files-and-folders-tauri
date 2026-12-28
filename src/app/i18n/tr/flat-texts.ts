import { formatCount } from '../../shared/format';
import type { FLAT_EN } from '../../features/flat/flat-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const flat: PartialTranslation<typeof FLAT_EN> = {
  header: (folder: string) => `Düz görünüm: ${folder}`,
  headerTitle: (root: string) =>
    `Şu klasörün altındaki tüm dosyalar: ${root} – Mod+B: normal görünüme dön`,
  tabTitle: (path: string) => `Düz görünüm: ${path}`,
  entries: (n: number) => `${formatCount(n)} öğe`,
  listing: 'Listeleniyor…',
  refreshing: 'Güncelleniyor…',
  truncated: (n: number) => `sınır ${formatCount(n)} – eksik`,
  cancelled: 'durduruldu – eksik',
  showDirs: 'Klasörleri göster',
  normalView: 'Normal görünüm',
  normalViewTitle: 'Normal görünüme dön (Mod+B)',
  finished: (n: number) => `Düz görünüm: ${formatCount(n)} öğe`,
  finishedTruncated: (n: number) => `Düz görünüm: ${formatCount(n)} öğe – liste eksik (sınır)`,
  pathColumn: 'Yol',
  notHere: 'Düz görünüm için yerel bir klasör gerekir',
};
