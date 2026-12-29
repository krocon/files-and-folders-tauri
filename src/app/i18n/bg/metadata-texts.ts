import type { METADATA_EN } from '../../features/metadata/metadata-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const metadata: PartialTranslation<typeof METADATA_EN> = {
  searching: 'Търсене на ExifTool…',
  found: 'ExifTool е намерен.',
  missing: 'ExifTool не е инсталиран.',
  tooOld: (found: string) => `ExifTool е твърде стар (намерена версия ${found}, нужна 12.38).`,
  failed: 'ExifTool не можа да се стартира.',
  macPackage: 'Или инсталирайте пакета за macOS от exiftool.org.',
  windowsPackage: 'Инсталирайте пакета за Windows от exiftool.org.',
  windowsRename: 'Преименувайте програмата от пакета – иначе няма да бъде намерена:',
  setting:
    'Инсталиран е другаде? Задайте пълния път в Настройки → Инструменти → „Програма ExifTool“.',
  configuredMissing:
    'Зададеният път не води до програма. Поправете го или го изчистете в Настройки → Инструменти → „Програма ExifTool“.',
  rescan: 'Повторно търсене',
  install: 'Инсталиране с Homebrew',
  installing: 'Инсталиране на ExifTool…',
  installInfo:
    'ExifTool (лиценз на Perl: Artistic или GPL) се инсталира с Homebrew от homebrew-core. Files and Folders нито го разпространява, нито го актуализира.',
  homepage: 'Отваряне на страницата на проекта',
};
