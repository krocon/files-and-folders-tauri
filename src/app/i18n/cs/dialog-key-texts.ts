import type { DIALOG_KEY_EN } from '../../shared/dialog/dialog-key-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texty kláves v dialozích. */
export const dialogKeys: PartialTranslation<typeof DIALOG_KEY_EN> = {
  shortcut: (keys: string) => `Zkratka: ${keys}`,
  inDialogs: 'V dialozích',
  enterKey: 'Hlavní tlačítko (barevné vpravo) – i z textového pole nebo zaškrtávacího políčka',
  escKey: 'Zrušit nebo zavřít; otevřený seznam nebo nabídka uvnitř se zavře jako první',
  modKey: 'Ostatní tlačítka: každé ukazuje svou zkratku',
  modShiftKey: 'Nevratná tlačítka jako „Trvale smazat“ – nikdy klávesou Enter',
};
