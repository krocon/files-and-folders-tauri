import type { DIALOG_KEY_EN } from '../../shared/dialog/dialog-key-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the dialog keys (057). */
export const dialogKeys: PartialTranslation<typeof DIALOG_KEY_EN> = {
  /** Tooltip of a dialog button with a key, e.g. "Shortcut: ⌘⇧D". */
  shortcut: (keys) => `Prečac: ${keys}`,
  /** Section "In dialogs" of the ⌨ shortcuts dialog. */
  inDialogs: 'U dijalozima',
  enterKey: 'Glavni gumb (obojeni gumb desno) – i iz tekstnog polja ili potvrdnog okvira',
  escKey: 'Odustani ili zatvori; otvoreni popis ili izbornik u dijalogu zatvara se prvi',
  modKey: 'Ostali gumbi: svaki prikazuje svoj prečac',
  modShiftKey: 'Nepovratni gumbi poput „Izbriši trajno” – nikad tipkom Enter',
};
