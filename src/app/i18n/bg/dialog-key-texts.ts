import type { DIALOG_KEY_EN } from '../../shared/dialog/dialog-key-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const dialogKeys: PartialTranslation<typeof DIALOG_KEY_EN> = {
  /** Tooltip of a dialog button with a key, e.g. "Shortcut: ⌘⇧D". */
  shortcut: (keys: string) => `Клавишна комбинация: ${keys}`,
  /** Section "In dialogs" of the ⌨ shortcuts dialog. */
  inDialogs: 'В диалозите',
  enterKey: 'Главен бутон (цветният вдясно) – също от текстово поле или отметка',
  escKey: 'Отказ или затваряне; отворен списък или меню в диалога се затваря първо',
  modKey: 'Други бутони: всеки показва своята клавишна комбинация',
  modShiftKey: 'Необратими бутони като „Окончателно изтриване“ – никога с Enter',
};
