import type { METADATA_EN } from '../../features/metadata/metadata-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const metadata: PartialTranslation<typeof METADATA_EN> = {
  searching: 'Qed ifittex ExifTool…',
  found: 'ExifTool instab.',
  missing: 'ExifTool mhuwiex installat.',
  tooOld: (found: string) => `ExifTool huwa qadim wisq (instabet ${found}, meħtieġa 12.38).`,
  failed: 'ExifTool ma setax jinbeda.',
  macPackage: 'Jew installa l-pakkett għal macOS minn exiftool.org.',
  windowsPackage: 'Installa l-pakkett għal Windows minn exiftool.org.',
  windowsRename: 'Biddel l-isem tal-programm mill-pakkett – inkella ma jinstabx:',
  setting:
    'Installat x’imkien ieħor? Issettja l-mogħdija sħiħa taħt Settings → Għodod → “Programm ExifTool”.',
  configuredMissing:
    'Il-mogħdija kkonfigurata ma twassalx għal programm. Ikkoreġiha jew neħħiha taħt Settings → Għodod → “Programm ExifTool”.',
  rescan: 'Erġa’ fittex',
  install: 'Installa b’Homebrew',
  installing: 'Qed jiġi installat ExifTool…',
  installInfo:
    'ExifTool (liċenzja ta’ Perl: Artistic jew GPL) jiġi installat permezz ta’ Homebrew minn homebrew-core. Files and Folders la jfornih u lanqas jaġġornah.',
  homepage: 'Iftaħ il-paġna tal-proġett',
};
