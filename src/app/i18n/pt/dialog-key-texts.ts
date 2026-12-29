import type { DIALOG_KEY_EN } from '../../shared/dialog/dialog-key-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const dialogKeys: PartialTranslation<typeof DIALOG_KEY_EN> = {
  shortcut: (keys: string) => `Atalho: ${keys}`,
  inDialogs: 'Nas caixas de diálogo',
  enterKey:
    'Botão principal (o colorido à direita) – também a partir de um campo de texto ou de uma caixa de verificação',
  escKey: 'Cancelar ou fechar; uma lista ou um menu aberto no interior fecha primeiro',
  modKey: 'Outros botões: cada um mostra o seu atalho',
  modShiftKey: 'Botões irreversíveis como “Eliminar permanentemente” – nunca com Enter',
};
