import type { DIALOG_KEY_EN } from '../../shared/dialog/dialog-key-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const dialogKeys: PartialTranslation<typeof DIALOG_KEY_EN> = {
  shortcut: (keys: string) => `Atallo: ${keys}`,
  inDialogs: 'Nos diálogos',
  enterKey:
    'Botón principal (o de cor, á dereita) – tamén desde un campo de texto ou unha caixa de verificación',
  escKey: 'Cancelar ou pechar; se dentro hai unha lista ou un menú aberto, péchase primeiro',
  modKey: 'Outros botóns: cada un mostra o seu atallo',
  modShiftKey: 'Botóns irreversibles como «Eliminar definitivamente» – nunca con Enter',
};
