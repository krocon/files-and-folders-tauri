import type { PartialTranslation } from '../../core/i18n/i18n';
import type { COLUMNS_EN } from '../../features/columns/columns-texts';

/** Textes français du choix des colonnes et des modes d’affichage (design 041). */
export const columns: PartialTranslation<typeof COLUMNS_EN> = {
  title: 'Colonnes',
  help: 'Espace affiche ou masque une colonne, Alt+↑ / Alt+↓ la déplace. Le choix s’applique aux deux panneaux et à tous les onglets ; les largeurs appartiennent à chaque onglet.',
  listLabel: 'Colonnes de la liste des fichiers',
  always: 'toujours affichée',
  moveUp: 'Monter',
  moveDown: 'Descendre',
  defaults: 'Valeurs par défaut',
  cancel: 'Annuler',
  ok: 'OK',
  shown: (name) => `${name} : affichée`,
  hidden: (name) => `${name} : masquée`,
  moved: (name, position, count) => `${name} : position ${position} sur ${count}`,
  names: {
    name: 'Nom',
    ext: 'Extension',
    size: 'Taille',
    modifiedMs: 'Modifié',
    createdMs: 'Créé',
    accessedMs: 'Dernier accès',
    attrs: 'Permissions / attributs',
    type: 'Type',
  },
};
