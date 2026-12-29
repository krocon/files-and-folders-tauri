import type { PartialTranslation } from '../../core/i18n/i18n';
import { formatCount, formatSize } from '../../shared/format';
import type { PV_EN } from '../../features/preview/preview-texts';

/** Textes français de la visionneuse, de l'aperçu rapide et des propriétés (design 015). */
export const preview: PartialTranslation<typeof PV_EN> = {
  viewTitle: (name) => `Affichage – ${name}`,
  propertiesTitle: (name) => `Propriétés – ${name}`,
  position: (i, n) => `${i} / ${n}`,
  previous: 'Fichier précédent (←)',
  next: 'Fichier suivant (→)',
  encoding: 'Encodage',
  auto: (detected) => (detected ? `Auto (${detected})` : 'Auto'),
  mode: 'Afficher en',
  modes: { auto: 'Automatique', text: 'Texte', hex: 'Hex' },
  wrap: 'Retour à la ligne',
  find: 'Rechercher',
  findPlaceholder: 'Rechercher dans le texte',
  findPrev: 'Résultat précédent (Maj+Entrée)',
  findNext: 'Résultat suivant (Entrée)',
  matches: (current, count, capped) =>
    count === 0 ? 'Aucun résultat' : `${current} / ${count}${capped ? '+' : ''}`,
  fit: 'Ajuster',
  actual: '100 %',
  zoomIn: 'Zoom avant (+)',
  zoomOut: 'Zoom arrière (−)',
  close: 'Fermer',
  copy: 'Copier',
  copied: 'Copié dans le presse-papiers.',
  loading: 'Chargement…',
  noFile: 'Placez le curseur sur un fichier pour l’afficher.',
  noFolder: 'Les dossiers ne peuvent pas être affichés – utilisez Propriétés (Alt+Entrée).',
  folder: 'Dossier',
  other: 'Fichier spécial (périphérique, tube ou socket) – non ouvert.',
  quickViewLabel: 'Aperçu rapide',
  quickViewEmpty: 'Aucun fichier sous le curseur.',
  quickViewClose: 'Fermer l’aperçu rapide',
  mismatch: (label, ext) =>
    ext
      ? `Le contenu est ${label}, bien que l’extension indique .${ext}`
      : `Le contenu est ${label}`,
  truncated: (shown, total) =>
    `Affichage des premiers ${formatSize(shown)} sur ${formatSize(total)}`,
  lossy: 'Certains octets ne sont pas valides dans cet encodage (affichés par \uFFFD).',
  imageSize: (w, h) => `${w} × ${h} px`,
  imageFailed: 'Impossible d’afficher l’image.',
  metaPane: 'Métadonnées',
  tabGeneral: 'Général',
  tabMetadata: 'Métadonnées',
  metaTable: 'Métadonnées',
  metaFilter: 'Filtrer les métadonnées',
  metaOrderFile: 'Ordre : comme dans le fichier',
  metaOrderName: 'Ordre : balise A–Z',
  metaGroup: 'Groupe',
  metaTag: 'Balise',
  metaValue: 'Valeur',
  metaBinary: '(binaire)',
  metaCut: (value) => `${value} … (abrégé)`,
  metaNone: 'Ce fichier n’a pas de métadonnées.',
  metaUnreadable: 'Les métadonnées de ce fichier n’ont pas pu être lues.',
  metaUnavailable: 'Les métadonnées ne sont pas disponibles ici.',
  metaCopyValue: 'Copier la valeur',
  metaCopyPlaceholder: (placeholder) =>
    placeholder ? `Copier comme variable: ${placeholder}` : 'Copier comme variable',
  name: 'Nom',
  path: 'Chemin',
  type: 'Type',
  size: 'Taille',
  bytes: (n) => `${formatCount(n)} ${Math.abs(n) <= 1 ? 'octet' : 'octets'}`,
  created: 'Créé',
  modified: 'Modifié',
  accessed: 'Accès',
  permissions: 'Permissions',
  owner: 'Propriétaire',
  attributes: 'Attributs',
  linkTarget: 'Cible du lien',
  dangling: '(cible manquante)',
  readonly: 'Lecture seule',
  hidden: 'Caché',
  system: 'Système',
  archive: 'Archive',
  yes: 'oui',
  no: 'non',
  unknown: '–',
  calcSize: 'Calculer',
  calculating: 'Calcul en cours…',
  cancel: 'Annuler',
  dirSizeSoFar: (bytes, files, dirs) =>
    `${formatSize(bytes)}\ndans ${formatCount(files)} ${Math.abs(files) <= 1 ? 'fichier' : 'fichiers'}, ${formatCount(dirs)} ${Math.abs(dirs) <= 1 ? 'dossier' : 'dossiers'} …`,
  dirSize: (bytes, files, dirs, unreadable) =>
    `${formatSize(bytes)} (${formatCount(bytes)} ${Math.abs(bytes) <= 1 ? 'octet' : 'octets'})\n` +
    `dans ${formatCount(files)} ${Math.abs(files) <= 1 ? 'fichier' : 'fichiers'}, ${formatCount(dirs)} ${Math.abs(dirs) <= 1 ? 'dossier' : 'dossiers'}` +
    (unreadable
      ? `, ${formatCount(unreadable)} ${Math.abs(unreadable) <= 1 ? 'illisible' : 'illisibles'}`
      : ''),
  kinds: {
    file: 'Fichier',
    directory: 'Dossier',
    symlink: 'Lien symbolique',
    unknown: 'Inconnu',
  },
  changeAttributes: 'Modifier…',
  changeAttributesHint: 'Modifier les permissions, les attributs et les dates',
};
