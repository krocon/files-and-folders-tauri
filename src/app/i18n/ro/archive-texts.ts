import type { ArchiveFormat } from '../../core/fs/fs.models';
import { ARCHIVE_TEXTS, type ARCHIVE_EN } from '../../features/archive/archive-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, entries } from './words';

export const archive: PartialTranslation<typeof ARCHIVE_EN> = {
  packTitle: 'Arhivează',
  unpackTitle: 'Dezarhivează',
  extractTitle: 'Extrage din arhivă',
  entries: (n: number) => entries(n),
  archives: (n: number) => counted('arhivă', 'arhive')(n),
  name: 'Numele arhivei',
  format: 'Format',
  formats: {
    zip: 'ZIP',
    tar: 'TAR',
    tarGz: 'TAR.GZ',
    sevenZ: '7Z',
    rar: 'RAR',
  } as Readonly<Record<ArchiveFormat, string>>,
  level: 'Comprimare',
  levelHint: (n: number) =>
    n === 0
      ? '0 (doar stocare)'
      : n === 1
        ? '1 (cea mai rapidă)'
        : n === 9
          ? '9 (cel mai mic fișier)'
          : `${n}`,
  to: 'În dosarul',
  suggestions: 'Sugestii',
  intoSubfolder: (name: string) => `Într-un subdosar „${name}”`,
  intoSubfolderMany: 'Fiecare arhivă într-un subdosar cu numele ei',
  ifExists: 'Dacă un fișier există',
  linksHint: 'Legăturile nu sunt arhivate (sunt raportate).',
  unpackHint:
    'Legăturile și elementele cu nume nesigure (.., căi absolute) nu sunt extrase niciodată.',
  pack: 'Arhivează',
  unpack: 'Dezarhivează',
  cancel: 'Anulează',
  emptyName: 'Introduceți un nume.',
  emptyTarget: 'Introduceți un dosar de destinație.',
  targetIsFile: 'Destinația este un fișier – alegeți un dosar.',
  noArchive:
    'Nicio arhivă selectată – puneți cursorul pe un fișier .zip, .7z, .rar, .tar sau .tar.gz.',
  readOnly: 'Nu este posibil în interiorul unei arhive – extrageți mai întâi elementele (F5).',
  intoArchive:
    'Nu se poate copia într-o arhivă 7z sau RAR – numai ZIP, TAR și TAR.GZ pot fi modificate.',
  readOnlyFormat: 'Arhivele 7z și RAR pot fi doar citite – ZIP, TAR și TAR.GZ pot fi modificate.',
  noRenameInto: 'La copierea într-o arhivă nu se poate da un nume nou.',
  linkIntoArchive: 'Într-o arhivă nu se pot crea legături.',
  deleteNoTrash:
    'Elementele dintr-o arhivă sunt eliminate definitiv – o arhivă nu are coș de gunoi.',
  unsafeHidden: (n: number) => counted('element nesigur ascuns', 'elemente nesigure ascunse')(n),
  archiveBadge: (format: ArchiveFormat) =>
    format === 'sevenZ' || format === 'rar'
      ? `${ARCHIVE_TEXTS.formats[format]} · doar citire`
      : ARCHIVE_TEXTS.formats[format],
  encryptedBadge: 'criptată',
  password: 'Parolă',
  passwordOptional: 'Parolă (dacă arhiva este criptată)',
  packPassword: 'Parolă (opțional)',
  passwordRepeat: 'Repetați parola',
  passwordTitle: 'Arhivă criptată',
  passwordIntro: (path: string) => `„${path}” este criptată. Introduceți parola:`,
  passwordWrongBefore: 'Parola nu s-a potrivit – încercați din nou.',
  passwordKept: 'Păstrată în memorie până la închiderea aplicației – nu se salvează niciodată.',
  open: 'Deschide',
  emptyPassword: 'Introduceți parola.',
  passwordsDiffer: 'Cele două parole diferă.',
  passwordTooLongRar: (n: number) =>
    `Parolele RAR au cel mult ${counted('caracter', 'caractere')(n)}.`,
  passwordNeeded: (path: string) =>
    `„${path}” este criptată – încercați din nou pentru a introduce parola.`,
  zipAesHint:
    'ZIP cu parolă folosește AES-256: Windows Explorer și Archive Utility din macOS nu îl pot deschide (7-Zip, WinZip și Keka pot).',
  sevenZHint: '7z cu parolă criptează și numele fișierelor.',
};
