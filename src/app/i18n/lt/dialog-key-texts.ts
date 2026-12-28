import type { DIALOG_KEY_EN } from '../../shared/dialog/dialog-key-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const dialogKeys: PartialTranslation<typeof DIALOG_KEY_EN> = {
  shortcut: (keys: string) => `Spartusis klavišas: ${keys}`,
  inDialogs: 'Dialogo languose',
  enterKey: 'Pagrindinis mygtukas (spalvotas, dešinėje) – ir iš teksto lauko ar žymimojo langelio',
  escKey: 'Atšaukti arba uždaryti; pirma užsidaro viduje atidarytas sąrašas ar meniu',
  modKey: 'Kiti mygtukai: ant kiekvieno nurodytas jo spartusis klavišas',
  modShiftKey:
    'Negrįžtamų veiksmų mygtukai, pavyzdžiui, „Ištrinti visam laikui“ – niekada su Enter',
};
