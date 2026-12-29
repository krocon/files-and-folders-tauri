import type { METADATA_EN } from '../../features/metadata/metadata-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const metadata: PartialTranslation<typeof METADATA_EN> = {
  searching: 'Buscando ExifTool…',
  found: 'Atopouse ExifTool.',
  missing: 'ExifTool non está instalado.',
  tooOld: (found: string) =>
    `ExifTool é antigo de máis (atopouse a versión ${found}, precísase a 12.38).`,
  failed: 'Non se puido iniciar ExifTool.',
  macPackage: 'Ou instale o paquete para macOS de exiftool.org.',
  windowsPackage: 'Instale o paquete para Windows de exiftool.org.',
  windowsRename: 'Cambie o nome do programa do paquete; se non, non se atopará:',
  setting:
    'Está instalado noutro sitio? Indique a ruta completa en Axustes → Ferramentas → «Programa ExifTool».',
  configuredMissing:
    'A ruta configurada non corresponde a ningún programa. Corríxaa ou bórrea en Axustes → Ferramentas → «Programa ExifTool».',
  rescan: 'Buscar de novo',
  install: 'Instalar con Homebrew',
  installing: 'Instalando ExifTool…',
  installInfo:
    'ExifTool (licenza de Perl: Artistic ou GPL) instálase mediante Homebrew desde homebrew-core. Files and Folders non o inclúe nin o actualiza.',
  homepage: 'Abrir a páxina do proxecto',
};
