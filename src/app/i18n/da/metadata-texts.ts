import type { METADATA_EN } from '../../features/metadata/metadata-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const metadata: PartialTranslation<typeof METADATA_EN> = {
  searching: 'Leder efter ExifTool…',
  found: 'ExifTool fundet.',
  missing: 'ExifTool er ikke installeret.',
  tooOld: (found: string) => `ExifTool er for gammel (fandt ${found}, kræver 12.38).`,
  failed: 'ExifTool kunne ikke startes.',
  macPackage: 'Eller installér macOS-pakken fra exiftool.org.',
  windowsPackage: 'Installér Windows-pakken fra exiftool.org.',
  windowsRename: 'Omdøb programmet fra pakken – ellers bliver det ikke fundet:',
  setting:
    'Installeret et andet sted? Angiv den fulde sti under Indstillinger → Værktøjer → ”ExifTool-program”.',
  configuredMissing:
    'Den angivne sti fører ikke til noget program. Ret den, eller ryd den under Indstillinger → Værktøjer → ”ExifTool-program”.',
  rescan: 'Søg igen',
  install: 'Installér med Homebrew',
  installing: 'Installerer ExifTool…',
  installInfo:
    'ExifTool (Perl-licens: Artistic eller GPL) installeres med Homebrew fra homebrew-core. Files and Folders hverken medleverer eller opdaterer den.',
  homepage: 'Åbn projektsiden',
};
