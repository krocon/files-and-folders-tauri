import type { PACKAGE_SCRIPTS_EN } from '../../features/packagescripts/package-scripts-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the `package.json` scripts popup. */
export const packageScripts: PartialTranslation<typeof PACKAGE_SCRIPTS_EN> = {
  title: 'Skripter',
  filterLabel: 'Skripter filteren',
  filterPlaceholder: 'Skripter filteren…',
  listLabel: 'Skripter vum Package',
  noMatch: 'Kee Skript passt.',
  openFile: 'Fichier opmaachen',
  close: 'Zoumaachen',
  terminalDisabled: 'Den agebauten Terminal ass an den Astellungen ausgeschalt.',
  runHint: (pm: string, name: string) => `„${pm} run ${name}“ am Terminal ausféieren`,
};
