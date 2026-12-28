import { localeFor, type PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { TEXTS_EN } from '../../features/workspace/texts';
import { count, dirs, files } from './words';

export const workspace: PartialTranslation<typeof TEXTS_EN> = {
  sideName: (side: 'left' | 'right') => (side === 'left' ? 'Painel esquerdo' : 'Painel direito'),
  pathLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Caminho, painel esquerdo' : 'Caminho, painel direito',
  tabsLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Separadores, painel esquerdo' : 'Separadores, painel direito',
  homeFolder: 'pasta pessoal',
  homeTitle: 'Pasta pessoal',
  favoriteAdd: 'Adicionar aos favoritos',
  favoriteRemove: 'Remover dos favoritos',
  newTab: 'Duplicar separador',
  closeTab: 'Fechar separador',
  tabMenu: {
    reload: 'Recarregar',
    close: 'Fechar separador',
    moveToOther: (side: 'left' | 'right') =>
      side === 'left'
        ? 'Mover separador para o painel direito'
        : 'Mover separador para o painel esquerdo',
    cloneToOther: (side: 'left' | 'right') =>
      side === 'left'
        ? 'Duplicar separador no painel direito'
        : 'Duplicar separador no painel esquerdo',
    moveLeft: 'Mover separador para a esquerda',
    moveRight: 'Mover separador para a direita',
    history: 'Histórico',
  },
  tabDrag: {
    label: (copy: boolean, title: string, side: 'left' | 'right', position: number) =>
      `${copy ? 'Copiar' : 'Mover'} separador ${title} → ${side === 'left' ? 'esquerda' : 'direita'}, posição ${position}`,
    noTarget: (title: string) => `Separador ${title} – sem destino aqui`,
    lastTab: (isMac: boolean) =>
      `O último separador de um lado fica – ${isMac ? '⌥' : 'Ctrl'}: copiá-lo`,
    full: 'Esse lado já tem o máximo de separadores',
    hint: (isMac: boolean) => `${isMac ? '⌥' : 'Ctrl'}: copiar · Esc: cancelar`,
  },
  splitter: 'Divisor dos painéis (duplo clique: 50 / 50)',
  dismiss: 'Dispensar',
  missing: {
    volume: (name: string) => `A unidade “${name}” não está ligada.`,
    network:
      'A pasta não foi encontrada na unidade de rede – pode estar apenas indisponível neste momento.',
    removeFavorite: 'Remover dos favoritos',
    goTo: (name: string) => `Ir para “${name}”`,
    retry: 'Tentar novamente',
  },
  sessionLoadFailed: 'Não foi possível carregar a sessão guardada.',
  sessionSaveFailed: 'Não foi possível guardar a sessão:',
  folderMemoryBroken: (bad: string | null) =>
    bad
      ? `A memória de pastas (folder-memory.json) era inválida e foi conservada como ${bad}; começa vazia.`
      : 'A memória de pastas (folder-memory.json) era inválida; começa vazia e não é guardada nesta sessão.',
  folderMemoryUnreadable:
    'Não foi possível ler a memória de pastas (folder-memory.json); não é guardada nesta sessão.',
  folderMemorySaveFailed: 'Não foi possível guardar a memória de pastas:',
  folderReplaced: (from: string, to: string) =>
    `A pasta já não existe: ${from} – em vez dela, é mostrada ${to}.`,
  comingIn: (prompt: string) => `Previsto no prompt ${prompt}`,
  loading: 'A carregar…',
  slowFolder: 'A pasta demora a responder…',
  cancelLoading: 'Cancelar',
  cancelHint: 'Esc',
  openCancelled: 'A abertura da pasta foi cancelada.',
  retry: 'Tentar novamente',
  refreshing: 'a atualizar…',
  cachedAt: (at: Date) =>
    `estado às ${at.toLocaleTimeString(localeFor('pt'), { hour: '2-digit', minute: '2-digit' })} · a verificar…`,
  cachedTitle: (at: Date) =>
    `Mostrado a partir da memória (${at.toLocaleString(localeFor('pt'))}) – a pasta está a ser lida novamente. Até lá, não é possível eliminar, mover nem renomear.`,
  cachedAnnounce: 'Mostrado a partir da memória, a verificar a pasta.',
  unchecked: 'a pasta ainda está a ser verificada – tente novamente dentro de momentos',
  unreadable: (n: number) => count(n, 'ilegível', 'ilegíveis'),
  notWatched: (reason: string | null) =>
    reason === 'network'
      ? 'sem atualização automática (unidade de rede)'
      : 'sem atualização automática',
  slowWatched: 'atualização automática por consulta periódica',
  watchHint: 'Recarregue com a ação Recarregar (Ctrl+R / ⌘R)',
  calculating: (n: number) =>
    n === 1 ? 'A calcular o tamanho da pasta…' : `A calcular o tamanho de ${n} pastas…`,
  hiddenMarked: (n: number) =>
    n === 1 ? `+${n} marcado, mas filtrado` : `+${n} marcados, mas filtrados`,
  removing: 'A ser removido…',
  arriving: {
    row: 'A ser descarregado – ainda não é um ficheiro',
    processing: 'Descarregado – a ser processado…',
    of: (done: string, total: string) => `${done} de ${total}`,
    sofar: (done: string) => `${done} até agora`,
  },
  runProgramTitle: 'Executar o programa?',
  runProgramMessage: 'Este ficheiro é um programa. Execute-o apenas se confiar nele.',
  runProgramConfirm: 'Executar',
  pathInput: 'Ir para o caminho',
  pathPlaceholder: 'Pasta ou ficheiro – um ficheiro é aberto (Shift+Enter: só ir até lá)',
  pathFieldHint:
    'Enter: ir para a pasta; o caminho de um ficheiro também abre o ficheiro como um duplo clique.\nShift+Enter: só ir até lá, nada é aberto.\nEsc: cancelar.',
  enterPathHint: (shortcut: string) =>
    (shortcut
      ? `Clique para introduzir um caminho (${shortcut})`
      : 'Clique para introduzir um caminho') + ' – o caminho de um ficheiro abre o ficheiro',
  folderMenu: 'Pastas: pessoal, unidades, separadores do outro painel, favoritos, recentes',
  showHidden: 'Mostrar ficheiros ocultos',
  filter: 'Filtro',
  filterPlaceholder: '*.txt -rascunho',
  quickSearch: {
    label: 'Pesquisa rápida',
    placeholder: 'Pesquisa rápida…',
    prevMatch: 'Ocorrência anterior (↑)',
    nextMatch: 'Ocorrência seguinte (↓)',
    toggleFilter: (isMac: boolean) =>
      isMac ? 'Filtrar a vista (Ctrl+S / ⌘S)' : 'Filtrar a vista (Ctrl+S)',
    close: 'Fechar a pesquisa rápida (Esc)',
    noMatch: 'Sem ocorrências',
    count: (current: number, total: number) => (current > 0 ? `${current} / ${total}` : `${total}`),
  },
  folderMenuFilter: 'Filtrar pastas…',
  folderMenuNoMatch: 'Sem ocorrências',
  menuHome: 'Pasta pessoal',
  menuOtherTabs: (side: 'left' | 'right') =>
    side === 'left' ? 'Separadores do painel esquerdo' : 'Separadores do painel direito',
  menuFavorites: 'Favoritos',
  menuRecent: 'Recentes',
  menuConnected: 'ligado',
  menuUnreachable: 'inacessível',
  menuEmpty: '(nenhum)',
  emptyFolder: 'Esta pasta está vazia.',
  noHits: '(Ainda) sem resultados.',
  marked: 'marcado, ',
  lossyName: 'O nome contém caracteres inválidos – a navegação ainda não é suportada',
  columns: {
    name: 'Nome',
    ext: 'Ext',
    size: 'Tamanho',
    modified: 'Modificação',
    folder: 'Pasta',
    path: 'Caminho',
    group: 'Grupo',
    created: 'Criação',
    accessed: 'Acesso',
    attrs: 'Atrib.',
    type: 'Tipo',
  },
  types: { folder: 'Pasta', link: 'Link', file: 'Ficheiro' },
  bytesTitle: (marked: number, total: number) =>
    `${formatCount(marked)} / ${formatCount(total)} bytes`,
  status: {
    in: 'em',
    files: (n: number) => files(n),
    folders: (n: number) => dirs(n),
  },
};
