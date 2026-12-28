import type { METADATA_EN } from '../../features/metadata/metadata-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const metadata: PartialTranslation<typeof METADATA_EN> = {
  searching: 'Traženje programa ExifTool…',
  found: 'ExifTool je pronađen.',
  missing: 'ExifTool nije instaliran.',
  tooOld: (found: string) => `ExifTool je prestar (pronađena verzija ${found}, potrebna 12.38).`,
  failed: 'ExifTool nije moguće pokrenuti.',
  macPackage: 'Ili instalirajte macOS paket sa exiftool.org.',
  windowsPackage: 'Instalirajte Windows paket sa exiftool.org.',
  windowsRename: 'Preimenujte program iz paketa – inače neće biti pronađen:',
  setting:
    'Instaliran je na drugom mjestu? Unesite punu putanju pod Postavke → Alati → „Program ExifTool”.',
  configuredMissing:
    'Podešena putanja ne vodi do programa. Ispravite je ili ispraznite pod Postavke → Alati → „Program ExifTool”.',
  rescan: 'Traži ponovo',
  install: 'Instaliraj pomoću Homebrewa',
  installing: 'Instaliranje programa ExifTool…',
  installInfo:
    'ExifTool (Perl licenca: Artistic ili GPL) instalira se preko Homebrewa iz homebrew-core. Files and Folders ga ne isporučuje i ne ažurira.',
  homepage: 'Otvori stranicu projekta',
};
