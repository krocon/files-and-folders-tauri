import type { METADATA_EN } from '../../features/metadata/metadata-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texty čtení metadat. */
export const metadata: PartialTranslation<typeof METADATA_EN> = {
  searching: 'Hledání ExifTool…',
  found: 'ExifTool nalezen.',
  missing: 'ExifTool není nainstalován.',
  tooOld: (found: string) => `ExifTool je příliš starý (nalezena verze ${found}, potřeba 12.38).`,
  failed: 'ExifTool se nepodařilo spustit.',
  macPackage: 'Nebo nainstalujte balíček pro macOS z exiftool.org.',
  windowsPackage: 'Nainstalujte balíček pro Windows z exiftool.org.',
  windowsRename: 'Přejmenujte program z balíčku – jinak nebude nalezen:',
  setting:
    'Je nainstalován jinde? Zadejte úplnou cestu v Nastavení → Nástroje → „Program ExifTool“.',
  configuredMissing:
    'Nastavená cesta nevede k žádnému programu. Opravte ji nebo vymažte v Nastavení → Nástroje → „Program ExifTool“.',
  rescan: 'Hledat znovu',
  install: 'Instalovat pomocí Homebrew',
  installing: 'Instalace ExifTool…',
  installInfo:
    'ExifTool (licence Perl: Artistic nebo GPL) se instaluje přes Homebrew z homebrew-core. Files and Folders ho nedodává ani neaktualizuje.',
  homepage: 'Otevřít stránku projektu',
};
