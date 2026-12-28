import type { METADATA_EN } from '../../features/metadata/metadata-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of reading metadata (083). */
export const metadata: PartialTranslation<typeof METADATA_EN> = {
  searching: 'Пошук ExifTool…',
  found: 'ExifTool знойдзены.',
  missing: 'ExifTool не ўсталяваны.',
  tooOld: (found: string) => `ExifTool занадта стары (знойдзена версія ${found}, патрэбна 12.38).`,
  failed: 'Не ўдалося запусціць ExifTool.',
  macPackage: 'Або ўсталюйце пакет для macOS з exiftool.org.',
  windowsPackage: 'Усталюйце пакет для Windows з exiftool.org.',
  windowsRename: 'Перайменуйце праграму з пакета – інакш яна не будзе знойдзена:',
  setting:
    'Усталяваны ў іншым месцы? Задайце поўны шлях: «Налады» → «Інструменты» → «Праграма ExifTool».',
  configuredMissing:
    'Зададзены шлях не вядзе да праграмы. Выпраўце або ачысціце яго: «Налады» → «Інструменты» → «Праграма ExifTool».',
  rescan: 'Шукаць зноў',
  install: 'Усталяваць праз Homebrew',
  installing: 'Усталяванне ExifTool…',
  installInfo:
    'ExifTool (ліцэнзія Perl: Artistic або GPL) усталёўваецца праз Homebrew з homebrew-core. Files and Folders не пастаўляе і не абнаўляе яго.',
  homepage: 'Адкрыць старонку праекта',
};
