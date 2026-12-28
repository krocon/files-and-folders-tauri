import type { METADATA_EN } from '../../features/metadata/metadata-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of reading metadata (083). */
export const metadata: PartialTranslation<typeof METADATA_EN> = {
  searching: 'Пошук ExifTool…',
  found: 'ExifTool знайдено.',
  missing: 'ExifTool не встановлено.',
  tooOld: (found: string) => `ExifTool застарий (знайдено ${found}, потрібно 12.38).`,
  failed: 'Не вдалося запустити ExifTool.',
  macPackage: 'Або встановіть пакет для macOS з exiftool.org.',
  windowsPackage: 'Встановіть пакет для Windows з exiftool.org.',
  windowsRename: 'Перейменуйте програму з пакета – інакше її не буде знайдено:',
  setting:
    'Встановлено в іншому місці? Вкажіть повний шлях у розділі «Налаштування» → «Інструменти» → «Програма ExifTool».',
  configuredMissing:
    'Указаний шлях не веде до програми. Виправте або очистьте його в розділі «Налаштування» → «Інструменти» → «Програма ExifTool».',
  rescan: 'Шукати ще раз',
  install: 'Встановити через Homebrew',
  installing: 'Встановлення ExifTool…',
  installInfo:
    'ExifTool (ліцензія Perl: Artistic або GPL) встановлюється через Homebrew із homebrew-core. Files and Folders не постачає і не оновлює його.',
  homepage: 'Відкрити сторінку проєкту',
};
