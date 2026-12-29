import type { EDITOR_EN } from '../../features/editor/editor-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const editor: PartialTranslation<typeof EDITOR_EN> = {
  text: 'Текст на файла',
  opening: 'Отваряне на редактора …',
  retry: 'Нов опит',
  save: 'Записване',
  saving: 'Записване …',
  readOnly: 'Само за четене',
  lossy: (encoding: string) =>
    `Някои байтове в този файл не означават нищо в ${encoding}. Записването би ги загубило, затова файлът е само за четене – изберете кодирането, с което е създаден.`,
  changed: 'Друга програма промени този файл.',
  gone: 'Този файл вече не съществува.',
  reload: 'Презареждане',
  keepMine: 'Оставяне на моя текст',
  dismiss: 'Скриване на съобщението',
  saveAsUtf8: 'Записване като UTF-8',
  position: (line: number, column: number) => `Ред ${line}, кол. ${column}`,
  selected: (chars: number) =>
    `${chars} ${form(chars, { one: 'избран знак', other: 'избрани знака' })}`,
  encoding: (name: string) => `Кодиране: ${name}`,
  readAs: 'Ново прочитане като',
  saveAs: 'Записване като',
  lineEnding: 'Край на редовете',
  mixed: (kind: string) => `${kind} (смесено)`,
  wrap: 'Пренасяне на редовете',
  closeTitle: 'Да се запишат ли промените?',
  closeMessage: (name: string) => `В „${name}“ има промени, които не са записани.`,
  dontSave: 'Без записване',
  keepEditing: 'Продължаване на редактирането',
  conflictTitle: 'Файлът е променен',
  conflictMessage: (name: string) =>
    `Друга програма промени или изтри „${name}“, след като го отворихте. Презаписването заменя нейната версия с вашата; презареждането отхвърля вашите промени.`,
  overwrite: 'Презаписване',
  reloadTitle: 'Да се отхвърлят ли промените ви?',
  reloadMessage: (name: string) =>
    `Повторното прочитане на „${name}“ отхвърля промените, които не сте записали.`,
};
