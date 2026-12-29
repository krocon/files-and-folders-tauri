import type { PartialTranslation } from '../../core/i18n/i18n';
import type { CL_EN } from '../../features/cleanfolders/clean-texts';

const dirs = (n: number) => (n <= 1 ? `${n} dossier` : `${n} dossiers`);
const files = (n: number) => (n <= 1 ? `${n} fichier` : `${n} fichiers`);
const entries = (n: number) => (n <= 1 ? `${n} élément` : `${n} éléments`);

/** Textes français du dialogue « Nettoyer les dossiers » (design 015, 077). */
export const cleanfolders: PartialTranslation<typeof CL_EN> = {
  title: (where) => `Nettoyer les dossiers – ${where}`,
  folders: (n) => dirs(n),
  foldersIn: (n, where) => `${dirs(n)} dans ${where}`,
  profile: 'Profil',
  profiles: {
    empty: 'Dossiers vides uniquement',
    release: 'Restes de release',
    custom: 'Personnalisé',
  },
  profileHelp: {
    empty: 'Dossiers qui ne contiennent rien – ou seulement .DS_Store, Thumbs.db, desktop.ini.',
    release:
      'Un dossier qui ne contient que des restes de release (.nfo, .sfv, échantillons…) est supprimé en entier. Tout le reste est du contenu et reste en place.',
    custom: 'Vos propres noms et motifs.',
  },
  rules: 'Règles',
  extras: (names) => `Fichiers annexes : ${names}`,
  samples: (shapes, endings) => `Échantillons : ${shapes} – vidéos uniquement (${endings})`,
  loosened: 'plus large que les valeurs par défaut',
  junkMax: 'Fichiers annexes par motif jusqu’à (Mio)',
  sampleMax: 'Échantillons jusqu’à (Mio)',
  junkDirs:
    'Aussi les dossiers ne contenant que des fichiers annexes à côté du contenu (Sample/ près du film)',
  emptyDirs: 'Supprimer les dossiers vides',
  junk: 'Considérer comme vides les dossiers ne contenant que',
  junkField: 'Noms ou motifs de fichiers indésirables tels que *.nfo (séparés par ;)',
  patterns: 'Supprimer les fichiers correspondant à',
  patternsField: 'Motifs de noms de fichiers (* et ?, séparés par ;)',
  listLabel: 'Dossiers',
  colFolder: 'Dossier',
  colVerdict: 'Verdict',
  colRemoves: 'Supprime',
  colKeeps: 'Conserve',
  verdict: {
    residue: 'résidu',
    partial: 'partiel',
    keep: 'conservé',
  },
  counts: (d, f, size) => `${dirs(d)} · ${files(f)} · ${size}`,
  filesSize: (n, size) => `${files(n)} · ${size}`,
  sampleTooLarge: (n, limit) =>
    n === 1 ? `échantillon plus grand que ${limit}` : `${n} échantillons plus grands que ${limit}`,
  tooLarge: (n, limit) =>
    n <= 1
      ? `${n} fichier annexe plus grand que ${limit}`
      : `${n} fichiers annexes plus grands que ${limit}`,
  hiddenFiles: (n) => (n <= 1 ? `${n} élément caché` : `${n} éléments cachés`),
  links: (n) => (n <= 1 ? `${n} lien` : `${n} liens`),
  blocked: (n) =>
    n <= 1 ? `${n} élément impossible à vérifier` : `${n} éléments impossibles à vérifier`,
  junkKept: (n) =>
    n <= 1
      ? `${n} fichier annexe reste à côté du contenu`
      : `${n} fichiers annexes restent à côté du contenu`,
  onlyExtras: (n) => (n <= 1 ? `seulement ${n} fichier annexe` : `seulement ${n} fichiers annexes`),
  danger: {
    root: 'la racine d’un lecteur ou d’un volume n’est jamais supprimée',
    home: 'votre dossier personnel n’est jamais supprimé',
    system: 'un dossier système n’est jamais supprimé',
  },
  linkedRoot: 'atteint par un lien – jamais supprimé en entier',
  ownFolder: 'le dossier du panneau lui-même reste en place',
  incomplete: 'recherche incomplète',
  empty: 'vide',
  details: (name) => `Détails – ${name}`,
  detailsNone: 'Détails',
  colWhat: 'Action',
  colEntry: 'Élément',
  colInfo: 'Raison',
  goes: 'supprimé',
  stays: 'conservé',
  wholeFolder: '(le dossier lui-même)',
  kindDir: 'dossier',
  kindFile: 'fichier',
  emptyDir: 'dossier vide',
  matchesPattern: 'correspond au motif de suppression',
  junkInside: (n, size) =>
    n <= 1 ? `avec ${n} fichier annexe (${size})` : `avec ${n} fichiers annexes (${size})`,
  keepReason: {
    content: 'contenu',
    tooLarge: (limit) => `fichier annexe plus grand que ${limit}`,
    sampleTooLarge: (limit) => `échantillon plus grand que ${limit}`,
    hidden: 'caché – jamais touché',
    link: 'lien – jamais suivi',
    unreadable: 'illisible',
    otherFs: 'autre système de fichiers',
    special: 'fichier spécial',
    package: 'paquet – jamais ouvert',
  },
  moreKept: (n) => `… et ${entries(n)} de plus`,
  keysHelp: 'Espace sélectionne ou désélectionne le dossier · ↑ ↓ déplacer · Entrée nettoie',
  activeRow: (name, verdict, selected) => `${name} : ${verdict}${selected ? ', sélectionné' : ''}`,
  scanning: 'Recherche…',
  sum: (roots, d, f, size) =>
    `${roots <= 1 ? `${roots} dossier est nettoyé` : `${roots} dossiers sont nettoyés`} · ${dirs(d)}, ${files(f)} · ${size}`,
  ignoredFiles: (n) =>
    n <= 1 ? `${n} fichier marqué est ignoré` : `${n} fichiers marqués sont ignorés`,
  unreadable: (n) => (n <= 1 ? `${n} dossier illisible` : `${n} dossiers illisibles`),
  truncated: 'La recherche a atteint sa limite – choisissez un dossier plus petit pour le reste',
  nothing: 'Rien à supprimer',
  noneSelected: 'Aucun dossier sélectionné',
  tryRelease:
    'Les dossiers ne sont pas vides. S’ils ne contiennent que des restes comme des fichiers .nfo ou des échantillons, essayez le profil « Restes de release ».',
  tryReleaseButton: 'Restes de release',
  mode: 'Supprimer',
  trash: 'vers la corbeille',
  permanent: 'définitivement',
  cancel: 'Annuler',
  delete: 'Nettoyer',
  deletePermanent: 'Supprimer définitivement',
  noFolder: 'Ce panneau n’affiche aucun dossier',
  failed: (msg) => `Échec du nettoyage : ${msg}`,
  withErrors: (n) =>
    `Nettoyage terminé – ${n <= 1 ? `${n} élément laissé en place` : `${n} éléments laissés en place`}`,
  doneTrash: (n, size) =>
    `${entries(n)} ${n <= 1 ? 'nettoyé' : 'nettoyés'} – ${size} déplacés vers la corbeille`,
  donePermanent: (n, size) => `${entries(n)} ${n <= 1 ? 'nettoyé' : 'nettoyés'} – ${size} libérés`,
};
