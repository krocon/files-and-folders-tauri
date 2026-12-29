import { PartialTranslation } from '../../core/i18n/i18n';
import type { PACKAGE_SCRIPTS_EN } from '../../features/packagescripts/package-scripts-texts';

export const packageScripts: PartialTranslation<typeof PACKAGE_SCRIPTS_EN> = {
  title: 'Scripts',
  filterLabel: 'Filtrar scripts',
  filterPlaceholder: 'Filtrar scripts…',
  listLabel: 'Scripts del paquete',
  noMatch: 'No hay scripts que coincidan.',
  openFile: 'Abrir archivo',
  close: 'Cerrar',
  terminalDisabled: 'El terminal integrado está desactivado en la configuración.',
  runHint: (pm, name) => `Ejecutar «${pm} run ${name}» en el terminal`,
};
