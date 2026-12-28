import type { METADATA_EN } from '../../features/metadata/metadata-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const metadata: PartialTranslation<typeof METADATA_EN> = {
  searching: 'Yn chwilio am ExifTool…',
  found: 'Canfuwyd ExifTool.',
  missing: 'Nid yw ExifTool wedi’i osod.',
  tooOld: (found: string) => `Mae ExifTool yn rhy hen (canfuwyd ${found}, mae angen 12.38).`,
  failed: 'Methwyd cychwyn ExifTool.',
  macPackage: 'Neu gosodwch y pecyn macOS o exiftool.org.',
  windowsPackage: 'Gosodwch y pecyn Windows o exiftool.org.',
  windowsRename: 'Ailenwch y rhaglen o’r pecyn – fel arall ni chaiff ei chanfod:',
  setting:
    'Wedi’i osod yn rhywle arall? Gosodwch y llwybr llawn o dan Gosodiadau → Offer → “Rhaglen ExifTool”.',
  configuredMissing:
    'Nid yw’r llwybr a ffurfweddwyd yn enwi rhaglen. Cywirwch neu cliriwch ef o dan Gosodiadau → Offer → “Rhaglen ExifTool”.',
  rescan: 'Chwilio eto',
  install: 'Gosod gyda Homebrew',
  installing: 'Yn gosod ExifTool…',
  installInfo:
    'Gosodir ExifTool (trwydded Perl: Artistic neu GPL) drwy Homebrew o homebrew-core. Nid yw Files and Folders yn ei gynnwys nac yn ei ddiweddaru.',
  homepage: 'Agor tudalen y prosiect',
};
