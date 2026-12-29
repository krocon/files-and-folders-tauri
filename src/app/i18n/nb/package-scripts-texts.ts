import type { PACKAGE_SCRIPTS_EN } from '../../features/packagescripts/package-scripts-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const packageScripts: PartialTranslation<typeof PACKAGE_SCRIPTS_EN> = {
  title: 'Skript',
  filterLabel: 'Filtrer skript',
  filterPlaceholder: 'Filtrer skript…',
  listLabel: 'Pakkeskript',
  noMatch: 'Ingen skript passer.',
  openFile: 'Åpne filen',
  close: 'Lukk',
  terminalDisabled: 'Den innebygde terminalen er slått av i Innstillinger.',
  runHint: (pm: string, name: string) => `Kjør «${pm} run ${name}» i terminalen`,
};
