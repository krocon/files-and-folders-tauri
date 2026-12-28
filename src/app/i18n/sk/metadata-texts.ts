import type { METADATA_EN } from '../../features/metadata/metadata-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of reading metadata (083). */
export const metadata: PartialTranslation<typeof METADATA_EN> = {
  searching: 'Hľadá sa ExifTool…',
  found: 'ExifTool sa našiel.',
  missing: 'ExifTool nie je nainštalovaný.',
  tooOld: (found: string) => `ExifTool je príliš starý (nájdená ${found}, potrebná 12.38).`,
  failed: 'ExifTool sa nepodarilo spustiť.',
  macPackage: 'Alebo si nainštalujte balík pre macOS zo stránky exiftool.org.',
  windowsPackage: 'Nainštalujte si balík pre Windows zo stránky exiftool.org.',
  windowsRename: 'Program z balíka premenujte – inak sa nenájde:',
  setting:
    'Je nainštalovaný inde? Zadajte úplnú cestu v časti Nastavenia → Nástroje → „Program ExifTool“.',
  configuredMissing:
    'Nastavená cesta neukazuje na program. Opravte ju alebo vymažte v časti Nastavenia → Nástroje → „Program ExifTool“.',
  rescan: 'Hľadať znova',
  install: 'Inštalovať cez Homebrew',
  installing: 'Inštaluje sa ExifTool…',
  installInfo:
    'ExifTool (licencia Perl: Artistic alebo GPL) sa inštaluje cez Homebrew z homebrew-core. Files and Folders ho nedodáva ani neaktualizuje.',
  homepage: 'Otvoriť stránku projektu',
};
