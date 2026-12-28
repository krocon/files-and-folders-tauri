import type { PACKAGE_SCRIPTS_EN } from '../../features/packagescripts/package-scripts-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const packageScripts: PartialTranslation<typeof PACKAGE_SCRIPTS_EN> = {
  title: 'Scripteanna',
  filterLabel: 'Scag scripteanna',
  filterPlaceholder: 'Scag scripteanna…',
  listLabel: 'Scripteanna an phacáiste',
  noMatch: 'Níl aon script ann a mheaitseálann.',
  openFile: 'Oscail an comhad',
  close: 'Dún',
  terminalDisabled: 'Tá an teirminéal ionsuite casta as sna Socruithe.',
  runHint: (pm: string, name: string) => `Rith “${pm} run ${name}” sa teirminéal`,
};
