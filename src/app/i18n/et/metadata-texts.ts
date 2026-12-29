import type { METADATA_EN } from '../../features/metadata/metadata-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const metadata: PartialTranslation<typeof METADATA_EN> = {
  searching: 'ExifTooli otsimine…',
  found: 'ExifTool on leitud.',
  missing: 'ExifTool pole installitud.',
  tooOld: (found: string) => `ExifTool on liiga vana (leitud ${found}, vaja 12.38).`,
  failed: 'ExifTooli ei saanud käivitada.',
  macPackage: 'Või installige macOS-i pakett saidilt exiftool.org.',
  windowsPackage: 'Installige Windowsi pakett saidilt exiftool.org.',
  windowsRename: 'Nimetage paketis olev programm ümber – muidu seda ei leita:',
  setting: 'Installitud mujale? Määrake täielik tee: Sätted → Tööriistad → „Programm ExifTool”.',
  configuredMissing:
    'Seadistatud tee ei vii ühegi programmini. Parandage või tühjendage see: Sätted → Tööriistad → „Programm ExifTool”.',
  rescan: 'Otsi uuesti',
  install: 'Installi Homebrew abil',
  installing: 'ExifTooli installimine…',
  installInfo:
    'ExifTool (Perli litsents: Artistic või GPL) installitakse Homebrew abil homebrew-core’ist. Files and Folders ei sisalda ega uuenda seda.',
  homepage: 'Ava projekti leht',
};
