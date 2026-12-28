import type { PartialTranslation } from '../../core/i18n/i18n';
import type { DIALOG_KEY_EN } from '../../shared/dialog/dialog-key-texts';

/** Textes français des touches de dialogue (057). */
export const dialogKeys: PartialTranslation<typeof DIALOG_KEY_EN> = {
  shortcut: (keys) => `Raccourci : ${keys}`,
  inDialogs: 'Dans les dialogues',
  enterKey:
    'Bouton principal (celui coloré à droite) – également depuis un champ texte ou une case à cocher',
  escKey: 'Annuler ou fermer ; une liste ou un menu ouvert à l’intérieur se ferme d’abord',
  modKey: 'Autres boutons : chacun affiche son raccourci',
  modShiftKey: 'Boutons irréversibles tels que « Supprimer définitivement » – jamais avec Entrée',
};
