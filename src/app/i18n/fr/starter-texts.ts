import type { PartialTranslation } from '../../core/i18n/i18n';
import type { STARTER_EN } from '../../features/starter/starter-texts';

/** Textes français du menu de démarrage (design 032). */
export const starter: PartialTranslation<typeof STARTER_EN> = {
  category: 'Menu de démarrage',
  title: 'Modifier le menu de démarrage',
  intro:
    'Votre propre menu de lancement rapide (menu Démarrer, Alt+S) : programmes et scripts avec paramètres, dossiers à ouvrir, sous-menus. Rien ne passe par un shell – chaque mot de paramètre est un argument.',
  entries: 'Entrées',
  noEntries: 'Aucune entrée pour l’instant – ajoutez-en une avec les boutons ci-dessous.',
  listHelp: 'Alt+↑/↓ déplacer, Alt+→/← entrer / sortir du sous-menu au-dessus, Suppr supprime.',
  kinds: {
    program: 'Programme',
    folder: 'Dossier',
    submenu: 'Sous-menu',
    separator: 'Séparateur',
  },
  addFolder: 'Dossier',
  addSubmenu: 'Sous-menu',
  addSeparator: 'Séparateur',
  addCurrentFolder: 'Dossier actuel',
  addCursorFile: 'Fichier sous le curseur',
  addGroup: 'Ajouter',
  arrangeGroup: 'Organiser',
  moveUp: 'Monter',
  moveDown: 'Descendre',
  indent: 'Dans le sous-menu',
  outdent: 'Hors du sous-menu',
  remove: 'Supprimer',
  details: 'Entrée',
  noSelection: 'Choisissez une entrée à gauche ou ajoutez-en une.',
  label: 'Titre',
  program: 'Commande (programme ou script)',
  programHelp:
    'Un nom de programme présent dans PATH (code, notepad.exe) ou un chemin absolu ; ~ est votre dossier personnel. Sur macOS aussi un .app.',
  params: 'Paramètres',
  paramsHelp:
    '%P%N fichier sous le curseur (chemin complet) · %N son nom · %O nom sans extension · %E extension · %P / %T dossier du panneau actif / de l’autre panneau · %S toutes les entrées marquées · %% un signe pour cent. Les guillemets regroupent les mots.',
  workingDir: 'Dossier de démarrage',
  workingDirHelp: 'Vide = dossier du panneau actif. %P, %T et ~ sont autorisés.',
  terminal: 'Exécuter dans une fenêtre de terminal',
  terminalHelp: 'Affiche la sortie ; la fenêtre reste ouverte ensuite.',
  folder: 'Dossier',
  folderHelp: 'Chemin absolu ou ~/… – le panneau actif s’y déplace.',
  shortcut: 'Raccourci',
  shortcutHelp: 'Facultatif, notation de raccourci comme Alt+Shift+1 ou Mod+Shift+E.',
  shortcutInvalid: 'Ce raccourci n’est pas valide.',
  shortcutTaken: (owner) => `Déjà utilisé par « ${owner} ».`,
  separatorInfo: 'Une ligne de séparation entre deux entrées.',
  submenuInfo:
    'Les entrées situées en dessous avec un retrait plus grand appartiennent à ce sous-menu.',
  newProgram: 'Nouveau programme',
  newFolder: 'Nouveau dossier',
  newSubmenu: 'Nouveau sous-menu',
  problems: {
    label: 'Le titre est vide.',
    program: 'La commande doit être un nom de programme ou un chemin absolu, sans variables.',
    folder: 'Le dossier doit être un chemin absolu (ou commencer par ~).',
    params_quote: 'Un guillemet dans les paramètres n’est pas fermé.',
    params_files: '%S doit être un mot de paramètre distinct.',
    working_dir: 'Le dossier de démarrage doit être absolu (ou commencer par %P, %T ou ~).',
    too_deep: 'Trop de sous-menus imbriqués.',
    too_long: 'Trop de paramètres.',
  },
  problemCount: (n) =>
    n <= 1
      ? `${n} entrée doit être corrigée avant l’enregistrement.`
      : `${n} entrées doivent être corrigées avant l’enregistrement.`,
  file: (path) => `Enregistré dans ${path}`,
  cancel: 'Annuler',
  save: 'Enregistrer',
  saveFailed: (reason) => `Échec de l’enregistrement : ${reason}`,
  loadFailed: (reason) => `Impossible de charger le menu de démarrage : ${reason}`,
  invalidEntry: (label, problem) => `${label} : ${problem}`,
  started: (label, n) => (n === 1 ? `${label} lancé` : `${label} lancé ${n} fois`),
  noFolder: 'Il n’y a aucun dossier dans le panneau actif.',
  tooMany: (max) => `Au maximum ${max} entrées.`,
};
