import type { METADATA_EN } from '../../features/metadata/metadata-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const metadata: PartialTranslation<typeof METADATA_EN> = {
  searching: 'Се бара ExifTool…',
  found: 'ExifTool е најден.',
  missing: 'ExifTool не е инсталиран.',
  tooOld: (found: string) => `ExifTool е престар (најдена е ${found}, потребна е 12.38).`,
  failed: 'ExifTool не можеше да се стартува.',
  macPackage: 'Или инсталирајте го пакетот за macOS од exiftool.org.',
  windowsPackage: 'Инсталирајте го пакетот за Windows од exiftool.org.',
  windowsRename: 'Преименувајте ја програмата од пакетот – инаку нема да се најде:',
  setting:
    'Инсталиран е на друго место? Поставете ја целосната патека под Поставки → Алатки → „Програма ExifTool“.',
  configuredMissing:
    'На поставената патека нема програма. Поправете ја или исчистете ја под Поставки → Алатки → „Програма ExifTool“.',
  rescan: 'Пребарај повторно',
  install: 'Инсталирај со Homebrew',
  installing: 'Се инсталира ExifTool…',
  installInfo:
    'ExifTool (лиценца на Perl: Artistic или GPL) се инсталира преку Homebrew од homebrew-core. Files and Folders ниту го испорачува ниту го ажурира.',
  homepage: 'Отвори ја страницата на проектот',
};
