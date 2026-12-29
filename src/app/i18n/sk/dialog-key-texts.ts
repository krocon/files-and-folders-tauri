import type { DIALOG_KEY_EN } from '../../shared/dialog/dialog-key-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the dialog keys (057). */
export const dialogKeys: PartialTranslation<typeof DIALOG_KEY_EN> = {
  /** Tooltip of a dialog button with a key, e.g. "Shortcut: ⌘⇧D". */
  shortcut: (keys: string) => `Skratka: ${keys}`,
  /** Section "In dialogs" of the ⌨ shortcuts dialog. */
  inDialogs: 'V dialógových oknách',
  enterKey: 'Hlavné tlačidlo (farebné vpravo) – aj z textového poľa alebo zaškrtávacieho políčka',
  escKey: 'Zrušiť alebo zavrieť; najprv sa zavrie otvorený zoznam alebo ponuka v okne',
  modKey: 'Ostatné tlačidlá: každé zobrazuje svoju skratku',
  modShiftKey: 'Nezvratné tlačidlá, napríklad „Odstrániť natrvalo“ – nikdy nie cez Enter',
};
