import type { PACKAGE_SCRIPTS_EN } from '../../features/packagescripts/package-scripts-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const packageScripts: PartialTranslation<typeof PACKAGE_SCRIPTS_EN> = {
  title: 'Scripts',
  filterLabel: 'Scripts filteren',
  filterPlaceholder: 'Scripts filteren…',
  listLabel: 'Pakketscripts',
  noMatch: 'Geen passende scripts.',
  openFile: 'Bestand openen',
  close: 'Sluiten',
  terminalDisabled: 'De ingebouwde terminal is uitgeschakeld in Instellingen.',
  runHint: (pm: string, name: string) => `“${pm} run ${name}” uitvoeren in terminal`,
};
