import type { METADATA_EN } from '../../features/metadata/metadata-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const metadata: PartialTranslation<typeof METADATA_EN> = {
  searching: 'ExifTool aranıyor…',
  found: 'ExifTool bulundu.',
  missing: 'ExifTool yüklü değil.',
  tooOld: (found: string) => `ExifTool çok eski (bulunan ${found}, gereken 12.38).`,
  failed: 'ExifTool başlatılamadı.',
  macPackage: 'Veya exiftool.org adresindeki macOS paketini yükleyin.',
  windowsPackage: 'exiftool.org adresindeki Windows paketini yükleyin.',
  windowsRename: 'Paketten çıkan programı yeniden adlandırın – yoksa bulunamaz:',
  setting:
    'Başka bir yere mi yüklendi? Tam yolu Ayarlar → Araçlar → “ExifTool programı” altında belirtin.',
  configuredMissing:
    'Ayarlanan yol bir programı göstermiyor. Yolu Ayarlar → Araçlar → “ExifTool programı” altında düzeltin veya temizleyin.',
  rescan: 'Yeniden ara',
  install: 'Homebrew ile yükle',
  installing: 'ExifTool yükleniyor…',
  installInfo:
    'ExifTool (Perl lisansı: Artistic veya GPL), Homebrew aracılığıyla homebrew-core deposundan yüklenir. Files and Folders bu programı ne birlikte dağıtır ne de günceller.',
  homepage: 'Proje sayfasını aç',
};
