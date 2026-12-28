import type { PartialTranslation } from '../../core/i18n/i18n';
import type { METADATA_EN } from '../../features/metadata/metadata-texts';

/** Русские тексты метаданных (083). */
export const metadata: PartialTranslation<typeof METADATA_EN> = {
  searching: 'Поиск ExifTool…',
  found: 'ExifTool найден.',
  missing: 'ExifTool не установлен.',
  tooOld: (found) => `ExifTool слишком старый (найдена версия ${found}, нужна 12.38).`,
  failed: 'Не удалось запустить ExifTool.',
  macPackage: 'Или установите пакет для macOS с exiftool.org.',
  windowsPackage: 'Установите пакет для Windows с exiftool.org.',
  windowsRename: 'Переименуйте программу из пакета, иначе она не будет найдена:',
  setting:
    'Установлено в другом месте? Укажите полный путь в Настройки → Инструменты → «Программа ExifTool».',
  configuredMissing:
    'По указанному пути нет программы. Исправьте или очистите его в Настройки → Инструменты → «Программа ExifTool».',
  rescan: 'Искать снова',
  install: 'Установить через Homebrew',
  installing: 'Установка ExifTool…',
  installInfo:
    'ExifTool (лицензия Perl: Artistic или GPL) устанавливается через Homebrew из homebrew-core. Files and Folders не поставляет и не обновляет его.',
  homepage: 'Открыть страницу проекта',
};
