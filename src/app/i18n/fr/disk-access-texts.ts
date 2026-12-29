import type { PartialTranslation } from '../../core/i18n/i18n';
import type { DISK_ACCESS_EN } from '../../features/diskaccess/disk-access-texts';

/** Textes français relatifs à l’Accès complet au disque sous macOS. */
export const diskAccess: PartialTranslation<typeof DISK_ACCESS_EN> = {
  title: 'Accès complet au disque',
  checking: 'Vérification…',
  granted:
    'L’Accès complet au disque est activé. macOS ne demande plus d’autorisation pour chaque dossier.',
  denied:
    'macOS demande une autorisation distincte pour chaque emplacement protégé – Documents, Bureau, Téléchargements, disques externes et réseau. Ces demandes ne peuvent pas être regroupées. Avec l’Accès complet au disque, elles cessent.',
  unknown: 'Impossible de déterminer si l’Accès complet au disque est activé.',
  notNeeded: 'Cette autorisation n’existe que sous macOS. Il n’y a rien à faire sur ce système.',
  howTo: 'Comment l’activer',
  step1: 'Ouvrez Réglages Système → Confidentialité et sécurité → Accès complet au disque.',
  step2:
    'Activez « Files and Folders ». S’il n’apparaît pas dans la liste, ajoutez-le avec « + » depuis Applications (ou le dossier d’où l’application a été lancée).',
  step3: 'Redémarrez Files and Folders – macOS propose « Quitter et rouvrir ».',
  unsigned:
    'macOS associe l’autorisation à la signature de l’application. Si le réglage se réinitialise après une mise à jour (par exemple depuis une ancienne version non signée), supprimez l’ancienne entrée avec « − », ajoutez l’application actuelle avec « + » et vérifiez qu’aucune copie obsolète ne reste dans Applications.',
  openFailed: 'Impossible d’ouvrir les Réglages Système.',
  openSettings: 'Ouvrir les Réglages Système',
  recheck: 'Vérifier à nouveau',
  close: 'Fermer',
  hint: 'macOS demande une autorisation pour chaque dossier séparément. L’Accès complet au disque met fin à ces demandes.',
  details: 'Détails…',
  dismiss: 'Ne plus afficher',
};
