import type { OS_EN } from '../../features/osintegration/os-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { count } from './words';

export const os: PartialTranslation<typeof OS_EN> = {
  drives: 'Unidades',
  readingDrives: 'A ler as unidades…',
  noDrives: '(nenhuma encontrada)',
  notReachable: 'inacessível',
  nothingSelected: 'Nada selecionado – marque itens ou coloque o cursor num deles.',
  noFolder: 'Este painel não mostra nenhuma pasta.',
  noEditTool: 'Não está configurada nenhuma ferramenta “edit” (tools.json).',
  copied: (n: number, what: 'names' | 'paths', json: boolean) =>
    `${
      what === 'names'
        ? count(n, 'nome copiado', 'nomes copiados')
        : count(n, 'caminho copiado', 'caminhos copiados')
    }${json ? ' como JSON' : ''}.`,
  pasteNoFiles:
    'A área de transferência não contém ficheiros – copie-os primeiro no gestor de ficheiros.',
  pasteGone: 'Os ficheiros na área de transferência não existem (ou já não existem).',
  pasteSameFolder: 'Os ficheiros na área de transferência já estão nesta pasta.',
  pasteMissing: (n: number) =>
    n === 1
      ? `${n} item na área de transferência não existe e foi deixado de fora.`
      : `${n} itens na área de transferência não existem e foram deixados de fora.`,
  toolStarted: (label: string, n: number) =>
    n === 1 ? `${label}: iniciado.` : `${label}: iniciado ${n} vezes.`,
  toolsHeading: 'Ferramentas',
  toolsPalette: 'Abrir com ferramenta',
  configTitle: 'Configuração das ferramentas',
  configIntro:
    'As ferramentas são configuradas num ficheiro JSON (programa + lista de argumentos, marcadores de posição {file}, {files}, {name}, {stem}, {ext}, {dir}, {targetDir} por argumento; nada passa por uma shell). As entradas no formato antigo do files-and-folders (cmd, para, $file, $dir) são convertidas ao carregar.',
  configFile: 'Ficheiro',
  configNoFile: '(pasta de configuração da aplicação não disponível)',
  openFile: 'Abrir tools.json',
  reload: 'Recarregar',
  close: 'Fechar',
  warnings: 'Problemas',
  perFile: (limit: number) => `um arranque por item, máx. ${limit}`,
  allFiles: (limit: number) => `todos os itens num só arranque, máx. ${limit}`,
  noFiles: 'não precisa de itens',
  reloaded: (n: number) => `${count(n, 'ferramenta carregada', 'ferramentas carregadas')}.`,
  freeOf: (free: string, total: string) => `${free} livres de ${total}`,
};
