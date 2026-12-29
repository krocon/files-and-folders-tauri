import type { PartialTranslation } from '../../core/i18n/i18n';
import type { EDITOR_EN } from '../../features/editor/editor-texts';

/** Русские тексты встроенного редактора (design 090). */
export const editor: PartialTranslation<typeof EDITOR_EN> = {
  text: 'Текст файла',
  opening: 'Открывается редактор…',
  retry: 'Повторить',
  save: 'Сохранить',
  saving: 'Сохранение…',
  readOnly: 'Только чтение',
  lossy: (encoding) =>
    `Некоторые байты этого файла ничего не значат в кодировке ${encoding}. При сохранении они бы пропали, поэтому файл доступен только для чтения – выберите кодировку, в которой он был записан.`,
  changed: 'Другая программа изменила этот файл.',
  gone: 'Этого файла больше нет.',
  reload: 'Перечитать',
  keepMine: 'Оставить мой текст',
  dismiss: 'Скрыть сообщение',
  saveAsUtf8: 'Сохранить как UTF-8',
  position: (line, column) => `Стр ${line}, стлб ${column}`,
  selected: (chars) => `Выделено: ${chars}`,
  encoding: (name) => `Кодировка: ${name}`,
  readAs: 'Перечитать как',
  saveAs: 'Сохранить как',
  lineEnding: 'Концы строк',
  mixed: (kind) => `${kind} (смешанные)`,
  wrap: 'Перенос строк',
  closeTitle: 'Сохранить изменения?',
  closeMessage: (name) => `В файле «${name}» есть несохранённые изменения.`,
  dontSave: 'Не сохранять',
  keepEditing: 'Продолжить правку',
  conflictTitle: 'Файл изменился',
  conflictMessage: (name) =>
    `Другая программа изменила или удалила «${name}» после открытия. Замена поставит вашу версию на место её версии; перечитывание отбросит ваши изменения.`,
  overwrite: 'Заменить',
  reloadTitle: 'Отбросить изменения?',
  reloadMessage: (name) => `Если перечитать «${name}», несохранённые изменения пропадут.`,
};
