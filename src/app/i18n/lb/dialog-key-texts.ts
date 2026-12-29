import type { DIALOG_KEY_EN } from '../../shared/dialog/dialog-key-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the dialog keys (057). */
export const dialogKeys: PartialTranslation<typeof DIALOG_KEY_EN> = {
  /** Tooltip of a dialog button with a key, e.g. "Shortcut: ⌘⇧D". */
  shortcut: (keys: string) => `Raccourci: ${keys}`,
  /** Section "In dialogs" of the ⌨ shortcuts dialog. */
  inDialogs: 'An Dialogen',
  enterKey: 'Haaptknapp (dee faarwege riets) – och aus engem Textfeld oder enger Checkbox',
  escKey:
    'Ofbriechen oder zoumaachen; eng oppe Lëscht oder en oppene Menü am Dialog geet fir d’éischt zou',
  modKey: 'Aner Knäpp: jidderee weist säi Raccourci',
  modShiftKey:
    'Knäpp fir Saachen, déi net réckgängeg ze maache sinn, wéi „Definitiv läschen“ – ni mat Enter',
};
