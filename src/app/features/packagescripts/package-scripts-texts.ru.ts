import { Translation } from '../../core/i18n/i18n';
import type { PACKAGE_SCRIPTS_EN } from './package-scripts-texts';

export const PACKAGE_SCRIPTS_RU: Translation<typeof PACKAGE_SCRIPTS_EN> = {
  title: 'Скрипты',
  filterLabel: 'Фильтровать скрипты',
  filterPlaceholder: 'Фильтровать скрипты…',
  listLabel: 'Скрипты пакета',
  noMatch: 'Подходящих скриптов не найдено.',
  openFile: 'Открыть файл',
  close: 'Закрыть',
  terminalDisabled: 'Встроенный терминал отключён в настройках.',
  runHint: (pm, name) => `Выполнить «${pm} run ${name}» в терминале`,
};
