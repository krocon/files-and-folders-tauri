import type { ArchiveFormat } from '../../core/fs/fs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';
import type { ARCHIVE_EN } from '../../features/archive/archive-texts';

/** Textes français pour la compression et décompression (design 016, 015). */
export const archive: PartialTranslation<typeof ARCHIVE_EN> = {
  packTitle: 'Compresser',
  unpackTitle: 'Décompresser',
  extractTitle: 'Extraire de l’archive',
  entries: (n) => (n <= 1 ? `${n} élément` : `${n} éléments`),
  archives: (n) => (n <= 1 ? `${n} archive` : `${n} archives`),
  name: 'Nom de l’archive',
  format: 'Format',
  formats: { zip: 'ZIP', tar: 'TAR', tarGz: 'TAR.GZ', sevenZ: '7Z', rar: 'RAR' },
  level: 'Compression',
  levelHint: (n) =>
    n === 0
      ? '0 (sans compression)'
      : n === 1
        ? '1 (le plus rapide)'
        : n === 9
          ? '9 (le plus compact)'
          : `${n}`,
  to: 'Vers le dossier',
  suggestions: 'Suggestions',
  intoSubfolder: (name) => `Dans un sous-dossier « ${name} »`,
  intoSubfolderMany: 'Chaque archive dans un sous-dossier portant son nom',
  ifExists: 'Si un fichier existe',
  linksHint: 'Les liens ne sont pas compressés (ils sont signalés).',
  unpackHint:
    'Les liens et les éléments aux noms non sûrs (.., chemins absolus) ne sont jamais extraits.',
  pack: 'Compresser',
  unpack: 'Décompresser',
  cancel: 'Annuler',
  emptyName: 'Veuillez saisir un nom.',
  emptyTarget: 'Veuillez saisir un dossier de destination.',
  targetIsFile: 'La destination est un fichier – veuillez choisir un dossier.',
  noArchive:
    'Aucune archive sélectionnée – placez le curseur sur un fichier .zip, .7z, .rar, .tar ou .tar.gz.',
  readOnly: 'Impossible dans une archive – extrayez d’abord les éléments (F5).',
  intoArchive:
    'Impossible de copier dans une archive 7z ou RAR – seuls ZIP, TAR et TAR.GZ peuvent être modifiés.',
  readOnlyFormat:
    'Les archives 7z et RAR sont en lecture seule – seuls ZIP, TAR et TAR.GZ peuvent être modifiés.',
  noRenameInto: 'Un nouveau nom n’est pas possible lors de la copie dans une archive.',
  linkIntoArchive: 'Impossible de créer des liens dans une archive.',
  deleteNoTrash:
    'Les éléments d’une archive sont supprimés définitivement – une archive n’a pas de corbeille.',
  unsafeHidden: (n) => (n <= 1 ? `${n} élément non sûr masqué` : `${n} éléments non sûrs masqués`),
  archiveBadge: (format: ArchiveFormat) => {
    const name = { zip: 'ZIP', tar: 'TAR', tarGz: 'TAR.GZ', sevenZ: '7Z', rar: 'RAR' }[format];
    return format === 'sevenZ' || format === 'rar' ? `${name} · lecture seule` : name;
  },
  encryptedBadge: 'chiffrée',
  password: 'Mot de passe',
  passwordOptional: 'Mot de passe (si chiffrée)',
  packPassword: 'Mot de passe (facultatif)',
  passwordRepeat: 'Confirmer le mot de passe',
  passwordTitle: 'Archive chiffrée',
  passwordIntro: (path) => `« ${path} » est chiffrée. Saisissez son mot de passe :`,
  passwordWrongBefore: 'Le mot de passe ne correspond pas – veuillez réessayer.',
  passwordKept: 'Conservé en mémoire jusqu’à la fermeture de l’app – jamais enregistré.',
  open: 'Ouvrir',
  emptyPassword: 'Veuillez saisir le mot de passe.',
  passwordsDiffer: 'Les deux mots de passe diffèrent.',
  passwordTooLongRar: (n) => `Les mots de passe RAR comportent au maximum ${n} caractères.`,
  passwordNeeded: (path) => `« ${path} » est chiffrée – réessayez pour saisir son mot de passe.`,
  zipAesHint:
    'Un fichier ZIP protégé par mot de passe utilise AES-256 : l’Explorateur Windows et l’Utilitaire d’archive de macOS ne peuvent pas l’ouvrir (7-Zip, WinZip et Keka le peuvent).',
  sevenZHint: 'Une archive 7z avec mot de passe chiffre aussi les noms de fichiers.',
};
