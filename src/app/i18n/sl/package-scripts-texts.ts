import type { PACKAGE_SCRIPTS_EN } from '../../features/packagescripts/package-scripts-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const packageScripts: PartialTranslation<typeof PACKAGE_SCRIPTS_EN> = {
  title: 'Skripti',
  filterLabel: 'Filtriraj skripte',
  filterPlaceholder: 'Filtriraj skripte…',
  listLabel: 'Skripti paketa',
  noMatch: 'Ni ustreznih skriptov.',
  openFile: 'Odpri datoteko',
  close: 'Zapri',
  terminalDisabled: 'Vgrajeni terminal je izklopljen v nastavitvah.',
  runHint: (pm, name) => `Zaženi »${pm} run ${name}« v terminalu`,
};
