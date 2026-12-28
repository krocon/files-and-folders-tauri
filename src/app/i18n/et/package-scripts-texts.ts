import type { PACKAGE_SCRIPTS_EN } from '../../features/packagescripts/package-scripts-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const packageScripts: PartialTranslation<typeof PACKAGE_SCRIPTS_EN> = {
  title: 'Skriptid',
  filterLabel: 'Filtreeri skripte',
  filterPlaceholder: 'Filtreeri skripte…',
  listLabel: 'Paketi skriptid',
  noMatch: 'Sobivaid skripte pole.',
  openFile: 'Ava fail',
  close: 'Sule',
  terminalDisabled: 'Sisseehitatud terminal on sätetes välja lülitatud.',
  runHint: (pm: string, name: string) => `Käivita terminalis „${pm} run ${name}”`,
};
