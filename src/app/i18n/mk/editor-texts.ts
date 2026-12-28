import type { EDITOR_EN } from '../../features/editor/editor-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const editor: PartialTranslation<typeof EDITOR_EN> = {
  text: 'Текст на датотеката',
  opening: 'Се отвора уредувачот …',
  retry: 'Обиди се повторно',
  save: 'Зачувај',
  saving: 'Се зачувува …',
  readOnly: 'Само за читање',
  lossy: (encoding: string) =>
    `Некои бајти од оваа датотека немаат значење во ${encoding}. Со зачувување би се изгубиле, па затоа датотеката е само за читање – изберете го кодирањето во кое е напишана.`,
  changed: 'Друга програма ја промени оваа датотека.',
  gone: 'Оваа датотека веќе не постои.',
  reload: 'Вчитај повторно',
  keepMine: 'Задржи го мојот текст',
  dismiss: 'Скриј ја пораката',
  saveAsUtf8: 'Зачувај како UTF-8',
  position: (line: number, column: number) => `Ред ${line}, кол. ${column}`,
  selected: (chars: number) =>
    `${chars} ${form(chars, { one: 'избран знак', other: 'избрани знаци' })}`,
  encoding: (name: string) => `Кодирање: ${name}`,
  readAs: 'Прочитај повторно како',
  saveAs: 'Зачувај како',
  lineEnding: 'Краеви на редови',
  mixed: (kind: string) => `${kind} (мешано)`,
  wrap: 'Прекршувај редови',
  closeTitle: 'Да се зачуваат промените?',
  closeMessage: (name: string) => `„${name}“ има промени што не се зачувани.`,
  dontSave: 'Не зачувувај',
  keepEditing: 'Продолжи со уредување',
  conflictTitle: 'Датотеката е променета',
  conflictMessage: (name: string) =>
    `Друга програма ја промени или избриша „${name}“ откако ја отворивте. Презапишувањето ја заменува нејзината верзија со вашата; повторното вчитување ги отфрла вашите промени.`,
  overwrite: 'Презапиши',
  reloadTitle: 'Да се отфрлат вашите промени?',
  reloadMessage: (name: string) =>
    `Повторното читање на „${name}“ ги отфрла промените што не сте ги зачувале.`,
};
