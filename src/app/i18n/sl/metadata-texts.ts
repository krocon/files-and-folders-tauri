import type { METADATA_EN } from '../../features/metadata/metadata-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const metadata: PartialTranslation<typeof METADATA_EN> = {
  searching: 'Iskanje programa ExifTool…',
  found: 'ExifTool je najden.',
  missing: 'ExifTool ni nameščen.',
  tooOld: (found) => `ExifTool je prestar (najdena različica ${found}, potrebna 12.38).`,
  failed: 'Programa ExifTool ni bilo mogoče zagnati.',
  macPackage: 'Lahko pa namestite tudi paket za macOS s spletnega mesta exiftool.org.',
  windowsPackage: 'Namestite paket za Windows s spletnega mesta exiftool.org.',
  windowsRename: 'Program iz paketa preimenujte – sicer ga ni mogoče najti:',
  setting:
    'Je nameščen drugje? Polno pot nastavite v razdelku Nastavitve → Orodja → »Program ExifTool«.',
  configuredMissing:
    'Nastavljena pot ne vodi do programa. Popravite jo ali počistite v razdelku Nastavitve → Orodja → »Program ExifTool«.',
  rescan: 'Išči znova',
  install: 'Namesti s Homebrew',
  installing: 'Nameščanje programa ExifTool…',
  installInfo:
    'ExifTool (licenca Perl: Artistic ali GPL) se namesti prek Homebrew iz homebrew-core. Files and Folders ga ne vsebuje in ga ne posodablja.',
  homepage: 'Odpri stran projekta',
};
