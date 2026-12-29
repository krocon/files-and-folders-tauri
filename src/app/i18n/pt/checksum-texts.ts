import type { CS_EN } from '../../features/checksum/checksum-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { count, entries, files } from './words';

export const checksum: PartialTranslation<typeof CS_EN> = {
  title: (n: number) => `Criar somas de verificação – ${entries(n)}`,
  algo: 'Algoritmo',
  output: 'Escrever',
  outputList: 'Um ficheiro de somas de verificação para todos',
  outputPerFile: 'Um ficheiro de soma de verificação ao lado de cada ficheiro',
  name: 'Nome do ficheiro',
  inFolder: 'Em',
  exists: 'O ficheiro já existe – substituí-lo',
  perFileHelp: 'Os ficheiros de somas de verificação existentes são mantidos.',
  foldersHelp: 'As pastas são incluídas com todos os seus ficheiros; os links são ignorados.',
  cancel: 'Cancelar',
  create: 'Criar',
  close: 'Fechar',
  noFolder: 'Este lado não mostra nenhuma pasta',
  nothingSelected: 'Nada selecionado',
  noFile: 'O cursor não está num ficheiro',
  noChecksumFile:
    'O cursor não está num ficheiro de somas de verificação (.md5, .sha1, .sha256, .sha512, *SUMS)',
  written: (n: number, file: string) => `Somas de verificação de ${files(n)} escritas em ${file}`,
  writtenPerFile: (n: number, skipped: number) =>
    count(
      n,
      'ficheiro de soma de verificação escrito',
      'ficheiros de somas de verificação escritos',
    ) + (skipped > 0 ? `, ${count(skipped, 'mantido', 'mantidos')}` : ''),
  copied: (algo: string, name: string) => `${algo} de ${name} copiado`,
  failed: (reason: string) => `Falha nas somas de verificação: ${reason}`,
  resultTitle: (name: string) => `Somas de verificação de ${name}`,
  resultOk: (n: number) => `${files(n)} OK`,
  resultAllOk: (n: number) => `Tudo certo: ${files(n)} OK.`,
  resultProblems: (n: number) => count(n, 'problema', 'problemas'),
  moreProblems: (n: number) => `… e mais ${n} (${n === 1 ? 'não listado' : 'não listados'})`,
  colName: 'Nome',
  colStatus: 'Estado',
  status: {
    mismatch: 'alterado',
    missing: 'em falta',
    unreadable: 'ilegível',
    invalid: 'não é uma linha de soma de verificação',
    refused: 'fora da pasta – não foi lido',
  },
  markChanged: 'Marcar ficheiros alterados',
  marked: (n: number) => count(n, 'ficheiro marcado', 'ficheiros marcados'),
  cancelled: 'A verificação das somas de verificação foi cancelada',
};
