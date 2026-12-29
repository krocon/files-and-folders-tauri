import type { METADATA_EN } from '../../features/metadata/metadata-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const metadata: PartialTranslation<typeof METADATA_EN> = {
  searching: 'Etsitään ExifToolia…',
  found: 'ExifTool löytyi.',
  missing: 'ExifToolia ei ole asennettu.',
  tooOld: (found: string) => `ExifTool on liian vanha (löytyi ${found}, tarvitaan 12.38).`,
  failed: 'ExifToolia ei voitu käynnistää.',
  macPackage: 'Tai asenna macOS-paketti osoitteesta exiftool.org.',
  windowsPackage: 'Asenna Windows-paketti osoitteesta exiftool.org.',
  windowsRename: 'Nimeä paketin ohjelma uudelleen – muuten sitä ei löydetä:',
  setting:
    'Onko se asennettu muualle? Aseta täysi polku kohdassa Asetukset → Työkalut → ”ExifTool-ohjelma”.',
  configuredMissing:
    'Määritetyssä polussa ei ole ohjelmaa. Korjaa tai tyhjennä se kohdassa Asetukset → Työkalut → ”ExifTool-ohjelma”.',
  rescan: 'Etsi uudelleen',
  install: 'Asenna Homebrew’lla',
  installing: 'Asennetaan ExifToolia…',
  installInfo:
    'ExifTool (Perl-lisenssi: Artistic tai GPL) asennetaan Homebrew’lla homebrew-coresta. Files and Folders ei toimita eikä päivitä sitä.',
  homepage: 'Avaa projektin sivu',
};
