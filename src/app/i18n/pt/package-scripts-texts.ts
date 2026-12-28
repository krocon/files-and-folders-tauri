import type { PACKAGE_SCRIPTS_EN } from '../../features/packagescripts/package-scripts-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const packageScripts: PartialTranslation<typeof PACKAGE_SCRIPTS_EN> = {
  title: 'Scripts',
  filterLabel: 'Filtrar scripts',
  filterPlaceholder: 'Filtrar scripts…',
  listLabel: 'Scripts do pacote',
  noMatch: 'Nenhum script correspondente.',
  openFile: 'Abrir ficheiro',
  close: 'Fechar',
  terminalDisabled: 'O terminal integrado está desativado nas Definições.',
  runHint: (pm: string, name: string) => `Executar “${pm} run ${name}” no terminal`,
};
