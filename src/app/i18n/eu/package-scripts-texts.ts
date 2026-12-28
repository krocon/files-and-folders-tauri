import type { PACKAGE_SCRIPTS_EN } from '../../features/packagescripts/package-scripts-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const packageScripts: PartialTranslation<typeof PACKAGE_SCRIPTS_EN> = {
  title: 'Scriptak',
  filterLabel: 'Iragazi scriptak',
  filterPlaceholder: 'Iragazi scriptak…',
  listLabel: 'Paketearen scriptak',
  noMatch: 'Ez dago bat datorren scriptik.',
  openFile: 'Ireki fitxategia',
  close: 'Itxi',
  terminalDisabled: 'Terminal integratua desaktibatuta dago ezarpenetan.',
  runHint: (pm: string, name: string) => `Exekutatu “${pm} run ${name}” terminalean`,
};
