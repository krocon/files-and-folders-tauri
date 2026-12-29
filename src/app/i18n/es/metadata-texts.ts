import type { PartialTranslation } from '../../core/i18n/i18n';
import type { METADATA_EN } from '../../features/metadata/metadata-texts';

/** Textos en español de los metadatos (083). */
export const metadata: PartialTranslation<typeof METADATA_EN> = {
  searching: 'Buscando ExifTool…',
  found: 'ExifTool encontrado.',
  missing: 'ExifTool no está instalado.',
  tooOld: (found) => `ExifTool es demasiado antiguo (encontrado ${found}, se necesita 12.38).`,
  failed: 'No se pudo iniciar ExifTool.',
  macPackage: 'O instala el paquete para macOS de exiftool.org.',
  windowsPackage: 'Instala el paquete para Windows de exiftool.org.',
  windowsRename: 'Cambia el nombre del programa del paquete; si no, no se encuentra:',
  setting:
    '¿Instalado en otro lugar? Indica la ruta completa en Ajustes → Herramientas → «Programa ExifTool».',
  configuredMissing:
    'La ruta configurada no corresponde a ningún programa. Corrígela o bórrala en Ajustes → Herramientas → «Programa ExifTool».',
  rescan: 'Buscar de nuevo',
  install: 'Instalar con Homebrew',
  installing: 'Instalando ExifTool…',
  installInfo:
    'ExifTool (licencia de Perl: Artistic o GPL) se instala mediante Homebrew desde homebrew-core. Files and Folders no lo incluye ni lo actualiza.',
  homepage: 'Abrir la página del proyecto',
};
