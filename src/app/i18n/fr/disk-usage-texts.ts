import type { PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { USAGE_EN } from '../../features/diskusage/disk-usage-texts';

const fr = (n: number, one: string, many: string) =>
  `${formatCount(n)} ${n === 0 || n === 1 ? one : many}`;

/** Textes français de l'utilisation du disque (design 033). */
export const diskUsage: PartialTranslation<typeof USAGE_EN> = {
  header: 'Utilisation du disque',
  tabLabel: (name) => `Disque : ${name}`,
  chartTabLabel: (name) => `Graphique : ${name}`,
  showChart: 'Graphique',
  showChartTitle: 'Affiche les anneaux ou les tuiles et le panier dans un onglet dédié',
  chartGone: 'Cette analyse n’est plus en mémoire – relancez Utilisation du disque.',
  noChartTab: 'Plus de place pour l’onglet graphique de l’autre côté – fermez-y un onglet.',
  selection: 'Sélection',
  headerTitle:
    'Utilisation du disque – Entrée ouvre un dossier, Retour arrière remonte, F8 supprime',
  objects: (n) => fr(n, 'objet', 'objets'),
  scanning: (entries, size) => `analyse… ${fr(entries, 'entrée', 'entrées')}, ${size}`,
  scanned: (entries, seconds) => `${fr(entries, 'entrée', 'entrées')} en ${seconds} s`,
  asOf: (time) => `au ${time}`,
  incomplete: 'incomplet (arrêté)',
  unreadable: (n) => fr(n, 'illisible', 'illisibles'),
  simplified: 'simplifié (très nombreuses entrées)',
  stop: 'Arrêter',
  rescan: 'Analyser à nouveau',
  rescanTitle: 'Analyse à nouveau le dossier affiché (Ctrl/⌘+R)',
  everything: 'Tout',
  largest: 'Plus gros fichiers',
  smallFiles: (n) => fr(n, 'fichier plus petit', 'fichiers plus petits'),
  rest: (n) => fr(n, 'entrée plus petite', 'entrées plus petites'),
  shareColumn: 'Part',
  itemsColumn: 'Objets',
  chartLabel: 'Graphique',
  sunburst: 'Anneaux',
  treemap: 'Tuiles',
  chartAria: (name, parts) => `Utilisation du disque de ${name} : ${parts}`,
  up: 'Niveau supérieur',
  tipSize: (allocated, logical) => `${allocated} sur disque · ${logical} de taille`,
  tipShare: (pct) => `${pct} du dossier affiché`,
  tipObjects: (files, dirs) =>
    `${fr(files, 'fichier', 'fichiers')}, ${fr(dirs, 'dossier', 'dossiers')}`,
  mountNote: 'autre lecteur – non analysé',
  unreadableNote: 'lecture impossible',
  basketTitle: 'Marqués pour suppression',
  basketEmpty:
    'Marquez des entrées avec Espace ou Inser – à travers tous les dossiers – pour les rassembler ici.',
  basketSum: (n, size) => `${fr(n, 'entrée', 'entrées')} · ${size}`,
  remove: 'Supprimer…',
  basketRemoving: (n) => `${formatCount(n)} en cours de suppression`,
  removeTitle:
    'Déplace les entrées marquées vers la corbeille (F8 ; Maj+F8 supprime définitivement)',
  clear: 'Tout démarquer',
  unmark: (name) => `Démarquer ${name}`,
  inMarkedFolder: 'dans un dossier marqué',
  volumeUsed: 'analysé',
  volumeUncounted: 'non compté',
  volumeFree: 'libre',
  volumeTitle: (scanned, uncounted, free, total) =>
    `${scanned} analysé · ${uncounted} non compté (sans accès, instantanés, système) · ${free} libre sur ${total}`,
  noFolder: 'Marquez des dossiers ou placez le curseur sur un dossier.',
  filesIgnored: 'Les fichiers marqués sont ignorés – seuls les dossiers sont analysés.',
  notInArchive: 'L’utilisation du disque fonctionne sur de vrais dossiers, pas dans une archive.',
  notInResult: 'Pas dans un onglet de résultats – ouvrez d’abord un dossier.',
  notHere: 'Pas dans la vue Utilisation du disque.',
  network: 'Lecteur réseau – l’analyse peut prendre un moment.',
  tooManyTabs: 'Trop d’onglets – fermez-en d’abord un.',
  mountNotScanned: 'C’est un autre lecteur – il n’a pas été analysé. Analysez-le séparément.',
  unreadableFolder: 'Impossible de lire ce dossier.',
  scanAge: (minutes) =>
    minutes < 1
      ? 'L’analyse date de moins d’une minute.'
      : `L’analyse date de ${fr(minutes, 'minute', 'minutes')} – les dossiers ont pu changer depuis.`,
  cancelled: 'L’analyse a été arrêtée avant de commencer.',
};
