import type { METADATA_EN } from '../../features/metadata/metadata-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const metadata: PartialTranslation<typeof METADATA_EN> = {
  searching: 'Se caută ExifTool…',
  found: 'ExifTool a fost găsit.',
  missing: 'ExifTool nu este instalat.',
  tooOld: (found: string) => `ExifTool este prea vechi (găsit: ${found}, necesar: 12.38).`,
  failed: 'ExifTool nu a putut fi pornit.',
  macPackage: 'Sau instalați pachetul pentru macOS de pe exiftool.org.',
  windowsPackage: 'Instalați pachetul pentru Windows de pe exiftool.org.',
  windowsRename: 'Redenumiți programul din pachet – altfel nu este găsit:',
  setting:
    'Este instalat în altă parte? Indicați calea completă în Setări → Instrumente → „Program ExifTool”.',
  configuredMissing:
    'Calea configurată nu indică un program. Corectați-o sau goliți câmpul în Setări → Instrumente → „Program ExifTool”.',
  rescan: 'Caută din nou',
  install: 'Instalează cu Homebrew',
  installing: 'Se instalează ExifTool…',
  installInfo:
    'ExifTool (licența Perl: Artistic sau GPL) se instalează prin Homebrew din homebrew-core. Files and Folders nici nu îl include, nici nu îl actualizează.',
  homepage: 'Deschide pagina proiectului',
};
