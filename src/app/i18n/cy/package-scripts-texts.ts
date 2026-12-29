import type { PACKAGE_SCRIPTS_EN } from '../../features/packagescripts/package-scripts-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const packageScripts: PartialTranslation<typeof PACKAGE_SCRIPTS_EN> = {
  title: 'Sgriptiau',
  filterLabel: 'Hidlo’r sgriptiau',
  filterPlaceholder: 'Hidlo’r sgriptiau…',
  listLabel: 'Sgriptiau’r pecyn',
  noMatch: 'Dim sgriptiau’n cyfateb.',
  openFile: 'Agor y ffeil',
  close: 'Cau',
  terminalDisabled: 'Mae’r derfynell fewnol wedi’i diffodd yn y Gosodiadau.',
  runHint: (pm: string, name: string) => `Rhedeg “${pm} run ${name}” yn y derfynell`,
};
