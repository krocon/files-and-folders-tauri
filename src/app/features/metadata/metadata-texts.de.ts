import type { Translation } from '../../core/i18n/i18n';
import type { METADATA_EN } from './metadata-texts';

/** Deutsche Texte der Metadaten (083). */
export const METADATA_DE: Translation<typeof METADATA_EN> = {
  searching: 'Suche ExifTool…',
  found: 'ExifTool gefunden.',
  missing: 'ExifTool ist nicht installiert.',
  tooOld: (found) => `ExifTool ist zu alt (gefunden ${found}, nötig ist 12.38).`,
  failed: 'ExifTool ließ sich nicht starten.',
  macPackage: 'Oder das macOS-Paket von exiftool.org installieren.',
  windowsPackage: 'Das Windows-Paket von exiftool.org installieren.',
  windowsRename: 'Das Programm aus dem Paket umbenennen – sonst wird es nicht gefunden:',
  setting:
    'Woanders installiert? Den vollen Pfad unter Einstellungen → Tools → „ExifTool-Programm“ eintragen.',
  configuredMissing:
    'Unter dem eingestellten Pfad liegt kein Programm. Unter Einstellungen → Tools → „ExifTool-Programm“ berichtigen oder leeren.',
  rescan: 'Erneut suchen',
  install: 'Mit Homebrew installieren',
  installing: 'ExifTool wird installiert…',
  installInfo:
    'ExifTool (Perl-Lizenz: Artistic oder GPL) wird über Homebrew aus homebrew-core installiert. Files and Folders liefert und aktualisiert es nicht.',
  homepage: 'Projektseite öffnen',
};
