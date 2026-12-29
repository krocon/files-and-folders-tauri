import type { PartialTranslation } from '../../core/i18n/i18n';
import type { EDITOR_EN } from '../../features/editor/editor-texts';

/** Textes français de l’éditeur intégré (design 090). */
export const editor: PartialTranslation<typeof EDITOR_EN> = {
  text: 'Texte du fichier',
  opening: 'Ouverture de l’éditeur…',
  retry: 'Réessayer',
  save: 'Enregistrer',
  saving: 'Enregistrement…',
  readOnly: 'Lecture seule',
  lossy: (encoding) =>
    `Certains octets de ce fichier n’ont pas de sens en ${encoding}. Les enregistrer les perdrait : le fichier est donc en lecture seule – choisissez l’encodage dans lequel il a été écrit.`,
  changed: 'Un autre programme a modifié ce fichier.',
  gone: 'Ce fichier n’existe plus.',
  reload: 'Recharger',
  keepMine: 'Garder mon texte',
  dismiss: 'Masquer le message',
  saveAsUtf8: 'Enregistrer en UTF-8',
  position: (line, column) => `L ${line}, C ${column}`,
  selected: (chars) => (chars === 1 ? '1 sélectionné' : `${chars} sélectionnés`),
  encoding: (name) => `Encodage : ${name}`,
  readAs: 'Relire en',
  saveAs: 'Enregistrer en',
  lineEnding: 'Fins de ligne',
  mixed: (kind) => `${kind} (mixtes)`,
  wrap: 'Retour à la ligne',
  closeTitle: 'Enregistrer les modifications ?',
  closeMessage: (name) => `« ${name} » contient des modifications non enregistrées.`,
  dontSave: 'Ne pas enregistrer',
  keepEditing: 'Continuer l’édition',
  conflictTitle: 'Le fichier a changé',
  conflictMessage: (name) =>
    `Un autre programme a modifié ou supprimé « ${name} » après son ouverture. Remplacer met votre version à la place de la sienne ; recharger abandonne vos modifications.`,
  overwrite: 'Remplacer',
  reloadTitle: 'Abandonner vos modifications ?',
  reloadMessage: (name) => `Relire « ${name} » abandonne les modifications non enregistrées.`,
};
