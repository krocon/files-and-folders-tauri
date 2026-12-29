import type { PACKAGE_SCRIPTS_EN } from '../../features/packagescripts/package-scripts-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const packageScripts: PartialTranslation<typeof PACKAGE_SCRIPTS_EN> = {
  title: 'Scripts',
  filterLabel: 'Filtrar os scripts',
  filterPlaceholder: 'Filtrar os scripts…',
  listLabel: 'Scripts do paquete',
  noMatch: 'Ningún script coincide.',
  openFile: 'Abrir o ficheiro',
  close: 'Pechar',
  terminalDisabled: 'O terminal integrado está desactivado nos axustes.',
  runHint: (pm: string, name: string) => `Executar «${pm} run ${name}» no terminal`,
};
