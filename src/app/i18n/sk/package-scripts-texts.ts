import type { PACKAGE_SCRIPTS_EN } from '../../features/packagescripts/package-scripts-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the `package.json` scripts popup. */
export const packageScripts: PartialTranslation<typeof PACKAGE_SCRIPTS_EN> = {
  title: 'Skripty',
  filterLabel: 'Filtrovať skripty',
  filterPlaceholder: 'Filtrovať skripty…',
  listLabel: 'Skripty balíka',
  noMatch: 'Žiadne zodpovedajúce skripty.',
  openFile: 'Otvoriť súbor',
  close: 'Zavrieť',
  terminalDisabled: 'Vstavaný terminál je v Nastaveniach vypnutý.',
  runHint: (pm: string, name: string) => `Spustiť „${pm} run ${name}“ v termináli`,
};
