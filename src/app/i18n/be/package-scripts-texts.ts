import type { PACKAGE_SCRIPTS_EN } from '../../features/packagescripts/package-scripts-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the `package.json` scripts popup. */
export const packageScripts: PartialTranslation<typeof PACKAGE_SCRIPTS_EN> = {
  title: 'Скрыпты',
  filterLabel: 'Фільтр скрыптоў',
  filterPlaceholder: 'Фільтр скрыптоў…',
  listLabel: 'Скрыпты пакета',
  noMatch: 'Адпаведных скрыптоў няма.',
  openFile: 'Адкрыць файл',
  close: 'Закрыць',
  terminalDisabled: 'Убудаваны тэрмінал выключаны ў наладах.',
  runHint: (pm: string, name: string) => `Выканаць «${pm} run ${name}» у тэрмінале`,
};
