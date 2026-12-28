import type { PartialTranslation } from '../../core/i18n/i18n';
import type { UPDATE_EN } from '../../features/update/update-texts';

/** Textes français de la vérification des mises à jour (075). */
export const update: PartialTranslation<typeof UPDATE_EN> = {
  title: 'Rechercher des mises à jour',
  checking: 'Interrogation de GitHub pour la dernière version…',
  upToDate: (v) => `Vous disposez de la dernière version (${v}).`,
  available: (v) => `La version ${v} est disponible.`,
  yours: (v) => `Vous avez la version ${v}.`,
  published: (date) => `Publiée le ${date}.`,
  notes: 'Notes de version',
  notesCut: '(abrégées – les notes complètes sont sur la page de la version)',
  skipped: 'Vous avez choisi d’ignorer cette version.',
  failed: 'La vérification a échoué.',
  privacy: 'Une seule requête vers GitHub, aucune donnée personnelle.',
  openPage: 'Ouvrir la page de la version',
  skip: 'Ignorer cette version',
  unskip: 'Me le rappeler',
  retry: 'Réessayer',
  close: 'Fermer',
  hint: (v) => `Files and Folders ${v} est disponible.`,
  details: 'Détails…',
  dismiss: 'Fermer',
  aboutCheck: 'Rechercher des mises à jour',
};
