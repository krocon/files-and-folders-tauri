import type { PartialTranslation } from '../../core/i18n/i18n';
import type { CS_EN } from '../../features/checksum/checksum-texts';

const files = (n: number) => (n <= 1 ? `${n} fichier` : `${n} fichiers`);

/** Textes français des sommes de contrôle (design 039). */
export const checksum: PartialTranslation<typeof CS_EN> = {
  title: (n) => `Créer des sommes de contrôle – ${n <= 1 ? `${n} élément` : `${n} éléments`}`,
  algo: 'Algorithme',
  output: 'Écrire',
  outputList: 'Un fichier de sommes de contrôle pour tous',
  outputPerFile: 'Un fichier de somme de contrôle à côté de chaque fichier',
  name: 'Nom du fichier',
  inFolder: 'Dans',
  exists: 'Le fichier existe déjà – le remplacer',
  perFileHelp: 'Les fichiers de sommes de contrôle existants sont conservés.',
  foldersHelp: 'Les dossiers sont inclus avec tous leurs fichiers ; les liens sont ignorés.',
  cancel: 'Annuler',
  create: 'Créer',
  close: 'Fermer',
  noFolder: 'Ce panneau n’affiche aucun dossier',
  nothingSelected: 'Rien de sélectionné',
  noFile: 'Le curseur n’est pas sur un fichier',
  noChecksumFile:
    'Le curseur n’est pas sur un fichier de sommes de contrôle (.md5, .sha1, .sha256, .sha512, *SUMS)',
  written: (n, file) => `Sommes de contrôle de ${files(n)} écrites dans ${file}`,
  writtenPerFile: (n, skipped) =>
    `${n <= 1 ? `${n} fichier de somme de contrôle écrit` : `${n} fichiers de somme de contrôle écrits`}` +
    (skipped > 0 ? `, ${skipped} ${skipped === 1 ? 'conservé' : 'conservés'}` : ''),
  copied: (algo, name) => `${algo} de ${name} copié`,
  failed: (reason) => `Échec des sommes de contrôle : ${reason}`,
  resultTitle: (name) => `Sommes de contrôle de ${name}`,
  resultOk: (n) => `${files(n)} OK`,
  resultAllOk: (n) => (n === 1 ? 'Le fichier est OK.' : `Les ${n} fichiers sont OK.`),
  resultProblems: (n) => (n <= 1 ? `${n} problème` : `${n} problèmes`),
  moreProblems: (n) =>
    n <= 1 ? `… et ${n} autre (non affiché)` : `… et ${n} autres (non affichés)`,
  colName: 'Nom',
  colStatus: 'État',
  status: {
    mismatch: 'modifié',
    missing: 'manquant',
    unreadable: 'illisible',
    invalid: 'ligne de somme de contrôle invalide',
    refused: 'hors du dossier – non lu',
  },
  markChanged: 'Marquer les fichiers modifiés',
  marked: (n) => (n <= 1 ? `${n} fichier marqué` : `${n} fichiers marqués`),
  cancelled: 'La vérification des sommes de contrôle a été annulée',
};
