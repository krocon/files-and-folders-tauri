import type { DIALOG_KEY_EN } from '../../shared/dialog/dialog-key-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const dialogKeys: PartialTranslation<typeof DIALOG_KEY_EN> = {
  /** Tooltip of a dialog button with a key, e.g. "Shortcut: ⌘⇧D". */
  shortcut: (keys: string) => `Prečica: ${keys}`,
  /** Section "In dialogs" of the ⌨ shortcuts dialog. */
  inDialogs: 'U dijalozima',
  enterKey: 'Glavno dugme (obojeno, desno) – i iz tekstualnog polja ili polja za potvrdu',
  escKey: 'Otkaži ili zatvori; otvorena lista ili meni unutar dijaloga prvo se zatvara',
  modKey: 'Ostala dugmad: svako prikazuje svoju prečicu',
  modShiftKey: 'Dugmad za nepovratne radnje poput „Izbriši trajno” – nikada tipkom Enter',
};
