import type { METADATA_EN } from '../../features/metadata/metadata-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const metadata: PartialTranslation<typeof METADATA_EN> = {
  searching: 'ExifTool á lorg…',
  found: 'Aimsíodh ExifTool.',
  missing: 'Níl ExifTool suiteáilte.',
  tooOld: (found: string) => `Tá ExifTool róshean (aimsíodh ${found}, tá 12.38 de dhíth).`,
  failed: 'Níorbh fhéidir ExifTool a thosú.',
  macPackage: 'Nó suiteáil an pacáiste macOS ó exiftool.org.',
  windowsPackage: 'Suiteáil an pacáiste Windows ó exiftool.org.',
  windowsRename: 'Athainmnigh an clár ón bpacáiste – mura ndéantar é sin, ní aimseofar é:',
  setting:
    'Suiteáilte in áit eile? Socraigh an chonair iomlán faoi Socruithe → Uirlisí → “Clár ExifTool”.',
  configuredMissing:
    'Níl aon chlár ag an gconair chumraithe. Ceartaigh nó glan í faoi Socruithe → Uirlisí → “Clár ExifTool”.',
  rescan: 'Cuardaigh arís',
  install: 'Suiteáil le Homebrew',
  installing: 'ExifTool á shuiteáil…',
  installInfo:
    'Suiteáiltear ExifTool (ceadúnas Perl: Artistic nó GPL) trí Homebrew ó homebrew-core. Ní thagann sé le Files and Folders agus ní nuashonraíonn Files and Folders é.',
  homepage: 'Oscail leathanach an tionscadail',
};
