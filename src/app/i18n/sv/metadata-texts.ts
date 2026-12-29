import type { METADATA_EN } from '../../features/metadata/metadata-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of reading metadata (083). */
export const metadata: PartialTranslation<typeof METADATA_EN> = {
  searching: 'Söker efter ExifTool…',
  found: 'ExifTool hittades.',
  missing: 'ExifTool är inte installerat.',
  tooOld: (found: string) => `ExifTool är för gammalt (hittade ${found}, 12.38 krävs).`,
  failed: 'ExifTool kunde inte startas.',
  macPackage: 'Eller installera macOS-paketet från exiftool.org.',
  windowsPackage: 'Installera Windows-paketet från exiftool.org.',
  windowsRename: 'Byt namn på programmet i paketet – annars hittas det inte:',
  setting:
    'Installerat någon annanstans? Ange den fullständiga sökvägen under Inställningar → Verktyg → ”ExifTool-program”.',
  configuredMissing:
    'Den konfigurerade sökvägen leder inte till något program. Rätta eller rensa den under Inställningar → Verktyg → ”ExifTool-program”.',
  rescan: 'Sök igen',
  install: 'Installera med Homebrew',
  installing: 'Installerar ExifTool…',
  installInfo:
    'ExifTool (Perl-licens: Artistic eller GPL) installeras via Homebrew från homebrew-core. Files and Folders varken levererar eller uppdaterar det.',
  homepage: 'Öppna projektsidan',
};
