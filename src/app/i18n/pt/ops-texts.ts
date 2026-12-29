import { num, type OPS_EN } from '../../features/ops/ops-texts';
import type { Danger } from '../../core/fs/fs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { count, dirs, entries, files } from './words';

const numFiles = (n: number) => `${num(n)} ${n === 1 ? 'ficheiro' : 'ficheiros'}`;
const numDirs = (n: number) => `${num(n)} ${n === 1 ? 'pasta' : 'pastas'}`;

export const ops: PartialTranslation<typeof OPS_EN> = {
  copy: 'Copiar',
  move: 'Mover',
  entries,
  counting: 'a contar…',
  counted: (f: number, d: number, size: string) => `${files(f)}, ${dirs(d)}, ${size}`,
  unreadable: (n: number) => ` (${count(n, 'ilegível', 'ilegíveis')})`,
  to: 'Para a pasta',
  suggestions: 'Sugestões',
  newName: 'Nome na pasta de destino',
  ifExists: 'Se um ficheiro já existir',
  conflictDefaults: {
    ask: 'Perguntar',
    overwrite: 'Substituir',
    skip: 'Ignorar',
    overwriteIfNewer: 'Substituir se for mais recente',
    rename: 'Manter ambos (novo nome)',
  },
  background: 'Executar em segundo plano (em paralelo com outras tarefas)',
  sameNames: (names: readonly string[]) =>
    `Itens de pastas diferentes têm o mesmo nome (${names.slice(0, 5).join(', ')}${names.length > 5 ? ', …' : ''}) – na pasta de destino, encontram-se.`,
  sameNamesOverwrite:
    'Com “Substituir”, um item posterior substitui um anterior com o mesmo nome sem perguntar.',
  cancel: 'Cancelar',
  ctrlEnter: 'Ctrl/⌘+Enter inicia · Esc cancela',
  targetIsFile: 'O destino é um ficheiro – escolha uma pasta.',
  sameFolder: 'A pasta de origem e a de destino são a mesma – escolha outra pasta ou um novo nome.',
  sameFolderMulti: 'A pasta de origem e a de destino são a mesma – escolha outra pasta.',
  emptyTarget: 'Introduza uma pasta de destino.',

  deleteTitle: 'Eliminar',
  deletePermanentTitle: 'Eliminar permanentemente',
  deleteTrashMessage: (n: number) => `Mover ${entries(n)} para o Lixo?`,
  deletePermanentMessage: (n: number, detail = '') =>
    `Eliminar permanentemente ${n === 1 ? '1 item' : `${num(n)} itens`}${detail ? ` (${detail})` : ''}? Esta ação não pode ser desfeita.`,
  filesAndSize: (f: number, size: string) => `${numFiles(f)}, ${size}`,
  sizeUnknown: 'desconhecido – não foi possível contar',
  noCountInArchive: 'não contado dentro de arquivos compactados',
  trashHint: (n: number) =>
    n === 1 ? 'Pode restaurá-lo a partir do Lixo.' : 'Pode restaurá-los a partir do Lixo.',
  moreEntries: (n: number) => `… e mais ${n}`,
  deleteSize: 'Tamanho',
  sizeAtLeast: (size: string) => `pelo menos ${size}`,
  countedSoFar: (n: number) =>
    `${count(n, 'item contado', 'itens contados')} até agora – a contagem continua, mas já pode eliminar`,
  filesAndDirs: (f: number, d: number) => `${numFiles(f)}, ${numDirs(d)}`,
  toTrash: 'Mover para o Lixo',
  deletePermanent: 'Eliminar permanentemente',

  dangerTitle: 'Atenção',
  danger: (d: Danger) =>
    d === 'root'
      ? 'raiz de uma unidade ou volume'
      : d === 'home'
        ? 'a sua pasta pessoal'
        : 'pasta do sistema',
  dangerConfirm: 'Sei o que estou a fazer – incluir estes caminhos',

  mkdirTitle: 'Criar pasta',
  mkdirLabel: 'Nome da pasta',
  mkdirHelp: 'a/b/c cria pastas umas dentro das outras.',
  mkdirConfirm: 'Criar',
  createFileTitle: 'Criar ficheiro',
  createFileLabel: 'Nome do ficheiro',
  createFileConfirm: 'Criar',
  renameTitle: 'Renomear',
  renameLabel: 'Novo nome',
  renameConfirm: 'Renomear',
  renameAnyway: 'Renomear mesmo assim',
  currentName: 'Nome atual',
  emptyName: 'Introduza um nome.',

  nothingSelected: 'Nada selecionado – marque itens ou coloque o cursor num deles.',
  noFolder: 'Este painel não mostra nenhuma pasta.',
  oneEntry: 'Para renomear é necessário exatamente um item.',
  finishedWithErrors: (title: string, n: number) =>
    `${title}: ${count(n, 'erro', 'erros')} – detalhes em Tarefas.`,
  failed: (title: string, message: string) => `${title} – falhou: ${message}`,
  otherPanel: 'Outro painel',
  thisPanel: 'Este painel',
  tabGroup: 'Separador',
  favouriteGroup: 'Favorito',
  recentGroup: 'Recente',
  link: 'Criar link',
  linkConfirm: 'Criar link',
  linkName: 'Nome do link',
  relative: 'Link relativo (continua válido se a origem e o link forem movidos em conjunto)',
  ifLinkExists: 'Se o nome já existir',
  linkExists: {
    fail: 'Comunicar um erro (nunca substituir)',
    keepBoth: 'Manter ambos (novo nome)',
  },
  linkFromArchive:
    'Não é possível criar links para itens dentro de um arquivo compactado – descompacte-os primeiro.',
};
