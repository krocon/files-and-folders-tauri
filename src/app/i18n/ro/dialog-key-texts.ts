import type { DIALOG_KEY_EN } from '../../shared/dialog/dialog-key-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const dialogKeys: PartialTranslation<typeof DIALOG_KEY_EN> = {
  shortcut: (keys: string) => `Scurtătură: ${keys}`,
  inDialogs: 'În ferestrele de dialog',
  enterKey:
    'Butonul principal (cel colorat, din dreapta) – și dintr-un câmp de text sau o casetă de bifat',
  escKey: 'Anulează sau închide; mai întâi se închide o listă sau un meniu deschis înăuntru',
  modKey: 'Celelalte butoane: fiecare își afișează scurtătura',
  modShiftKey: 'Butoane ireversibile, precum „Șterge definitiv” – niciodată cu Enter',
};
