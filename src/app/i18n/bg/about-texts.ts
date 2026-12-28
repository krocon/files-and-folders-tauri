import type { ABOUT_EN } from '../../features/about/about-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const about: PartialTranslation<typeof ABOUT_EN> = {
  title: 'Относно Files and Folders',
  version: 'Версия',
  build: 'Компилация',
  buildDebug: 'компилация за разработка',
  buildRelease: 'издание',
  platform: 'Платформа',
  tauri: 'Tauri',
  crateMismatch: (v: string) => `crate на ядрото ${v} – версиите се различават`,
  author: 'Автор',
  authorValue: 'Marc Kronberg',
  source: 'Изходен код',
  sourceValue: 'github.com/krocon/files-and-folders-tauri',
  credits: 'Списък с файлове',
  creditsValue: 'GuiExpert Table',
  loading: 'Зареждане…',
  noBackend: 'Информация за версията има само в настолното приложение.',
  copy: 'Копиране',
  copied: 'Копирано в клипборда.',
  close: 'Затваряне',
  os: { macos: 'macOS', windows: 'Windows', linux: 'Linux' } as Record<string, string>,
};
