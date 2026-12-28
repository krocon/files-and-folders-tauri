import type { ABOUT_EN } from '../../features/about/about-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const about: PartialTranslation<typeof ABOUT_EN> = {
  title: 'О програму Files and Folders',
  version: 'Верзија',
  build: 'Издање',
  buildDebug: 'развојна верзија',
  buildRelease: 'објављена верзија',
  platform: 'Платформа',
  tauri: 'Tauri',
  crateMismatch: (v: string) => `позадински део ${v} – верзије се разликују`,
  author: 'Аутор',
  authorValue: 'Marc Kronberg',
  source: 'Изворни код',
  sourceValue: 'github.com/krocon/files-and-folders-tauri',
  credits: 'Списак датотека',
  creditsValue: 'GuiExpert Table',
  loading: 'Учитавање…',
  noBackend: 'Подаци о верзији доступни су само у десктоп апликацији.',
  copy: 'Копирај',
  copied: 'Копирано у оставу.',
  close: 'Затвори',
  os: { macos: 'macOS', windows: 'Windows', linux: 'Linux' } as Record<string, string>,
};
