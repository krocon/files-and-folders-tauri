import type { DIALOG_KEY_EN } from '../../shared/dialog/dialog-key-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the dialog keys (057). */
export const dialogKeys: PartialTranslation<typeof DIALOG_KEY_EN> = {
  /** Tooltip of a dialog button with a key, e.g. "Shortcut: ⌘⇧D". */
  shortcut: (keys: string) => `Сполучення клавіш: ${keys}`,
  /** Section "In dialogs" of the ⌨ shortcuts dialog. */
  inDialogs: 'У діалогових вікнах',
  enterKey: 'Головна кнопка (кольорова праворуч) – також із текстового поля чи прапорця',
  escKey: 'Скасувати або закрити; відкритий список чи меню закривається першим',
  modKey: 'Інші кнопки: кожна показує своє сполучення клавіш',
  modShiftKey: 'Незворотні кнопки, як-от «Видалити остаточно», – ніколи за Enter',
};
