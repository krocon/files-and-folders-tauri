import type { METADATA_EN } from '../../features/metadata/metadata-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const metadata: PartialTranslation<typeof METADATA_EN> = {
  searching: 'Ieškoma ExifTool…',
  found: 'ExifTool rasta.',
  missing: 'ExifTool neįdiegta.',
  tooOld: (found: string) => `ExifTool per sena (rasta ${found}, reikia 12.38).`,
  failed: 'ExifTool paleisti nepavyko.',
  macPackage: 'Arba įdiekite macOS paketą iš exiftool.org.',
  windowsPackage: 'Įdiekite „Windows“ paketą iš exiftool.org.',
  windowsRename: 'Pervadinkite paketo programą – kitaip ji nebus rasta:',
  setting:
    'Įdiegta kitoje vietoje? Nurodykite visą kelią skiltyje „Nustatymai“ → „Įrankiai“ → „ExifTool programa“.',
  configuredMissing:
    'Nurodytu keliu programos nėra. Pataisykite kelią arba išvalykite jį skiltyje „Nustatymai“ → „Įrankiai“ → „ExifTool programa“.',
  rescan: 'Ieškoti dar kartą',
  install: 'Įdiegti su Homebrew',
  installing: 'Diegiama ExifTool…',
  installInfo:
    'ExifTool („Perl“ licencija: Artistic arba GPL) diegiama per Homebrew iš homebrew-core. „Files and Folders“ jos nepateikia ir nenaujina.',
  homepage: 'Atidaryti projekto puslapį',
};
