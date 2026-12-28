import type { METADATA_EN } from '../../features/metadata/metadata-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const metadata: PartialTranslation<typeof METADATA_EN> = {
  searching: 'Po kërkohet ExifTool…',
  found: 'ExifTool u gjet.',
  missing: 'ExifTool nuk është i instaluar.',
  tooOld: (found: string) => `ExifTool është tepër i vjetër (u gjet ${found}, nevojitet 12.38).`,
  failed: 'ExifTool nuk u nis dot.',
  macPackage: 'Ose instaloni paketën për macOS nga exiftool.org.',
  windowsPackage: 'Instaloni paketën për Windows nga exiftool.org.',
  windowsRename: 'Riemërtoni programin nga paketa – përndryshe nuk gjendet:',
  setting:
    'E keni instaluar diku tjetër? Vendosni shtegun e plotë te Cilësimet → Mjetet → „Programi ExifTool“.',
  configuredMissing:
    'Shtegu i konfiguruar nuk tregon asnjë program. Korrigjojeni ose fshijeni te Cilësimet → Mjetet → „Programi ExifTool“.',
  rescan: 'Kërko përsëri',
  install: 'Instalo me Homebrew',
  installing: 'Po instalohet ExifTool…',
  installInfo:
    'ExifTool (licenca Perl: Artistic ose GPL) instalohet përmes Homebrew nga homebrew-core. Files and Folders as nuk e përmban dhe as nuk e përditëson.',
  homepage: 'Hap faqen e projektit',
};
