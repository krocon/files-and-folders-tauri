import type { EDITOR_EN } from '../../features/editor/editor-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the built-in editor's window (design 090). */
export const editor: PartialTranslation<typeof EDITOR_EN> = {
  text: 'Тэкст файла',
  opening: 'Адкрыццё рэдактара …',
  retry: 'Паспрабаваць зноў',
  save: 'Захаваць',
  saving: 'Захаванне …',
  readOnly: 'Толькі для чытання',
  lossy: (encoding: string) =>
    `Некаторыя байты гэтага файла нічога не азначаюць у кадзіроўцы ${encoding}. Пры захаванні яны б згубіліся, таму файл адкрыты толькі для чытання – выберыце кадзіроўку, у якой ён быў запісаны.`,
  changed: 'Гэты файл змяніла іншая праграма.',
  gone: 'Гэтага файла больш не існуе.',
  reload: 'Перачытаць',
  keepMine: 'Пакінуць мой тэкст',
  dismiss: 'Схаваць паведамленне',
  saveAsUtf8: 'Захаваць у UTF-8',
  position: (line: number, column: number) => `Рад. ${line}, слуп. ${column}`,
  selected: (chars: number) => `вылучана: ${chars}`,
  encoding: (name: string) => `Кадзіроўка: ${name}`,
  readAs: 'Перачытаць у кадзіроўцы',
  saveAs: 'Захаваць у кадзіроўцы',
  lineEnding: 'Канцы радкоў',
  mixed: (kind: string) => `${kind} (змяшаныя)`,
  wrap: 'Пераносіць радкі',
  closeTitle: 'Захаваць змены?',
  closeMessage: (name: string) => `У файле «${name}» ёсць незахаваныя змены.`,
  dontSave: 'Не захоўваць',
  keepEditing: 'Працягнуць рэдагаванне',
  conflictTitle: 'Файл зменены',
  conflictMessage: (name: string) =>
    `Іншая праграма змяніла або выдаліла «${name}» пасля таго, як вы яго адкрылі. Перазапіс заменіць яе версію вашай; перачытванне адкіне вашы змены.`,
  overwrite: 'Перазапісаць',
  reloadTitle: 'Адкінуць вашы змены?',
  reloadMessage: (name: string) =>
    `Калі прачытаць «${name}» зноў, змены, якія вы не захавалі, будуць адкінуты.`,
};
