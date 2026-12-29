import type { DIALOG_KEY_EN } from '../../shared/dialog/dialog-key-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const dialogKeys: PartialTranslation<typeof DIALOG_KEY_EN> = {
  shortcut: (keys: string) => `Aicearra: ${keys}`,
  inDialogs: 'I ndialóga',
  enterKey: 'Príomhchnaipe (an ceann daite ar dheis) – ó réimse téacs nó ó thicbhosca freisin',
  escKey: 'Cealaigh nó dún; dúntar liosta nó roghchlár atá oscailte istigh ar dtús',
  modKey: 'Cnaipí eile: taispeánann gach ceann acu a aicearra',
  modShiftKey:
    'Cnaipí nach féidir a ngníomh a chur ar ceal, ar nós “Scrios go buan” – ní oibríonn siad le Enter choíche',
};
