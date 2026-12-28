import type { METADATA_EN } from '../../features/metadata/metadata-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of reading metadata (083). */
export const metadata: PartialTranslation<typeof METADATA_EN> = {
  searching: 'Leita að ExifTool…',
  found: 'ExifTool fannst.',
  missing: 'ExifTool er ekki uppsett.',
  tooOld: (found: string) => `ExifTool er of gamalt (fann ${found}, krafist er 12.38).`,
  failed: 'Ekki tókst að ræsa ExifTool.',
  macPackage: 'Eða settu upp macOS-pakkann frá exiftool.org.',
  windowsPackage: 'Settu upp Windows-pakkann frá exiftool.org.',
  windowsRename: 'Endurnefndu forritið úr pakkanum – annars finnst það ekki:',
  setting:
    'Uppsett annars staðar? Sláðu inn fulla slóð undir Stillingar → Verkfæri → „ExifTool-forrit“.',
  configuredMissing:
    'Slóðin í stillingunum vísar ekki á forrit. Leiðréttu hana eða hreinsaðu undir Stillingar → Verkfæri → „ExifTool-forrit“.',
  rescan: 'Leita aftur',
  install: 'Setja upp með Homebrew',
  installing: 'Set upp ExifTool…',
  installInfo:
    'ExifTool (Perl-leyfi: Artistic eða GPL) er sett upp í gegnum Homebrew úr homebrew-core. Files and Folders dreifir því hvorki né uppfærir það.',
  homepage: 'Opna síðu verkefnisins',
};
