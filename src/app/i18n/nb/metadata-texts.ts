import type { METADATA_EN } from '../../features/metadata/metadata-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const metadata: PartialTranslation<typeof METADATA_EN> = {
  searching: 'Leter etter ExifTool…',
  found: 'ExifTool er funnet.',
  missing: 'ExifTool er ikke installert.',
  tooOld: (found: string) => `ExifTool er for gammelt (fant ${found}, trenger 12.38).`,
  failed: 'ExifTool kunne ikke startes.',
  macPackage: 'Eller installer macOS-pakken fra exiftool.org.',
  windowsPackage: 'Installer Windows-pakken fra exiftool.org.',
  windowsRename: 'Endre navnet på programmet fra pakken – ellers blir det ikke funnet:',
  setting:
    'Installert et annet sted? Angi den fullstendige banen under Innstillinger → Verktøy → «ExifTool-program».',
  configuredMissing:
    'Den konfigurerte banen peker ikke til et program. Rett den opp eller tøm den under Innstillinger → Verktøy → «ExifTool-program».',
  rescan: 'Søk på nytt',
  install: 'Installer med Homebrew',
  installing: 'Installerer ExifTool…',
  installInfo:
    'ExifTool (Perl-lisens: Artistic eller GPL) installeres via Homebrew fra homebrew-core. Files and Folders verken leverer eller oppdaterer det.',
  homepage: 'Åpne prosjektsiden',
};
