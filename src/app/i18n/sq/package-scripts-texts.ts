import type { PACKAGE_SCRIPTS_EN } from '../../features/packagescripts/package-scripts-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const packageScripts: PartialTranslation<typeof PACKAGE_SCRIPTS_EN> = {
  title: 'Skriptet',
  filterLabel: 'Filtro skriptet',
  filterPlaceholder: 'Filtro skriptet…',
  listLabel: 'Skriptet e paketës',
  noMatch: 'Asnjë skript nuk përputhet.',
  openFile: 'Hap skedarin',
  close: 'Mbyll',
  terminalDisabled: 'Terminali i integruar është i çaktivizuar te Cilësimet.',
  runHint: (pm: string, name: string) => `Ekzekuto „${pm} run ${name}“ në terminal`,
};
