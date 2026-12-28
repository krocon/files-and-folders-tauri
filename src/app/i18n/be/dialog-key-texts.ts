import type { DIALOG_KEY_EN } from '../../shared/dialog/dialog-key-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the dialog keys (057). */
export const dialogKeys: PartialTranslation<typeof DIALOG_KEY_EN> = {
  /** Tooltip of a dialog button with a key, e.g. "Shortcut: ⌘⇧D". */
  shortcut: (keys: string) => `Спалучэнне клавіш: ${keys}`,
  /** Section "In dialogs" of the ⌨ shortcuts dialog. */
  inDialogs: 'У дыялогавых вокнах',
  enterKey: 'Галоўная кнопка (каляровая справа) – таксама з тэкставага поля або сцяжка',
  escKey: 'Скасаваць або закрыць; адкрыты ўнутры спіс або меню закрываецца першым',
  modKey: 'Іншыя кнопкі: на кожнай паказана яе спалучэнне клавіш',
  modShiftKey: 'Незваротныя дзеянні, напрыклад «Выдаліць назаўсёды», – ніколі праз Enter',
};
