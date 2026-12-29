import type { DIALOG_KEY_EN } from '../../shared/dialog/dialog-key-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const dialogKeys: PartialTranslation<typeof DIALOG_KEY_EN> = {
  shortcut: (keys: string) => `Drecera: ${keys}`,
  inDialogs: 'Als diàlegs',
  enterKey: 'Botó principal (el de color, a la dreta) – també des d’un camp de text o una casella',
  escKey: 'Cancel·la o tanca; si dins hi ha una llista o un menú oberts, es tanquen primer',
  modKey: 'Altres botons: cadascun mostra la seva drecera',
  modShiftKey: 'Botons irreversibles com ara «Suprimeix permanentment» – mai amb Enter',
};
