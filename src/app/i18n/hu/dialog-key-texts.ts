import type { DIALOG_KEY_EN } from '../../shared/dialog/dialog-key-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const dialogKeys: PartialTranslation<typeof DIALOG_KEY_EN> = {
  shortcut: (keys: string) => `Gyorsbillentyű: ${keys}`,
  inDialogs: 'Párbeszédablakokban',
  enterKey: 'Fő gomb (a színes, jobb oldalon) – szövegmezőből és jelölőnégyzetről is',
  escKey: 'Mégse vagy bezárás; a benne megnyitott lista vagy menü záródik be először',
  modKey: 'További gombok: mindegyiken látható a gyorsbillentyűje',
  modShiftKey: 'Visszavonhatatlan gombok, például „Végleges törlés” – soha nem Enterrel',
};
