import type { PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { FLAT_EN } from '../../features/flat/flat-texts';

const entries = (n: number) => `${formatCount(n)} ${n === 0 || n === 1 ? 'entrée' : 'entrées'}`;

/** Textes français de la vue à plat (design 038). */
export const flat: PartialTranslation<typeof FLAT_EN> = {
  header: (folder) => `Vue à plat : ${folder}`,
  headerTitle: (root) => `Tous les fichiers sous ${root} – Mod+B : retour à la vue normale`,
  tabTitle: (path) => `Vue à plat : ${path}`,
  entries,
  listing: 'Listage…',
  refreshing: 'Mise à jour…',
  truncated: (n) => `limite ${formatCount(n)} – incomplet`,
  cancelled: 'arrêté – incomplet',
  showDirs: 'Afficher les dossiers',
  normalView: 'Vue normale',
  normalViewTitle: 'Retour à la vue normale (Mod+B)',
  finished: (n) => `Vue à plat : ${entries(n)}`,
  finishedTruncated: (n) => `Vue à plat : ${entries(n)} – liste incomplète (limite)`,
  pathColumn: 'Chemin',
  notHere: 'La vue à plat nécessite un dossier local',
};
