import type { PartialTranslation } from '../../core/i18n/i18n';
import type { ACTION_EN } from '../../core/actions/action-texts';

/** Messages français du système d’actions et des raccourcis (design 015). */
export const actionMessages: PartialTranslation<typeof ACTION_EN> = {
  defaultKeymap: 'Raccourcis par défaut',
  shortcutFile: 'Fichier de raccourcis',
  invalidShortcut: (source, raw, action) =>
    `${source} : « ${raw} » pour « ${action} » n’est pas un raccourci valide.`,
  reservedShortcut: (source, shortcut, action) =>
    `${source} : le raccourci ${shortcut} pour « ${action} » est réservé et a été ignoré.`,
  unknownDefault: (id) => `Raccourcis par défaut : action inconnue « ${id} ».`,
  unknownOverride: (id) => `Fichier de raccourcis : l’action inconnue « ${id} » a été ignorée.`,
  conflict: (s, owner, action) =>
    `Le raccourci ${s} est utilisé par « ${owner} » et « ${action} » ; « ${owner} » le conserve.`,
  chordWins: (s, action, chord, owner) =>
    `Le raccourci ${s} pour « ${action} » est sans effet : c’est le début de ${chord} (« ${owner} »).`,
  extraInvalid: (label, shortcut) => `${label} : le raccourci « ${shortcut} » n’est pas valide.`,
  extraTaken: (label, shortcut, owner) =>
    `${label} : le raccourci ${shortcut} est déjà pris par « ${owner} ».`,
  comingIn: (label, prompt) => `${label} – à venir dans l’étape ${prompt}.`,
  failed: (label, message) => `${label} : ${message}`,
  loadFailed: (message) => `Impossible de charger les raccourcis clavier : ${message}`,
  saveFailed: (message) => `Impossible d’enregistrer les raccourcis clavier : ${message}`,
  menuFailed: (message) => `Menu : ${message}`,
  jobsUnavailable: (message) => `Les tâches ne sont pas disponibles : ${message}`,
  themesLoadFailed: (message) => `Impossible de charger les jeux de couleurs : ${message}`,
  themesSaveFailed: (message) => `Impossible d’enregistrer les jeux de couleurs : ${message}`,
  cancel: 'Annuler',
};
