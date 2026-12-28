import type { METADATA_EN } from '../../features/metadata/metadata-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const metadata: PartialTranslation<typeof METADATA_EN> = {
  searching: 'Meklē ExifTool…',
  found: 'ExifTool atrasts.',
  missing: 'ExifTool nav instalēts.',
  tooOld: (found: string) => `ExifTool ir pārāk vecs (atrasts ${found}, vajadzīgs 12.38).`,
  failed: 'ExifTool nevarēja palaist.',
  macPackage: 'Vai arī instalējiet macOS pakotni no exiftool.org.',
  windowsPackage: 'Instalējiet Windows pakotni no exiftool.org.',
  windowsRename: 'Pārdēvējiet pakotnes programmu – citādi tā netiek atrasta:',
  setting:
    'Vai tas ir instalēts citur? Norādiet pilno ceļu sadaļā Iestatījumi → Rīki → „ExifTool programma”.',
  configuredMissing:
    'Konfigurētajā ceļā nav programmas. Izlabojiet vai notīriet to sadaļā Iestatījumi → Rīki → „ExifTool programma”.',
  rescan: 'Meklēt vēlreiz',
  install: 'Instalēt ar Homebrew',
  installing: 'Instalē ExifTool…',
  installInfo:
    'ExifTool (Perl licence: Artistic vai GPL) tiek instalēts ar Homebrew no homebrew-core. Files and Folders to neiekļauj un neatjaunina.',
  homepage: 'Atvērt projekta lapu',
};
