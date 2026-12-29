import type { PartialTranslation } from '../../core/i18n/i18n';
import type { TERMINAL_EN } from '../../features/terminal/terminal-texts';

/** Textes français du panneau de terminal (design 080). */
export const terminal: PartialTranslation<typeof TERMINAL_EN> = {
  region: 'Terminal',
  fallbackTab: 'Terminal',
  tabs: 'Terminaux',
  newTab: 'Nouveau terminal',
  newTabWith: 'Nouveau terminal avec…',
  closeTab: (name) => `Fermer ${name}`,
  split: 'Diviser',
  find: 'Rechercher dans la sortie',
  cdHere: 'Aller au dossier du panneau actif',
  hide: 'Masquer le terminal',
  resize: 'Hauteur du terminal',
  screen: (name) => `Terminal ${name}`,
  empty: 'Aucun terminal n’est en cours d’exécution.',
  start: 'Démarrer le terminal',
  starting: 'Démarrage…',
  exited: (code) =>
    code === null ? 'Le shell s’est terminé.' : `Le shell s’est terminé (code de sortie ${code}).`,
  closePane: 'Fermer',
  restart: 'Redémarrer',
  failed: (reason) => `Impossible de démarrer le terminal. ${reason}`,
  findLabel: 'Rechercher',
  findPlaceholder: 'Rechercher dans la sortie',
  findNext: 'Correspondance suivante',
  findPrev: 'Correspondance précédente',
  findClose: 'Fermer la recherche',
  findCount: (index, count) => (count === 0 ? 'Aucune correspondance' : `${index} sur ${count}`),
  tooMany: 'Trop de terminaux sont ouverts – fermez-en d’abord un.',
  cdBusy: 'Un programme en plein écran s’exécute dans ce terminal.',
  pasteAsk: (lines) =>
    `Coller ${lines} ${lines <= 1 ? 'ligne' : 'lignes'} ? Ce shell exécute chaque ligne immédiatement.`,
  paste: 'Coller',
  pasteCancel: 'Annuler',
  noFolder: 'Ce panneau n’affiche aucun dossier local.',
  announceOpen: 'Terminal affiché',
  announceHidden: 'Terminal masqué',
};
