import type { DIALOG_KEY_EN } from '../../shared/dialog/dialog-key-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const dialogKeys: PartialTranslation<typeof DIALOG_KEY_EN> = {
  shortcut: (keys: string) => `Laster-tekla: ${keys}`,
  inDialogs: 'Elkarrizketa-koadroetan',
  enterKey:
    'Botoi nagusia (eskuineko koloreduna) – baita testu-eremu edo kontrol-lauki batetik ere',
  escKey: 'Utzi edo itxi; barruan irekita dagoen zerrenda edo menua itxi egiten da lehenik',
  modKey: 'Beste botoiak: bakoitzak bere laster-tekla erakusten du',
  modShiftKey:
    'Atzera bueltarik ez duten botoiak, hala nola “Ezabatu betiko” – inoiz ez Enter bidez',
};
