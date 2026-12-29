import type { DIALOG_KEY_EN } from '../../shared/dialog/dialog-key-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const dialogKeys: PartialTranslation<typeof DIALOG_KEY_EN> = {
  shortcut: (keys) => `Bližnjica: ${keys}`,
  inDialogs: 'V pogovornih oknih',
  enterKey: 'Glavni gumb (obarvani na desni) – tudi iz besedilnega polja ali potrditvenega polja',
  escKey: 'Prekliči ali zapri; najprej se zapre odprt seznam ali meni v oknu',
  modKey: 'Drugi gumbi: vsak prikazuje svojo bližnjico',
  modShiftKey: 'Nepovratni gumbi, kot je »Trajno izbriši« – nikoli z Enter',
};
