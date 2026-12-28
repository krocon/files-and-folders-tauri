import type { METADATA_EN } from '../../features/metadata/metadata-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of reading metadata (083). */
export const metadata: PartialTranslation<typeof METADATA_EN> = {
  searching: 'ExifTool gëtt gesicht…',
  found: 'ExifTool fonnt.',
  missing: 'ExifTool ass net installéiert.',
  tooOld: (found: string) => `ExifTool ass ze al (fonnt: ${found}, gebraucht gëtt 12.38).`,
  failed: 'ExifTool konnt net gestart ginn.',
  macPackage: 'Oder installéiert de macOS-Package vun exiftool.org.',
  windowsPackage: 'Installéiert de Windows-Package vun exiftool.org.',
  windowsRename: 'Benennt de Programm aus dem Package ëm – soss gëtt en net fonnt:',
  setting:
    'Soss anzwousch installéiert? Gitt de komplette Pad ënner Astellungen → Tools → „ExifTool-Programm“ an.',
  configuredMissing:
    'De konfiguréierte Pad féiert net bei e Programm. Verbessert oder läscht en ënner Astellungen → Tools → „ExifTool-Programm“.',
  rescan: 'Nach eng Kéier sichen',
  install: 'Mat Homebrew installéieren',
  installing: 'ExifTool gëtt installéiert…',
  installInfo:
    'ExifTool (Perl-Lizenz: Artistic oder GPL) gëtt iwwer Homebrew aus homebrew-core installéiert. Files and Folders liwwert en net mat an aktualiséiert en och net.',
  homepage: 'Projetssäit opmaachen',
};
