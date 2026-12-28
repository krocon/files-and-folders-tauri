import type { PACKAGE_SCRIPTS_EN } from '../../features/packagescripts/package-scripts-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const packageScripts: PartialTranslation<typeof PACKAGE_SCRIPTS_EN> = {
  title: 'Scenarijai',
  filterLabel: 'Filtruoti scenarijus',
  filterPlaceholder: 'Filtruoti scenarijus…',
  listLabel: 'Paketo scenarijai',
  noMatch: 'Tinkamų scenarijų nėra.',
  openFile: 'Atidaryti failą',
  close: 'Uždaryti',
  terminalDisabled: 'Įtaisytasis terminalas išjungtas nustatymuose.',
  runHint: (pm: string, name: string) => `Vykdyti „${pm} run ${name}“ terminale`,
};
