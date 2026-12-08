import { translatable } from '../../core/i18n/i18n';
import { DIALOG_KEY_DE } from './dialog-key-texts.de';
import { DIALOG_KEY_ES } from './dialog-key-texts.es';
import { DIALOG_KEY_FR } from './dialog-key-texts.fr';
import { DIALOG_KEY_PL } from './dialog-key-texts.pl';
import { DIALOG_KEY_RU } from './dialog-key-texts.ru';

/** Texts of the dialog keys (057); translations in `dialog-key-texts.{de,fr,es,pl,ru}.ts`. */
export const DIALOG_KEY_EN = {
  /** Tooltip of a dialog button with a key, e.g. "Shortcut: ⌘⇧D". */
  shortcut: (keys: string) => `Shortcut: ${keys}`,
  /** Section "In dialogs" of the ⌨ shortcuts dialog. */
  inDialogs: 'In dialogs',
  enterKey: 'Main button (the coloured one on the right) – also from a text field or checkbox',
  escKey: 'Cancel or close; an open list or menu inside closes first',
  modKey: 'Other buttons: each one shows its shortcut',
  modShiftKey: 'Irreversible buttons such as "Delete permanently" – never with Enter',
};

export const DIALOG_KEY_TEXTS = translatable('dialogKeys', DIALOG_KEY_EN, {
  de: DIALOG_KEY_DE,
  fr: DIALOG_KEY_FR,
  es: DIALOG_KEY_ES,
  pl: DIALOG_KEY_PL,
  ru: DIALOG_KEY_RU,
});
