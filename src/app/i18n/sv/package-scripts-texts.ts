import type { PACKAGE_SCRIPTS_EN } from '../../features/packagescripts/package-scripts-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the `package.json` scripts popup. */
export const packageScripts: PartialTranslation<typeof PACKAGE_SCRIPTS_EN> = {
  title: 'Skript',
  filterLabel: 'Filtrera skript',
  filterPlaceholder: 'Filtrera skript…',
  listLabel: 'Paketets skript',
  noMatch: 'Inga matchande skript.',
  openFile: 'Öppna fil',
  close: 'Stäng',
  terminalDisabled: 'Den inbyggda terminalen är avstängd i Inställningar.',
  runHint: (pm: string, name: string) => `Kör ”${pm} run ${name}” i terminalen`,
};
