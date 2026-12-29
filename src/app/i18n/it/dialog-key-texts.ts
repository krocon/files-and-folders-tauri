import type { DIALOG_KEY_EN } from '../../shared/dialog/dialog-key-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const dialogKeys: PartialTranslation<typeof DIALOG_KEY_EN> = {
  /** Tooltip of a dialog button with a key, e.g. "Shortcut: ⌘⇧D". */
  shortcut: (keys: string) => `Scorciatoia: ${keys}`,
  /** Section "In dialogs" of the ⌨ shortcuts dialog. */
  inDialogs: 'Nelle finestre di dialogo',
  enterKey:
    'Pulsante principale (quello colorato a destra) – anche da un campo di testo o da una casella',
  escKey: 'Annulla o chiude; un elenco o un menu aperto all’interno si chiude per primo',
  modKey: 'Altri pulsanti: ognuno mostra la propria scorciatoia',
  modShiftKey: 'Pulsanti irreversibili come «Elimina definitivamente» – mai con Invio',
};
