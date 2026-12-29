import type { PartialTranslation } from '../../core/i18n/i18n';
import type { AT_EN } from '../../features/attributes/attributes-texts';

const entries = (n: number) => (n <= 1 ? `${n} élément` : `${n} éléments`);

/** Textes français du dialogue « Modifier les attributs » (design 024). */
export const attributes: PartialTranslation<typeof AT_EN> = {
  title: (n, first) =>
    n === 1 ? `Modifier les attributs – ${first}` : `Modifier les attributs – ${entries(n)}`,
  permissions: 'Permissions',
  who: { owner: 'Propriétaire', group: 'Groupe', others: 'Autres' },
  what: { read: 'Lecture', write: 'Écriture', exec: 'Exécution' },
  bitLabel: (who, what) => `${who} : ${what}`,
  special: { setuid: 'Set user ID', setgid: 'Set group ID', sticky: 'Sticky bit' },
  specialWarning:
    'Set user/group ID permet à un programme de s’exécuter avec les droits de son propriétaire ou de son groupe – ne l’activez que si vous savez pourquoi.',
  octal: 'Octal',
  octalHint: '3 chiffres (rwx) ou 4 (avec set-ID/sticky) ; vide si les valeurs diffèrent',
  octalInvalid: 'Saisissez 3 ou 4 chiffres de 0 à 7',
  attributes: 'Attributs',
  flags: { readonly: 'Lecture seule', hidden: 'Caché', system: 'Système', archive: 'Archive' },
  times: 'Dates',
  time: { modified: 'Modifié', accessed: 'Dernier accès', created: 'Créé' },
  change: (what) => `Modifier la date « ${what} »`,
  now: 'Maintenant',
  at: 'Date et heure',
  timeInvalid: 'Saisissez une date et une heure valides',
  recursive: 'Modifier aussi le contenu des dossiers sélectionnés',
  applyTo: 'Appliquer à',
  applyToOptions: {
    all: 'Fichiers et dossiers',
    files: 'Fichiers uniquement',
    dirs: 'Dossiers uniquement',
  },
  mixedHint:
    'Un tiret indique que les éléments sélectionnés diffèrent – cette valeur reste inchangée.',
  loading: 'Lecture des valeurs actuelles…',
  summary: (n, changes, recursive) =>
    `${entries(n)}${recursive ? ' avec le contenu des dossiers' : ''} · ${
      changes <= 1 ? `${changes} modification` : `${changes} modifications`
    }`,
  links: (n) => (n <= 1 ? `${n} lien reste inchangé` : `${n} liens restent inchangés`),
  nothing: 'Aucune modification pour le moment',
  cancel: 'Annuler',
  run: 'Modifier',
  failed: (msg) => `Échec de la modification des attributs : ${msg}`,
  withErrors: (n) =>
    `Attributs modifiés – ${
      n <= 1 ? `${n} élément n’a pas pu être modifié` : `${n} éléments n’ont pas pu être modifiés`
    } (voir Tâches)`,
  done: (n, skipped) =>
    `Attributs de ${entries(n)} modifiés${
      skipped === 0
        ? ''
        : skipped === 1
          ? ' (1 lien ou autre lecteur ignoré)'
          : ` (${skipped} liens ou autres lecteurs ignorés)`
    }`,
};
