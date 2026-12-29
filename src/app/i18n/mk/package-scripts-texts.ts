import type { PACKAGE_SCRIPTS_EN } from '../../features/packagescripts/package-scripts-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const packageScripts: PartialTranslation<typeof PACKAGE_SCRIPTS_EN> = {
  title: 'Скрипти',
  filterLabel: 'Филтрирај скрипти',
  filterPlaceholder: 'Филтрирај скрипти…',
  listLabel: 'Скрипти на пакетот',
  noMatch: 'Нема соодветни скрипти.',
  openFile: 'Отвори датотека',
  close: 'Затвори',
  terminalDisabled: 'Вградениот терминал е исклучен во поставките.',
  runHint: (pm: string, name: string) => `Изврши „${pm} run ${name}“ во терминал`,
};
