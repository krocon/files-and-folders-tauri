import type { METADATA_EN } from '../../features/metadata/metadata-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const metadata: PartialTranslation<typeof METADATA_EN> = {
  searching: 'S’està cercant ExifTool…',
  found: 'S’ha trobat ExifTool.',
  missing: 'ExifTool no està instal·lat.',
  tooOld: (found: string) => `ExifTool és massa antic (trobat ${found}, cal 12.38).`,
  failed: 'No s’ha pogut iniciar ExifTool.',
  macPackage: 'O bé instal·leu el paquet per al macOS d’exiftool.org.',
  windowsPackage: 'Instal·leu el paquet per al Windows d’exiftool.org.',
  windowsRename: 'Canvieu el nom del programa del paquet; si no, no es troba:',
  setting:
    'El teniu instal·lat en un altre lloc? Indiqueu-ne el camí complet a Preferències → Eines → «Programa ExifTool».',
  configuredMissing:
    'El camí configurat no apunta a cap programa. Corregiu-lo o buideu-lo a Preferències → Eines → «Programa ExifTool».',
  rescan: 'Torna a cercar',
  install: 'Instal·la amb Homebrew',
  installing: 'S’està instal·lant ExifTool…',
  installInfo:
    'ExifTool (llicència de Perl: Artistic o GPL) s’instal·la amb Homebrew des de homebrew-core. Files and Folders no l’inclou ni l’actualitza.',
  homepage: 'Obre la pàgina del projecte',
};
