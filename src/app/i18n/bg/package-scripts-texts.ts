import type { PACKAGE_SCRIPTS_EN } from '../../features/packagescripts/package-scripts-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const packageScripts: PartialTranslation<typeof PACKAGE_SCRIPTS_EN> = {
  title: 'Скриптове',
  filterLabel: 'Филтриране на скриптовете',
  filterPlaceholder: 'Филтриране на скриптовете…',
  listLabel: 'Скриптове на пакета',
  noMatch: 'Няма подходящи скриптове.',
  openFile: 'Отваряне на файла',
  close: 'Затваряне',
  terminalDisabled: 'Вграденият терминал е изключен в настройките.',
  runHint: (pm: string, name: string) => `Изпълнение на „${pm} run ${name}“ в терминала`,
};
