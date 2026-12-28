import type { DIALOG_KEY_EN } from '../../shared/dialog/dialog-key-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the dialog keys (057). */
export const dialogKeys: PartialTranslation<typeof DIALOG_KEY_EN> = {
  /** Tooltip of a dialog button with a key, e.g. "Shortcut: ⌘⇧D". */
  shortcut: (keys: string) => `Kortkommando: ${keys}`,
  /** Section "In dialogs" of the ⌨ shortcuts dialog. */
  inDialogs: 'I dialogrutor',
  enterKey: 'Huvudknappen (den färgade till höger) – även från ett textfält eller en kryssruta',
  escKey: 'Avbryt eller stäng; en öppen lista eller meny i dialogrutan stängs först',
  modKey: 'Andra knappar: varje knapp visar sitt kortkommando',
  modShiftKey:
    'Knappar vars åtgärd inte kan ångras, till exempel ”Ta bort permanent” – aldrig med Enter',
};
