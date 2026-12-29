import type { PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { IMAGE_OVERVIEW_EN } from '../../features/imageoverview/image-overview-texts';

const images = (n: number) => `${formatCount(n)} ${n === 0 || n === 1 ? 'image' : 'images'}`;

/** Textes français de l'aperçu des images (design 074). */
export const imageOverview: PartialTranslation<typeof IMAGE_OVERVIEW_EN> = {
  region: 'Aperçu des images',
  gridLabel: (folder) => `Images dans ${folder}`,
  back: 'Fermer',
  backTitle: 'Retour aux panneaux (Mod+Maj+I ou Échap)',
  tree: 'Arborescence',
  treeTitle: 'Afficher ou masquer l’arborescence des dossiers',
  treeLabel: 'Dossiers',
  treeResize: 'Largeur de l’arborescence des dossiers',
  up: 'Dossier parent',
  subfolders: 'Inclure les sous-dossiers',
  sortLabel: 'Ordre',
  sorts: { name: 'Nom', date: 'Date', size: 'Taille', type: 'Type' },
  filter: 'Filtre',
  filterPlaceholder: 'Le nom contient…',
  clearFilter: 'Effacer le filtre',
  sizeLabel: 'Taille des vignettes',
  smaller: 'Vignettes plus petites (Mod+-)',
  larger: 'Vignettes plus grandes (Mod+=)',
  count: (shown, total, size) =>
    shown === total ? `${images(total)} (${size})` : `${formatCount(shown)} sur ${images(total)}`,
  marked: (n, size) => `${formatCount(n)} ${n === 0 || n === 1 ? 'marquée' : 'marquées'} (${size})`,
  focused: (name, i, n, marked) =>
    `${name}, ${formatCount(i)} sur ${formatCount(n)}${marked ? ', marquée' : ''}`,
  loading: 'Recherche d’images…',
  empty: 'Aucune image dans ce dossier.',
  emptyRecursive: 'Aucune image dans ce dossier ni en dessous.',
  emptyFilter: 'Aucune image ne correspond au filtre.',
  truncated: (n) =>
    n === 1
      ? 'seulement la première image – limite'
      : `seulement les ${images(n)} premières – limite`,
  unreadable: (n) =>
    n === 0 || n === 1
      ? `${formatCount(n)} dossier illisible`
      : `${formatCount(n)} dossiers illisibles`,
  failed: (why) => `Impossible d’afficher le dossier : ${why}`,
  notLocal: 'L’aperçu des images ne fonctionne que sur des dossiers locaux.',
  notHere: 'Indisponible dans l’aperçu des images',
  noPreview: 'aucun aperçu',
  largeLabel: (name) => `Image ${name}`,
  close: 'Fermer (Échap)',
  modeWindow: 'Dans la fenêtre',
  modeScreen: 'Plein écran',
  toggleMode: 'Fenêtre ou plein écran (F)',
  fit: 'Ajuster (Z)',
  actual: '100 % (Z)',
  previous: 'Image précédente (←)',
  next: 'Image suivante (→)',
  position: (i, n) => `${formatCount(i)} / ${formatCount(n)}`,
  cannotShow: 'Impossible d’afficher cette image.',
  dimensions: (w, h) => `${formatCount(w)} × ${formatCount(h)}`,
};
