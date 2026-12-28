import type { PACKAGE_SCRIPTS_EN } from '../../features/packagescripts/package-scripts-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const packageScripts: PartialTranslation<typeof PACKAGE_SCRIPTS_EN> = {
  title: 'Скрипте',
  filterLabel: 'Филтрирај скрипте',
  filterPlaceholder: 'Филтрирај скрипте…',
  listLabel: 'Скрипте пакета',
  noMatch: 'Нема одговарајућих скрипти.',
  openFile: 'Отвори датотеку',
  close: 'Затвори',
  terminalDisabled: 'Уграђени терминал је искључен у подешавањима.',
  runHint: (pm: string, name: string) => `Покрени „${pm} run ${name}“ у терминалу`,
};
