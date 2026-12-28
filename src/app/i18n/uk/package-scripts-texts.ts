import type { PACKAGE_SCRIPTS_EN } from '../../features/packagescripts/package-scripts-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the `package.json` scripts popup. */
export const packageScripts: PartialTranslation<typeof PACKAGE_SCRIPTS_EN> = {
  title: 'Скрипти',
  filterLabel: 'Фільтрувати скрипти',
  filterPlaceholder: 'Фільтрувати скрипти…',
  listLabel: 'Скрипти пакета',
  noMatch: 'Немає відповідних скриптів.',
  openFile: 'Відкрити файл',
  close: 'Закрити',
  terminalDisabled: 'Вбудований термінал вимкнено в налаштуваннях.',
  runHint: (pm: string, name: string) => `Виконати «${pm} run ${name}» у терміналі`,
};
