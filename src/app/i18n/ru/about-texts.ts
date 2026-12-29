import type { PartialTranslation } from '../../core/i18n/i18n';
import type { ABOUT_EN } from '../../features/about/about-texts';

/** Русские тексты окна «О программе» (017, 015). */
export const about: PartialTranslation<typeof ABOUT_EN> = {
  title: 'О программе Files and Folders',
  version: 'Версия',
  build: 'Сборка',
  buildDebug: 'отладочная сборка',
  buildRelease: 'релиз',
  platform: 'Платформа',
  tauri: 'Tauri',
  crateMismatch: (v) => `крейт бэкенда ${v} – версии различаются`,
  author: 'Автор',
  authorValue: 'Marc Kronberg',
  source: 'Исходный код',
  sourceValue: 'github.com/krocon/files-and-folders-tauri',
  credits: 'Список файлов',
  creditsValue: 'GuiExpert Table',
  loading: 'Загрузка…',
  noBackend: 'Сведения о версии доступны только в настольном приложении.',
  copy: 'Копировать',
  copied: 'Скопировано в буфер обмена.',
  close: 'Закрыть',
  os: { macos: 'macOS', windows: 'Windows', linux: 'Linux' },
};
