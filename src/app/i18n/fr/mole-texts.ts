import type { PartialTranslation } from '../../core/i18n/i18n';
import type { MOLE_EN } from '../../features/mole/mole-texts';

/** Textes français de la boîte de dialogue Mole (design 082). */
export const mole: PartialTranslation<typeof MOLE_EN> = {
  title: 'Nettoyer le Mac (Mole)',
  checking: 'Recherche de Mole…',
  unsupported: 'Mole n’est disponible que sous macOS.',
  missing: 'Mole n’est pas installé.',
  installInfo:
    'Mole est un outil de nettoyage libre pour le Mac (GPL-3.0, par tw93). Files and Folders peut l’installer avec Homebrew depuis homebrew-core. Mole n’est ni fourni ni mis à jour par l’application – les mises à jour restent chez Homebrew.',
  noBrew:
    'Homebrew est introuvable, Mole ne peut donc pas être installé d’ici. Installez d’abord Homebrew ou exécutez ceci dans un terminal :',
  install: 'Installer avec Homebrew',
  homepage: 'Ouvrir la page du projet',
  copyCommand: 'Copier la commande',
  installing: 'Installation de Mole avec Homebrew…',
  tooOld: (version) =>
    version
      ? `Mole ${version} est trop ancien – Files and Folders requiert la version 1.53.0 ou plus récente. Mettez-le à jour dans un terminal :`
      : 'Ce Mole n’indique pas sa version – Files and Folders requiert la version 1.53.0 ou plus récente. Mettez-le à jour dans un terminal :',
  scanning:
    'Étape 1 sur 2 – aperçu. Mole cherche ce qui peut être nettoyé ; rien n’est encore supprimé.',
  stepsLabel: 'Zones parcourues par Mole',
  stepDone: 'terminé',
  stepRunning: 'en cours',
  starting: 'Démarrage…',
  idle: 'Il n’y a pas encore d’aperçu.',
  makePreview: 'Créer l’aperçu',
  refresh: 'Actualiser l’aperçu',
  version: (version) => `Mole ${version}`,
  colSection: 'Zone',
  colPath: 'Chemin',
  colSize: 'Taille',
  tableLabel: 'Ce que Mole supprimerait',
  trashEntries: (n) => (n === 1 ? '(1 élément)' : `(${n} éléments)`),
  notesTitle: 'Également, sans chemin',
  systemSkipped: 'Les caches système restent intacts (ils nécessitent sudo).',
  summary: (space, items) => `Possible : ${space} · ${items} éléments`,
  protectedCount: (n) => (n === 1 ? '1 motif protégé' : `${n} motifs protégés`),
  showWhitelist: 'Afficher la liste de protection',
  notRecognised:
    'Files and Folders n’a pas reconnu le format de cet aperçu. Voici le texte de Mole :',
  adminSession:
    'Mole a peut-être les droits d’administrateur sur ce Mac (sudo sans mot de passe). Il nettoierait alors aussi les caches système – Files and Folders ne le fait pas. Exécutez plutôt ceci dans un terminal :',
  reveal: 'Afficher dans le panneau',
  protect: 'Protéger',
  protectHint:
    '« Protéger » ajoute le chemin à la liste de protection de Mole. Mole peut alors conserver plus que ce seul élément (les dossiers au-dessus).',
  clean: 'Nettoyer…',
  close: 'Fermer',
  cancel: 'Annuler',
  cleaning: 'Étape 2 sur 2 – Mole nettoie…',
  done: 'Mole a terminé.',
  cancelledClean: 'Annulé. Ce que Mole a supprimé jusque-là reste supprimé.',
  newPreview: 'Nouvel aperçu',
  retry: 'Réessayer',
  failed: 'Cela n’a pas fonctionné.',
  confirmTitle: 'Nettoyer maintenant ?',
  confirmPermanent: 'Mole supprime définitivement – pas dans la corbeille.',
  confirmTrashCount: (n) =>
    n === 1 ? 'Mole vide la corbeille (1 élément).' : `Mole vide la corbeille (${n} éléments).`,
  confirmTrashMaybe: 'Mole vide la corbeille, si elle n’est pas vide à ce moment-là.',
  confirmDecides:
    'Mole décide à nouveau lors de l’exécution. Il peut y avoir plus ou moins que dans l’aperçu.',
  confirmTools: 'Mole lance aussi d’autres programmes pour cela (par exemple Homebrew, npm).',
  confirmSpace: (space) => `L’aperçu a trouvé environ ${space}.`,
  confirmClean: 'Nettoyer',
};
