import type { PACKAGE_SCRIPTS_EN } from '../../features/packagescripts/package-scripts-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const packageScripts: PartialTranslation<typeof PACKAGE_SCRIPTS_EN> = {
  title: 'Scripts',
  filterLabel: 'Iffiltra l-iskripts',
  filterPlaceholder: 'Iffiltra l-iskripts…',
  listLabel: 'Scripts tal-pakkett',
  noMatch: 'L-ebda script ma jaqbel.',
  openFile: 'Iftaħ il-fajl',
  close: 'Agħlaq',
  terminalDisabled: 'It-terminal integrat huwa mitfi fis-Settings.',
  runHint: (pm: string, name: string) => `Ħaddem “${pm} run ${name}” fit-terminal`,
};
