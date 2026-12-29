import type { METADATA_EN } from '../../features/metadata/metadata-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const metadata: PartialTranslation<typeof METADATA_EN> = {
  searching: 'ExifTool zoeken…',
  found: 'ExifTool gevonden.',
  missing: 'ExifTool is niet geïnstalleerd.',
  tooOld: (found: string) => `ExifTool is te oud (gevonden: ${found}, nodig: 12.38).`,
  failed: 'ExifTool kan niet worden gestart.',
  macPackage: 'Of installeer het macOS-pakket van exiftool.org.',
  windowsPackage: 'Installeer het Windows-pakket van exiftool.org.',
  windowsRename: 'Hernoem het programma uit het pakket – anders wordt het niet gevonden:',
  setting:
    'Ergens anders geïnstalleerd? Stel het volledige pad in via Instellingen → Hulpprogramma’s → “ExifTool-programma”.',
  configuredMissing:
    'Op het ingestelde pad staat geen programma. Corrigeer of wis het via Instellingen → Hulpprogramma’s → “ExifTool-programma”.',
  rescan: 'Opnieuw zoeken',
  install: 'Installeren met Homebrew',
  installing: 'ExifTool installeren…',
  installInfo:
    'ExifTool (Perl-licentie: Artistic of GPL) wordt via Homebrew geïnstalleerd vanuit homebrew-core. Files and Folders levert het niet mee en werkt het niet bij.',
  homepage: 'Projectpagina openen',
};
