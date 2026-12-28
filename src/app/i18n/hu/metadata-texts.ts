import type { METADATA_EN } from '../../features/metadata/metadata-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const metadata: PartialTranslation<typeof METADATA_EN> = {
  searching: 'Az ExifTool keresése…',
  found: 'Az ExifTool megvan.',
  missing: 'Az ExifTool nincs telepítve.',
  tooOld: (found: string) => `Az ExifTool túl régi (talált verzió: ${found}, szükséges: 12.38).`,
  failed: 'Az ExifTool nem indítható el.',
  macPackage: 'Vagy telepítse a macOS-csomagot az exiftool.org oldalról.',
  windowsPackage: 'Telepítse a Windows-csomagot az exiftool.org oldalról.',
  windowsRename: 'Nevezze át a csomagban lévő programot – különben nem található meg:',
  setting:
    'Máshová telepítette? Adja meg a teljes útvonalat itt: Beállítások → Eszközök → „ExifTool program”.',
  configuredMissing:
    'A beállított útvonalon nincs program. Javítsa vagy törölje itt: Beállítások → Eszközök → „ExifTool program”.',
  rescan: 'Keresés újra',
  install: 'Telepítés Homebrew segítségével',
  installing: 'Az ExifTool telepítése…',
  installInfo:
    'Az ExifTool (Perl-licenc: Artistic vagy GPL) a Homebrew segítségével, a homebrew-core tárolóból települ. A Files and Folders nem tartalmazza és nem is frissíti.',
  homepage: 'Projektoldal megnyitása',
};
