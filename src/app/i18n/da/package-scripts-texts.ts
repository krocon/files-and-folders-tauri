import type { PACKAGE_SCRIPTS_EN } from '../../features/packagescripts/package-scripts-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const packageScripts: PartialTranslation<typeof PACKAGE_SCRIPTS_EN> = {
  title: 'Scripts',
  filterLabel: 'Filtrér scripts',
  filterPlaceholder: 'Filtrér scripts…',
  listLabel: 'Pakkens scripts',
  noMatch: 'Ingen scripts passer.',
  openFile: 'Åbn fil',
  close: 'Luk',
  terminalDisabled: 'Den indbyggede terminal er slået fra i Indstillinger.',
  runHint: (pm: string, name: string) => `Kør ”${pm} run ${name}” i terminalen`,
};
