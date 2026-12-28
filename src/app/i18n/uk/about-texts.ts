import type { ABOUT_EN } from '../../features/about/about-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the About dialog (017). */
export const about: PartialTranslation<typeof ABOUT_EN> = {
  title: 'Про Files and Folders',
  version: 'Версія',
  build: 'Збірка',
  buildDebug: 'збірка для розробки',
  buildRelease: 'випуск',
  platform: 'Платформа',
  tauri: 'Tauri',
  crateMismatch: (v: string) => `крейт бекенда ${v} – версії відрізняються`,
  author: 'Автор',
  authorValue: 'Marc Kronberg',
  source: 'Вихідний код',
  sourceValue: 'github.com/krocon/files-and-folders-tauri',
  credits: 'Список файлів',
  creditsValue: 'GuiExpert Table',
  loading: 'Завантаження…',
  noBackend: 'Відомості про версію доступні лише в застосунку для комп’ютера.',
  copy: 'Копіювати',
  copied: 'Скопійовано в буфер обміну.',
  close: 'Закрити',
  os: { macos: 'macOS', windows: 'Windows', linux: 'Linux' } as Record<string, string>,
};
