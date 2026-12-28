import type { ArchiveFormat } from '../../core/fs/fs.models';
import { ARCHIVE_TEXTS, type ARCHIVE_EN } from '../../features/archive/archive-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const archive: PartialTranslation<typeof ARCHIVE_EN> = {
  packTitle: 'Comprimir',
  unpackTitle: 'Descomprimir',
  extractTitle: 'Extraer do arquivo',
  entries: (n: number) => (n === 1 ? '1 entrada' : `${n} entradas`),
  archives: (n: number) => (n === 1 ? '1 arquivo' : `${n} arquivos`),
  name: 'Nome do arquivo',
  format: 'Formato',
  formats: {
    zip: 'ZIP',
    tar: 'TAR',
    tarGz: 'TAR.GZ',
    sevenZ: '7Z',
    rar: 'RAR',
  } as Readonly<Record<ArchiveFormat, string>>,
  level: 'Compresión',
  levelHint: (n: number) =>
    n === 0
      ? '0 (só almacenar)'
      : n === 1
        ? '1 (máis rápida)'
        : n === 9
          ? '9 (menor tamaño)'
          : `${n}`,
  to: 'Cartafol de destino',
  suggestions: 'Suxestións',
  intoSubfolder: (name: string) => `Nun subcartafol «${name}»`,
  intoSubfolderMany: 'Cada arquivo nun subcartafol co seu nome',
  ifExists: 'Se un ficheiro xa existe',
  linksHint: 'As ligazóns non se comprimen (infórmase delas).',
  unpackHint:
    'As ligazóns e as entradas con nomes inseguros (.., rutas absolutas) nunca se extraen.',
  pack: 'Comprimir',
  unpack: 'Descomprimir',
  cancel: 'Cancelar',
  emptyName: 'Introduza un nome.',
  emptyTarget: 'Introduza un cartafol de destino.',
  targetIsFile: 'O destino é un ficheiro: escolla un cartafol.',
  noArchive:
    'Non hai ningún arquivo seleccionado: poña o cursor nun ficheiro .zip, .7z, .rar, .tar ou .tar.gz.',
  readOnly: 'Non é posible dentro dun arquivo: extraia primeiro as entradas (F5).',
  intoArchive:
    'Non se pode copiar nun arquivo 7z ou RAR: só se poden cambiar os arquivos ZIP, TAR e TAR.GZ.',
  readOnlyFormat:
    'Os arquivos 7z e RAR só se poden ler; os arquivos ZIP, TAR e TAR.GZ pódense cambiar.',
  noRenameInto: 'Non se pode poñer un nome novo ao copiar nun arquivo.',
  linkIntoArchive: 'Non se poden crear ligazóns nun arquivo.',
  deleteNoTrash:
    'As entradas dun arquivo elimínanse definitivamente: un arquivo non ten papeleira.',
  unsafeHidden: (n: number) =>
    n === 1 ? '1 entrada insegura oculta' : `${n} entradas inseguras ocultas`,
  archiveBadge: (format: ArchiveFormat) =>
    format === 'sevenZ' || format === 'rar'
      ? `${ARCHIVE_TEXTS.formats[format]} · só lectura`
      : ARCHIVE_TEXTS.formats[format],
  encryptedBadge: 'cifrado',
  password: 'Contrasinal',
  passwordOptional: 'Contrasinal (se está cifrado)',
  packPassword: 'Contrasinal (opcional)',
  passwordRepeat: 'Repita o contrasinal',
  passwordTitle: 'Arquivo cifrado',
  passwordIntro: (path: string) => `«${path}» está cifrado. Introduza o seu contrasinal:`,
  passwordWrongBefore: 'O contrasinal non era correcto: ténteo de novo.',
  passwordKept: 'Consérvase na memoria ata que se peche a aplicación; nunca se garda.',
  open: 'Abrir',
  emptyPassword: 'Introduza o contrasinal.',
  passwordsDiffer: 'Os dous contrasinais non coinciden.',
  passwordTooLongRar: (n: number) => `Os contrasinais RAR teñen como máximo ${n} caracteres.`,
  passwordNeeded: (path: string) =>
    `«${path}» está cifrado: ténteo de novo para introducir o seu contrasinal.`,
  zipAesHint:
    'O ZIP con contrasinal usa AES-256: nin o Explorador de Windows nin a Utilidade de Arquivos de macOS o poden abrir (7-Zip, WinZip e Keka si).',
  sevenZHint: 'O 7z con contrasinal tamén cifra os nomes dos ficheiros.',
};
