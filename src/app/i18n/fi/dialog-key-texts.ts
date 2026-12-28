import type { DIALOG_KEY_EN } from '../../shared/dialog/dialog-key-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const dialogKeys: PartialTranslation<typeof DIALOG_KEY_EN> = {
  shortcut: (keys: string) => `Pikanäppäin: ${keys}`,
  inDialogs: 'Valintaikkunoissa',
  enterKey: 'Pääpainike (värillinen, oikealla) – myös tekstikentästä tai valintaruudusta',
  escKey: 'Peruuta tai sulje; avoin luettelo tai valikko ikkunan sisällä sulkeutuu ensin',
  modKey: 'Muut painikkeet: kukin näyttää oman pikanäppäimensä',
  modShiftKey:
    'Painikkeet, joiden toimintoa ei voi kumota, kuten ”Poista pysyvästi” – ei koskaan Enterillä',
};
