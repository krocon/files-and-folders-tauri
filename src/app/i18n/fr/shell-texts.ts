import type { PartialTranslation } from '../../core/i18n/i18n';
import type { SHELL_EN } from '../../features/shell/shell-texts';

/** Textes français de la barre shell (design 021). */
export const shell: PartialTranslation<typeof SHELL_EN> = {
  region: 'Shell',
  input: 'Commande shell',
  placeholder: 'Saisir une commande shell',
  placeholderArchive: 'Non disponible dans une archive',
  placeholderNoFolder: 'Ce panneau n’affiche aucun dossier',
  placeholderDisabled: 'La barre shell est désactivée dans les paramètres',
  suggestions: 'Commandes de l’historique',
  output: 'Sortie du shell',
  stop: 'Arrêter',
  stopTitle: 'Arrêter la commande (Échap)',
  copy: 'Copier',
  copyTitle: 'Copier la sortie',
  clear: 'Effacer',
  clearTitle: 'Effacer la sortie',
  collapse: 'Masquer la sortie',
  expand: 'Afficher la sortie',
  resize: 'Hauteur de la sortie du shell',
  running: 'en cours…',
  interactiveHint:
    'Les programmes interactifs (vim, ssh, top) nécessitent un terminal : Ouvrir un terminal ici.',
  trimmed: '… les lignes plus anciennes ont été supprimées',
  dropped: (kb) => `… ${kb} Ko de sortie omis`,
  exitCode: (code) => `Code de sortie ${code}`,
  signal: (sig) => `Terminé par le signal ${sig}`,
  cancelled: 'Annulé',
  stillRunning: 'Une commande est encore en cours – Échap l’annule.',
  finished: (code) =>
    code === 0 || code === null
      ? 'Commande terminée.'
      : `Commande terminée avec le code de sortie ${code}.`,
  copied: 'Sortie copiée.',
  loginEnvUnavailable: (reason) =>
    `Le PATH du shell de connexion n’a pas pu être lu (${reason}) ; utilisation du PATH de l’application et des emplacements standard. Paramètres → Shell.`,
  loginEnvReasons: {
    timeout: 'aucune réponse en 10 s',
    noEof: 'le shell s’est terminé, mais un programme qu’il a lancé maintient la sortie ouverte',
    exitStatus: 'le shell s’est terminé avec une erreur avant d’afficher son environnement',
    incomplete: 'le shell s’est terminé avant d’afficher son environnement',
    noPath: 'son environnement ne contient pas de PATH',
    spawn: 'le shell n’a pas pu être démarré',
    tooLarge: 'trop de sortie',
    notPosix: 'pas un shell POSIX',
    unknown: 'raison inconnue',
  },
  loginModes: {
    login: 'shell de connexion',
    loginInteractive: 'shell de connexion avec .zshrc/.bashrc',
  },
  loginStatusOff: 'PATH de connexion : désactivé (Paramètres → Shell).',
  loginStatusNotPosix: 'PATH de connexion : non utilisé sur ce système.',
  loginStatusRunning: (shell) => `PATH de connexion : interrogation de ${shell} en cours …`,
  loginStatusOk: (shell, mode, ms, entries) =>
    `PATH de connexion : lu depuis ${shell} (${mode}) en ${ms} ms, ${entries} ${entries <= 1 ? 'entrée' : 'entrées'}.`,
  loginStatusFailed: (shell, mode, reason, ms) =>
    `PATH de connexion : non lu depuis ${shell} (${mode}) : ${reason}, après ${ms} ms. Les commandes utilisent le PATH de l’application et les emplacements standard.`,
};
