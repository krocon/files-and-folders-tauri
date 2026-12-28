import type { EDITOR_EN } from '../../features/editor/editor-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const editor: PartialTranslation<typeof EDITOR_EN> = {
  text: 'Текст датотеке',
  opening: 'Отварање уређивача …',
  retry: 'Покушај поново',
  save: 'Сачувај',
  saving: 'Чување …',
  readOnly: 'Само за читање',
  lossy: (encoding: string) =>
    `Неки бајтови ове датотеке немају значење у кодирању ${encoding}. Чувањем би се изгубили, па је датотека само за читање – изаберите кодирање у ком је написана.`,
  changed: 'Други програм је изменио ову датотеку.',
  gone: 'Ова датотека више не постоји.',
  reload: 'Учитај поново',
  keepMine: 'Задржи мој текст',
  dismiss: 'Сакриј поруку',
  saveAsUtf8: 'Сачувај као UTF-8',
  position: (line: number, column: number) => `Ред ${line}, кол. ${column}`,
  selected: (chars: number) => `изабрано: ${chars}`,
  encoding: (name: string) => `Кодирање: ${name}`,
  readAs: 'Поново прочитај као',
  saveAs: 'Сачувај као',
  lineEnding: 'Крајеви редова',
  mixed: (kind: string) => `${kind} (мешовито)`,
  wrap: 'Преламај редове',
  closeTitle: 'Сачувати измене?',
  closeMessage: (name: string) => `„${name}“ има измене које нису сачуване.`,
  dontSave: 'Не чувај',
  keepEditing: 'Настави уређивање',
  conflictTitle: 'Датотека је измењена',
  conflictMessage: (name: string) =>
    `Други програм је изменио или избрисао датотеку „${name}“ након што сте је отворили. „Замени“ његову верзију замењује вашом; „Учитај поново“ одбацује ваше измене.`,
  overwrite: 'Замени',
  reloadTitle: 'Одбацити ваше измене?',
  reloadMessage: (name: string) =>
    `Поновно читање датотеке „${name}“ одбацује измене које нисте сачували.`,
};
