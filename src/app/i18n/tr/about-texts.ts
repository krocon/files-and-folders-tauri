import type { ABOUT_EN } from '../../features/about/about-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const about: PartialTranslation<typeof ABOUT_EN> = {
  title: 'Files and Folders Hakkında',
  version: 'Sürüm',
  build: 'Derleme',
  buildDebug: 'geliştirme derlemesi',
  buildRelease: 'yayın sürümü',
  platform: 'Platform',
  crateMismatch: (v: string) => `arka uç paketi ${v} – sürümler farklı`,
  author: 'Yazar',
  authorValue: 'Marc Kronberg',
  website: 'Web sitesi',
  source: 'Kaynak kodu',
  credits: 'Dosya listesi',
  creditsValue: 'GuiExpert Table',
  editor: 'Düzenleyici',
  editorValue: 'Editlicious',
  loading: 'Yükleniyor…',
  noBackend: 'Sürüm bilgisi yalnızca masaüstü uygulamasında kullanılabilir.',
  copy: 'Kopyala',
  copied: 'Panoya kopyalandı.',
  close: 'Kapat',
  os: { macos: 'macOS', windows: 'Windows', linux: 'Linux' } as Record<string, string>,
};
