import type { METADATA_EN } from '../../features/metadata/metadata-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const metadata: PartialTranslation<typeof METADATA_EN> = {
  searching: 'Тражење програма ExifTool…',
  found: 'ExifTool је пронађен.',
  missing: 'ExifTool није инсталиран.',
  tooOld: (found: string) => `ExifTool је престар (пронађен ${found}, потребан 12.38).`,
  failed: 'ExifTool није било могуће покренути.',
  macPackage: 'Или инсталирајте macOS пакет са сајта exiftool.org.',
  windowsPackage: 'Инсталирајте Windows пакет са сајта exiftool.org.',
  windowsRename: 'Преименујте програм из пакета – иначе неће бити пронађен:',
  setting:
    'Инсталиран је негде другде? Задајте пуну путању под Подешавања → Алатке → „Програм ExifTool“.',
  configuredMissing:
    'Задата путања не води до програма. Исправите је или је обришите под Подешавања → Алатке → „Програм ExifTool“.',
  rescan: 'Тражи поново',
  install: 'Инсталирај помоћу Homebrew',
  installing: 'Инсталирање програма ExifTool…',
  installInfo:
    'ExifTool (Perl лиценца: Artistic или GPL) инсталира се помоћу програма Homebrew из homebrew-core. Files and Folders га не испоручује и не ажурира.',
  homepage: 'Отвори страницу пројекта',
};
