import type { METADATA_EN } from '../../features/metadata/metadata-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of reading metadata (083). */
export const metadata: PartialTranslation<typeof METADATA_EN> = {
  searching: 'Traženje programa ExifTool…',
  found: 'ExifTool je pronađen.',
  missing: 'ExifTool nije instaliran.',
  tooOld: (found) => `ExifTool je prestar (pronađeno ${found}, potrebno 12.38).`,
  failed: 'ExifTool se nije mogao pokrenuti.',
  macPackage: 'Ili instalirajte paket za macOS sa stranice exiftool.org.',
  windowsPackage: 'Instalirajte paket za Windows sa stranice exiftool.org.',
  windowsRename: 'Preimenujte program iz paketa – inače se neće pronaći:',
  setting: 'Instalirano je drugdje? Unesite punu putanju u Postavke → Alati → „Program ExifTool”.',
  configuredMissing:
    'Postavljena putanja ne vodi do programa. Ispravite je ili izbrišite u Postavke → Alati → „Program ExifTool”.',
  rescan: 'Traži ponovno',
  install: 'Instaliraj putem Homebrewa',
  installing: 'Instaliranje programa ExifTool…',
  installInfo:
    'ExifTool (licenca Perla: Artistic ili GPL) instalira se putem Homebrewa iz repozitorija homebrew-core. Files and Folders ga ne isporučuje i ne ažurira.',
  homepage: 'Otvori stranicu projekta',
};
