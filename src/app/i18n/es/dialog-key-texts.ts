import type { PartialTranslation } from '../../core/i18n/i18n';
import type { DIALOG_KEY_EN } from '../../shared/dialog/dialog-key-texts';

/** Textos en español de las teclas de diálogo (057). */
export const dialogKeys: PartialTranslation<typeof DIALOG_KEY_EN> = {
  shortcut: (keys) => `Atajo: ${keys}`,
  inDialogs: 'En diálogos',
  enterKey:
    'Botón principal (el destacado a la derecha) – también desde un campo de texto o una casilla',
  escKey: 'Cancelar o cerrar; una lista o un menú abierto en su interior se cierra primero',
  modKey: 'Otros botones: cada uno muestra su atajo',
  modShiftKey: 'Botones irreversibles como «Eliminar permanentemente» – nunca con Intro',
};
