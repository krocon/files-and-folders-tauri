import type { ArchiveFormat } from '../../core/fs/fs.models';
import { ARCHIVE_TEXTS, type ARCHIVE_EN } from '../../features/archive/archive-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const archive: PartialTranslation<typeof ARCHIVE_EN> = {
  packTitle: 'Comprimeix',
  unpackTitle: 'Descomprimeix',
  extractTitle: 'Extreu de l’arxiu',
  entries: (n: number) => (n === 1 ? '1 element' : `${n} elements`),
  archives: (n: number) => (n === 1 ? '1 arxiu' : `${n} arxius`),
  name: 'Nom de l’arxiu',
  format: 'Format',
  formats: {
    zip: 'ZIP',
    tar: 'TAR',
    tarGz: 'TAR.GZ',
    sevenZ: '7Z',
    rar: 'RAR',
  } as Readonly<Record<ArchiveFormat, string>>,
  level: 'Compressió',
  levelHint: (n: number) =>
    n === 0
      ? '0 (només emmagatzema)'
      : n === 1
        ? '1 (la més ràpida)'
        : n === 9
          ? '9 (la mida més petita)'
          : `${n}`,
  to: 'A la carpeta',
  suggestions: 'Suggeriments',
  intoSubfolder: (name: string) => `En una subcarpeta «${name}»`,
  intoSubfolderMany: 'Cada arxiu en una subcarpeta amb el seu nom',
  ifExists: 'Si un fitxer ja existeix',
  linksHint: 'Els enllaços no es comprimeixen (se n’informa).',
  unpackHint:
    'Els enllaços i els elements amb noms insegurs (.., camins absoluts) no s’extreuen mai.',
  pack: 'Comprimeix',
  unpack: 'Descomprimeix',
  cancel: 'Cancel·la',
  emptyName: 'Introduïu un nom.',
  emptyTarget: 'Introduïu una carpeta de destinació.',
  targetIsFile: 'La destinació és un fitxer: trieu una carpeta.',
  noArchive:
    'No hi ha cap arxiu seleccionat: situeu el cursor en un fitxer .zip, .7z, .rar, .tar o .tar.gz.',
  readOnly: 'No és possible dins d’un arxiu: extraieu primer els elements (F5).',
  intoArchive:
    'No es pot copiar dins d’un arxiu 7z o RAR: només es poden modificar els ZIP, TAR i TAR.GZ.',
  readOnlyFormat:
    'Els arxius 7z i RAR només es poden llegir; els ZIP, TAR i TAR.GZ es poden modificar.',
  noRenameInto: 'No es pot indicar un nom nou quan es copia dins d’un arxiu.',
  linkIntoArchive: 'No es poden crear enllaços dins d’un arxiu.',
  deleteNoTrash: 'Els elements d’un arxiu s’eliminen definitivament: un arxiu no té paperera.',
  unsafeHidden: (n: number) =>
    n === 1 ? '1 element insegur amagat' : `${n} elements insegurs amagats`,
  archiveBadge: (format: ArchiveFormat) =>
    format === 'sevenZ' || format === 'rar'
      ? `${ARCHIVE_TEXTS.formats[format]} · només lectura`
      : ARCHIVE_TEXTS.formats[format],
  encryptedBadge: 'xifrat',
  password: 'Contrasenya',
  passwordOptional: 'Contrasenya (si està xifrat)',
  packPassword: 'Contrasenya (opcional)',
  passwordRepeat: 'Repetiu la contrasenya',
  passwordTitle: 'Arxiu xifrat',
  passwordIntro: (path: string) => `«${path}» està xifrat. Introduïu-ne la contrasenya:`,
  passwordWrongBefore: 'La contrasenya no era correcta: torneu-ho a provar.',
  passwordKept: 'Es manté a la memòria fins que es tanca l’aplicació; no es desa mai.',
  open: 'Obre',
  emptyPassword: 'Introduïu la contrasenya.',
  passwordsDiffer: 'Les dues contrasenyes no coincideixen.',
  passwordTooLongRar: (n: number) => `Les contrasenyes dels RAR tenen com a màxim ${n} caràcters.`,
  passwordNeeded: (path: string) =>
    `«${path}» està xifrat: torneu-ho a provar per a introduir-ne la contrasenya.`,
  zipAesHint:
    'Els ZIP amb contrasenya fan servir AES-256: l’Explorador del Windows i la Utilitat d’Arxius del macOS no els poden obrir (el 7-Zip, el WinZip i el Keka, sí).',
  sevenZHint: 'Un 7z amb contrasenya també xifra els noms dels fitxers.',
};
