import type { ABOUT_EN } from '../../features/about/about-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the About dialog (017). */
export const about: PartialTranslation<typeof ABOUT_EN> = {
  title: 'Пра Files and Folders',
  version: 'Версія',
  build: 'Зборка',
  buildDebug: 'зборка для распрацоўкі',
  buildRelease: 'выпуск',
  platform: 'Платформа',
  tauri: 'Tauri',
  crateMismatch: (v: string) => `бэкэнд ${v} – версіі адрозніваюцца`,
  author: 'Аўтар',
  authorValue: 'Marc Kronberg',
  source: 'Зыходны код',
  sourceValue: 'github.com/krocon/files-and-folders-tauri',
  credits: 'Спіс файлаў',
  creditsValue: 'GuiExpert Table',
  loading: 'Загрузка…',
  noBackend: 'Звесткі пра версію даступныя толькі ў настольнай праграме.',
  copy: 'Капіяваць',
  copied: 'Скапіявана ў буфер абмену.',
  close: 'Закрыць',
  os: { macos: 'macOS', windows: 'Windows', linux: 'Linux' } as Record<string, string>,
};
