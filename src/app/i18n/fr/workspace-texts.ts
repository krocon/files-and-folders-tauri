import { localeFor, type PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { TEXTS_EN } from '../../features/workspace/texts';

/** Textes français de la structure de fenêtre (design 015). */
export const workspace: PartialTranslation<typeof TEXTS_EN> = {
  sideName: (side) => (side === 'left' ? 'Panneau gauche' : 'Panneau droit'),
  pathLabel: (side) => (side === 'left' ? 'Chemin, panneau gauche' : 'Chemin, panneau droit'),
  tabsLabel: (side) => (side === 'left' ? 'Onglets, panneau gauche' : 'Onglets, panneau droit'),
  homeFolder: 'dossier personnel',
  homeTitle: 'Accueil',
  favoriteAdd: 'Ajouter aux favoris',
  favoriteRemove: 'Retirer des favoris',
  newTab: 'Cloner l’onglet',
  closeTab: 'Fermer l’onglet',
  tabMenu: {
    reload: 'Actualiser',
    close: 'Fermer l’onglet',
    moveToOther: (side) =>
      side === 'left'
        ? 'Déplacer l’onglet vers le panneau droit'
        : 'Déplacer l’onglet vers le panneau gauche',
    cloneToOther: (side) =>
      side === 'left'
        ? 'Cloner l’onglet vers le panneau droit'
        : 'Cloner l’onglet vers le panneau gauche',
    moveLeft: 'Déplacer l’onglet vers la gauche',
    moveRight: 'Déplacer l’onglet vers la droite',
    history: 'Historique',
  },
  tabDrag: {
    label: (copy, title, side, position) =>
      `${copy ? 'Copier' : 'Déplacer'} l’onglet ${title} → ${side === 'left' ? 'gauche' : 'droite'}, position ${position}`,
    noTarget: (title) => `Onglet ${title} – aucune cible ici`,
    lastTab: (isMac) => `Le dernier onglet d’un côté reste – ${isMac ? '⌥' : 'Ctrl'} : copier`,
    full: 'Ce côté a déjà atteint le nombre maximal d’onglets',
    hint: (isMac) => `${isMac ? '⌥' : 'Ctrl'} : copier · Échap : annuler`,
  },
  splitter: 'Séparateur de panneaux (double-clic : 50 / 50)',
  dismiss: 'Fermer',
  missing: {
    volume: (name) => `Le lecteur « ${name} » n’est pas connecté.`,
    network:
      'Le dossier est introuvable sur le lecteur réseau – il est peut-être simplement indisponible pour le moment.',
    removeFavorite: 'Retirer des favoris',
    goTo: (name) => `Aller à « ${name} »`,
    retry: 'Réessayer',
  },
  sessionLoadFailed: 'Impossible de charger la session enregistrée.',
  sessionSaveFailed: 'Impossible d’enregistrer la session :',
  folderMemoryBroken: (bad) =>
    bad
      ? `La mémoire des dossiers (folder-memory.json) était invalide et a été conservée sous ${bad} ; elle repart à vide.`
      : 'La mémoire des dossiers (folder-memory.json) était invalide ; elle repart à vide et n’est pas enregistrée dans cette session.',
  folderMemoryUnreadable:
    'Impossible de lire la mémoire des dossiers (folder-memory.json) ; elle n’est pas enregistrée dans cette session.',
  folderMemorySaveFailed: 'Impossible d’enregistrer la mémoire des dossiers :',
  folderReplaced: (from, to) =>
    `Le dossier n’existe plus : ${from} – affichage de ${to} à la place.`,
  comingIn: (prompt) => `Arrive dans le prompt ${prompt}`,
  loading: 'Chargement…',
  slowFolder: 'Le dossier met du temps à répondre…',
  cancelLoading: 'Annuler',
  cancelHint: 'Échap',
  openCancelled: 'L’ouverture du dossier a été annulée.',
  retry: 'Réessayer',
  refreshing: 'actualisation…',
  cachedAt: (at) =>
    `état à ${at.toLocaleTimeString(localeFor('fr'), { hour: '2-digit', minute: '2-digit' })} · vérification…`,
  cachedTitle: (at) =>
    `Affiché depuis la mémoire (${at.toLocaleString(localeFor('fr'))}) – le dossier est en cours de relecture. La suppression, le déplacement et le renommage attendent jusque-là.`,
  cachedAnnounce: 'Affiché depuis la mémoire, vérification du dossier en cours.',
  unchecked: 'le dossier est encore en cours de vérification – réessayez dans un instant',
  unreadable: (n) => `${n} ${n <= 1 ? 'illisible' : 'illisibles'}`,
  notWatched: (reason) =>
    reason === 'network'
      ? 'pas d’actualisation automatique (lecteur réseau)'
      : 'pas d’actualisation automatique',
  slowWatched: 'actualisation automatique par interrogation',
  watchHint: 'Actualiser avec l’action Actualiser (Ctrl+R / ⌘R)',
  calculating: (n) =>
    n <= 1 ? 'Calcul de la taille du dossier…' : `Calcul de la taille de ${n} dossiers…`,
  hiddenMarked: (n) => `+${n} ${n <= 1 ? 'marqué mais filtré' : 'marqués mais filtrés'}`,
  removing: 'Suppression…',
  arriving: {
    row: 'En cours de téléchargement – pas encore un fichier',
    processing: 'Téléchargé – traitement en cours…',
    of: (done, total) => `${done} sur ${total}`,
    sofar: (done) => `${done} jusqu’ici`,
  },
  runProgramTitle: 'Exécuter le programme ?',
  runProgramMessage: 'Ce fichier est un programme. Ne l’exécutez que si vous lui faites confiance.',
  runProgramConfirm: 'Exécuter',
  pathInput: 'Aller au chemin',
  pathPlaceholder: 'Dossier ou fichier – un fichier est ouvert (Maj+Entrée : y aller seulement)',
  pathFieldHint:
    'Entrée : aller au dossier ; un chemin de fichier ouvre aussi le fichier comme un double-clic.\nMaj+Entrée : y aller seulement, rien n’est ouvert.\nÉchap : annuler.',
  enterPathHint: (shortcut) =>
    (shortcut ? `Cliquer pour saisir un chemin (${shortcut})` : 'Cliquer pour saisir un chemin') +
    ' – un chemin de fichier ouvre le fichier',
  folderMenu: 'Dossiers : accueil, lecteurs, onglets de l’autre panneau, favoris, récents',
  showHidden: 'Afficher les fichiers masqués',
  filter: 'Filtre',
  filterPlaceholder: '*.txt -brouillon',
  quickSearch: {
    label: 'Recherche rapide',
    placeholder: 'Recherche rapide…',
    prevMatch: 'Correspondance précédente (↑)',
    nextMatch: 'Correspondance suivante (↓)',
    toggleFilter: (isMac) => (isMac ? 'Filtrer la vue (Ctrl+S / ⌘S)' : 'Filtrer la vue (Ctrl+S)'),
    close: 'Fermer la recherche rapide (Échap)',
    noMatch: 'Aucune correspondance',
    count: (current, total) => (current > 0 ? `${current} / ${total}` : `${total}`),
  },
  folderMenuFilter: 'Filtrer les dossiers…',
  folderMenuNoMatch: 'Aucune correspondance',
  menuHome: 'Accueil',
  menuOtherTabs: (side) =>
    side === 'left' ? 'Onglets du panneau gauche' : 'Onglets du panneau droit',
  menuFavorites: 'Favoris',
  menuRecent: 'Récents',
  menuConnected: 'connecté',
  menuUnreachable: 'inaccessible',
  menuEmpty: '(aucun)',
  emptyFolder: 'Ce dossier est vide.',
  noHits: 'Aucun résultat (pour l’instant).',
  marked: 'marqué, ',
  lossyName: 'Le nom contient des caractères invalides – navigation non encore prise en charge',
  columns: {
    name: 'Nom',
    ext: 'Ext',
    size: 'Taille',
    modified: 'Modifié',
    folder: 'Dossier',
    path: 'Chemin',
    group: 'Groupe',
    created: 'Créé',
    accessed: 'Accédé',
    attrs: 'Attr',
    type: 'Type',
  },
  types: { folder: 'Dossier', link: 'Lien', file: 'Fichier' },
  bytesTitle: (marked, total) => `${formatCount(marked)} / ${formatCount(total)} octets`,
  status: {
    in: 'dans',
    files: (n) => (n <= 1 ? `${n} fichier` : `${n} fichiers`),
    folders: (n) => (n <= 1 ? `${n} dossier` : `${n} dossiers`),
  },
};
