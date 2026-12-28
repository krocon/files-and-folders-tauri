import type { PartialTranslation } from '../../core/i18n/i18n';
import type { METADATA_EN } from '../../features/metadata/metadata-texts';

/** Textes français des métadonnées (083). */
export const metadata: PartialTranslation<typeof METADATA_EN> = {
  searching: 'Recherche d’ExifTool…',
  found: 'ExifTool trouvé.',
  missing: 'ExifTool n’est pas installé.',
  tooOld: (found) => `ExifTool est trop ancien (${found} trouvé, 12.38 nécessaire).`,
  failed: 'Impossible de démarrer ExifTool.',
  macPackage: 'Ou installez le paquet macOS d’exiftool.org.',
  windowsPackage: 'Installez le paquet Windows d’exiftool.org.',
  windowsRename: 'Renommez le programme du paquet, sinon il n’est pas trouvé :',
  setting:
    'Installé ailleurs ? Indiquez le chemin complet dans Paramètres → Outils → « Programme ExifTool ».',
  configuredMissing:
    'Le chemin configuré ne désigne aucun programme. Corrigez-le ou effacez-le dans Paramètres → Outils → « Programme ExifTool ».',
  rescan: 'Rechercher à nouveau',
  install: 'Installer avec Homebrew',
  installing: 'Installation d’ExifTool…',
  installInfo:
    'ExifTool (licence Perl : Artistic ou GPL) est installé via Homebrew depuis homebrew-core. Files and Folders ne le fournit pas et ne le met pas à jour.',
  homepage: 'Ouvrir la page du projet',
};
