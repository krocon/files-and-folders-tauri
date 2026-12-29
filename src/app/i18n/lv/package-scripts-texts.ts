import type { PACKAGE_SCRIPTS_EN } from '../../features/packagescripts/package-scripts-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const packageScripts: PartialTranslation<typeof PACKAGE_SCRIPTS_EN> = {
  title: 'Skripti',
  filterLabel: 'Filtrēt skriptus',
  filterPlaceholder: 'Filtrēt skriptus…',
  listLabel: 'Pakotnes skripti',
  noMatch: 'Nav atbilstošu skriptu.',
  openFile: 'Atvērt failu',
  close: 'Aizvērt',
  terminalDisabled: 'Iebūvētais terminālis ir izslēgts iestatījumos.',
  runHint: (pm: string, name: string) => `Izpildīt „${pm} run ${name}” terminālī`,
};
