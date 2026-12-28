import type { ArchiveFormat } from '../../core/fs/fs.models';
import { ARCHIVE_TEXTS, type ARCHIVE_EN } from '../../features/archive/archive-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { count, entries } from './words';

export const archive: PartialTranslation<typeof ARCHIVE_EN> = {
  packTitle: 'Compactar',
  unpackTitle: 'Descompactar',
  extractTitle: 'Extrair do arquivo compactado',
  entries,
  archives: (n: number) => count(n, 'arquivo compactado', 'arquivos compactados'),
  name: 'Nome do arquivo compactado',
  format: 'Formato',
  formats: {
    zip: 'ZIP',
    tar: 'TAR',
    tarGz: 'TAR.GZ',
    sevenZ: '7Z',
    rar: 'RAR',
  } as Readonly<Record<ArchiveFormat, string>>,
  level: 'Compressão',
  levelHint: (n: number) =>
    n === 0
      ? '0 (sem compressão)'
      : n === 1
        ? '1 (mais rápido)'
        : n === 9
          ? '9 (mais pequeno)'
          : `${n}`,
  to: 'Para a pasta',
  suggestions: 'Sugestões',
  intoSubfolder: (name: string) => `Para uma subpasta “${name}”`,
  intoSubfolderMany: 'Cada arquivo compactado para uma subpasta com o seu nome',
  ifExists: 'Se um ficheiro já existir',
  linksHint: 'Os links não são compactados (são comunicados).',
  unpackHint: 'Links e itens com nomes não seguros (.., caminhos absolutos) nunca são extraídos.',
  pack: 'Compactar',
  unpack: 'Descompactar',
  cancel: 'Cancelar',
  emptyName: 'Introduza um nome.',
  emptyTarget: 'Introduza uma pasta de destino.',
  targetIsFile: 'O destino é um ficheiro – escolha uma pasta.',
  noArchive:
    'Nenhum arquivo compactado selecionado – coloque o cursor num ficheiro .zip, .7z, .rar, .tar ou .tar.gz.',
  readOnly: 'Não é possível dentro de um arquivo compactado – extraia primeiro os itens (F5).',
  intoArchive:
    'Não é possível copiar para um arquivo compactado 7z ou RAR – só ZIP, TAR e TAR.GZ podem ser alterados.',
  readOnlyFormat:
    'Os arquivos compactados 7z e RAR só podem ser lidos – ZIP, TAR e TAR.GZ podem ser alterados.',
  noRenameInto: 'Não é possível dar um novo nome ao copiar para um arquivo compactado.',
  linkIntoArchive: 'Não é possível criar links num arquivo compactado.',
  deleteNoTrash:
    'Os itens de um arquivo compactado são removidos definitivamente – um arquivo compactado não tem Lixo.',
  unsafeHidden: (n: number) => count(n, 'item não seguro oculto', 'itens não seguros ocultos'),
  archiveBadge: (format: ArchiveFormat) =>
    format === 'sevenZ' || format === 'rar'
      ? `${ARCHIVE_TEXTS.formats[format]} · só de leitura`
      : ARCHIVE_TEXTS.formats[format],
  encryptedBadge: 'encriptado',
  password: 'Palavra-passe',
  passwordOptional: 'Palavra-passe (se estiver encriptado)',
  packPassword: 'Palavra-passe (opcional)',
  passwordRepeat: 'Repetir palavra-passe',
  passwordTitle: 'Arquivo compactado encriptado',
  passwordIntro: (path: string) => `“${path}” está encriptado. Introduza a palavra-passe:`,
  passwordWrongBefore: 'A palavra-passe não está certa – tente novamente.',
  passwordKept: 'Fica na memória até fechar a aplicação – nunca é guardada.',
  open: 'Abrir',
  emptyPassword: 'Introduza a palavra-passe.',
  passwordsDiffer: 'As duas palavras-passe são diferentes.',
  passwordTooLongRar: (n: number) => `As palavras-passe RAR têm no máximo ${n} caracteres.`,
  passwordNeeded: (path: string) =>
    `“${path}” está encriptado – tente novamente para introduzir a palavra-passe.`,
  zipAesHint:
    'Um ZIP com palavra-passe usa AES-256: o Explorador do Windows e o Utilitário de Arquivo do macOS não o conseguem abrir (7-Zip, WinZip e Keka conseguem).',
  sevenZHint: 'Um 7z com palavra-passe também encripta os nomes dos ficheiros.',
};
