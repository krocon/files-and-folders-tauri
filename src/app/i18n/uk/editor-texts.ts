import type { EDITOR_EN } from '../../features/editor/editor-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the built-in editor's window (design 090). */
export const editor: PartialTranslation<typeof EDITOR_EN> = {
  text: 'Текст файлу',
  opening: 'Відкриття редактора …',
  retry: 'Спробувати ще раз',
  save: 'Зберегти',
  saving: 'Збереження …',
  readOnly: 'Лише для читання',
  lossy: (encoding: string) =>
    `Деякі байти цього файлу нічого не означають у ${encoding}. Під час збереження їх було б утрачено, тому файл відкрито лише для читання – виберіть кодування, у якому його записано.`,
  changed: 'Інша програма змінила цей файл.',
  gone: 'Цього файлу більше не існує.',
  reload: 'Прочитати знову',
  keepMine: 'Залишити мій текст',
  dismiss: 'Приховати повідомлення',
  saveAsUtf8: 'Зберегти як UTF-8',
  position: (line: number, column: number) => `Рядок ${line}, стовпець ${column}`,
  selected: (chars: number) => `Виділено: ${chars}`,
  encoding: (name: string) => `Кодування: ${name}`,
  readAs: 'Прочитати знову як',
  saveAs: 'Зберегти як',
  lineEnding: 'Кінці рядків',
  mixed: (kind: string) => `${kind} (змішані)`,
  wrap: 'Переносити рядки',
  closeTitle: 'Зберегти зміни?',
  closeMessage: (name: string) => `У файлі «${name}» є незбережені зміни.`,
  dontSave: 'Не зберігати',
  keepEditing: 'Продовжити редагування',
  conflictTitle: 'Файл змінився',
  conflictMessage: (name: string) =>
    `Інша програма змінила або видалила «${name}» після того, як ви його відкрили. Перезапис замінить її версію вашою; повторне читання відкине ваші зміни.`,
  overwrite: 'Перезаписати',
  reloadTitle: 'Відкинути ваші зміни?',
  reloadMessage: (name: string) =>
    `Якщо прочитати «${name}» знову, незбережені зміни буде відкинуто.`,
};
