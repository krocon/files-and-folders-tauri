import type { PACKAGE_SCRIPTS_EN } from '../../features/packagescripts/package-scripts-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const packageScripts: PartialTranslation<typeof PACKAGE_SCRIPTS_EN> = {
  title: 'Scripts',
  filterLabel: 'Filtra els scripts',
  filterPlaceholder: 'Filtra els scripts…',
  listLabel: 'Scripts del paquet',
  noMatch: 'No hi ha cap script que coincideixi.',
  openFile: 'Obre el fitxer',
  close: 'Tanca',
  terminalDisabled: 'El terminal integrat està desactivat a les preferències.',
  runHint: (pm: string, name: string) => `Executa «${pm} run ${name}» al terminal`,
};
