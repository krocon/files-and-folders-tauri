import type { METADATA_EN } from '../../features/metadata/metadata-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const metadata: PartialTranslation<typeof METADATA_EN> = {
  searching: 'ExifTool bilatzen…',
  found: 'ExifTool aurkitu da.',
  missing: 'ExifTool ez dago instalatuta.',
  tooOld: (found: string) =>
    `ExifTool zaharregia da (aurkitutako bertsioa: ${found}, beharrezkoa: 12.38).`,
  failed: 'Ezin izan da ExifTool abiarazi.',
  macPackage: 'Edo instalatu exiftool.org webguneko macOS paketea.',
  windowsPackage: 'Instalatu exiftool.org webguneko Windows paketea.',
  windowsRename: 'Berrizendatu paketeko programa – bestela ez da aurkitzen:',
  setting:
    'Beste leku batean instalatuta? Ezarri bide-izen osoa hemen: Ezarpenak → Tresnak → “ExifTool programa”.',
  configuredMissing:
    'Konfiguratutako bide-izenak ez du programarik adierazten. Zuzendu edo garbitu hemen: Ezarpenak → Tresnak → “ExifTool programa”.',
  rescan: 'Bilatu berriro',
  install: 'Instalatu Homebrew bidez',
  installing: 'ExifTool instalatzen…',
  installInfo:
    'ExifTool (Perl lizentzia: Artistic edo GPL) Homebrew bidez instalatzen da, homebrew-core biltegitik. Files and Folders aplikazioak ez du ez banatzen, ez eguneratzen.',
  homepage: 'Ireki proiektuaren orria',
};
