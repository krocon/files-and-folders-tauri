import type { PACKAGE_SCRIPTS_EN } from '../../features/packagescripts/package-scripts-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the `package.json` scripts popup. */
export const packageScripts: PartialTranslation<typeof PACKAGE_SCRIPTS_EN> = {
  title: 'Skriftur',
  filterLabel: 'Sía skriftur',
  filterPlaceholder: 'Sía skriftur…',
  listLabel: 'Skriftur pakkans',
  noMatch: 'Engar skriftur passa.',
  openFile: 'Opna skrá',
  close: 'Loka',
  terminalDisabled: 'Slökkt er á innbyggðu útstöðinni í stillingunum.',
  runHint: (pm: string, name: string) => `Keyra „${pm} run ${name}“ í útstöð`,
};
