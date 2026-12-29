import type { ABOUT_EN } from '../../features/about/about-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const about: PartialTranslation<typeof ABOUT_EN> = {
  title: 'Files and Folders Hakkında',
  version: 'Sürüm',
  build: 'Derleme',
  buildDebug: 'geliştirme derlemesi',
  buildRelease: 'yayın sürümü',
  platform: 'Platform',
  tauri: 'Tauri',
  crateMismatch: (v: string) => `arka uç paketi ${v} – sürümler farklı`,
  author: 'Yazar',
  authorValue: 'Marc Kronberg',
  source: 'Kaynak kodu',
  sourceValue: 'github.com/krocon/files-and-folders-tauri',
  credits: 'Dosya listesi',
  creditsValue: 'GuiExpert Table',
  loading: 'Yükleniyor…',
  noBackend: 'Sürüm bilgisi yalnızca masaüstü uygulamasında kullanılabilir.',
  copy: 'Kopyala',
  copied: 'Panoya kopyalandı.',
  close: 'Kapat',
  os: { macos: 'macOS', windows: 'Windows', linux: 'Linux' } as Record<string, string>,
};
