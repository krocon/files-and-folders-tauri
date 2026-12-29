import type { SETTINGS_EN } from '../../features/settings/settings-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { count } from './words';

export const settings: PartialTranslation<typeof SETTINGS_EN> = {
  title: 'Definições',
  search: 'Procurar nas definições',
  searchPlaceholder: 'Procurar nas definições…',
  categories: 'Categorias',
  results: (n: number) => count(n, 'definição encontrada', 'definições encontradas'),
  noResults: 'Nenhuma definição corresponde.',
  resetSection: 'Repor secção',
  resetSectionOf: (name: string) => `Repor a secção ${name}`,
  close: 'Fechar',
  changed: 'alterada',
  restart: 'Aplica-se no próximo arranque.',
  newTabs: 'Aplica-se a novos separadores.',
  cat: {
    general: 'Geral',
    view: 'Vista',
    behavior: 'Comportamento',
    shell: 'Shell',
    palette: 'Paleta e índice',
    mcp: 'MCP (agentes de IA)',
    keyboard: 'Teclado',
    tools: 'Ferramentas',
    customize: 'Botões e tipos de ficheiro',
    data: 'Dados',
  },
  items: {
    'general.language': {
      label: 'Idioma',
      help: 'Idioma da interface; as datas e os números seguem-no.',
      keywords: 'locale língua idioma language deutsch english français español português',
    },
    'general.startFolder': {
      label: 'No arranque',
      help: 'O que ambos os painéis mostram quando a aplicação arranca.',
      keywords: 'início iniciar arranque pasta sessão separadores abas pessoal',
    },
    'general.checkForUpdates': {
      label: 'Procurar atualizações automaticamente',
      help: 'Uma vez por dia, envia um pedido ao GitHub (sem dados pessoais) e mostra um aviso quando é publicada uma versão mais recente.',
      keywords: 'atualização atualizar versão nova github internet rede update',
    },
    'general.diskAccessHint': {
      label: 'Aviso sobre o acesso completo ao disco (macOS)',
      help: 'Mostra um aviso enquanto o macOS ainda perguntar separadamente por cada pasta protegida. O aviso leva ao interruptor nas Definições do Sistema.',
      keywords:
        'acesso completo total disco permissão privacidade macos documentos permitir pergunta',
    },
    'view.sizeFormat': {
      label: 'Tamanhos dos ficheiros',
      help: 'Binário (1 KB = 1024 bytes), decimal (1 kB = 1000 bytes) ou bytes exatos.',
      keywords: 'tamanho bytes kb mb unidades arquivo',
    },
    'view.dateFormat': {
      label: 'Formato da data',
      help: 'Como no seu idioma, ou ano-mês-dia com hora (como na versão antiga).',
      keywords: 'data hora iso formato',
    },
    'view.density': {
      label: 'Altura das linhas',
      help: 'Condensada 24 px, normal 30 px, espaçosa 34 px (como na versão antiga).',
      keywords: 'densidade compacta condensada linha altura',
    },
    'view.sizeBars': {
      label: 'Barras de tamanho na lista',
      help: 'Uma barra suave por trás de cada tamanho, a crescer a partir da direita: o maior item mostrado preenche a coluna, os outros em proporção. As pastas participam assim que o seu tamanho for conhecido.',
      keywords: 'tamanho barra barras gráfico proporção maior coluna',
    },
    'view.downloadRows': {
      label: 'Mostrar os downloads como o ficheiro final',
      help: 'Enquanto “Descarregar de URLs” escreve um ficheiro, a lista mostra uma linha com o seu nome futuro e o progresso – em itálico, sem poder ser marcada nem usada. Desativado: a lista mostra os ficheiros .part e .ytdl do yt-dlp tal como são.',
      keywords: 'download descarregar baixar transferir url yt-dlp part ytdl progresso barra',
    },
    'view.folderBrackets': {
      label: 'Pastas entre parênteses retos',
      help: 'Mostra as pastas como [Nome] (versão antiga).',
      keywords: 'pasta parênteses colchetes nome',
    },
    'view.hideExtension': {
      label: 'Nomes sem extensão',
      help: 'A extensão continua visível na coluna Ext.',
      keywords: 'extensão sufixo nome',
    },
    'view.showHidden': {
      label: 'Mostrar ficheiros ocultos',
      help: 'Predefinição para novos separadores; a ação de mostrar/ocultar (Ctrl+H / ⌘⇧.) altera o separador atual.',
      keywords: 'ocultos escondidos ponto ficheiros arquivos',
    },
    'view.menuBar': {
      label: 'Barra de menus',
      help: 'Windows e Linux; sem ela, a barra de menus aparece enquanto a usa (Alt+M).',
      keywords: 'barra menus menu',
    },
    'view.dialogKeys': {
      label: 'Atalhos nos botões das caixas de diálogo',
      help: 'Tecla: o atalho depois do texto (⌘D, Enter, Esc). Letra sublinhada: Alt (⌥ no Mac) + a letra sublinhada, escolhida do texto no idioma atual; Enter e Esc continuam a funcionar, os botões irreversíveis mantêm a sua tecla.',
      keywords: 'diálogo botão atalho tecla mnemónica sublinhado alt',
    },
    'view.columns': {
      label: 'Colunas da lista de ficheiros',
      help: 'Que colunas a lista mostra e por que ordem, para ambos os painéis e todos os separadores. Também: clique direito no cabeçalho das colunas, menu Ver → Colunas. As larguras são guardadas por separador.',
      keywords: 'colunas criação acesso permissões atributos tipo ordem ocultar mostrar',
    },
    'view.thumbnailSize': {
      label: 'Vista de miniaturas: tamanho dos mosaicos',
      help: 'Largura de um mosaico em píxeis (64–320) na vista de miniaturas de um separador (Ver → Vista de miniaturas).',
      keywords: 'miniaturas mosaicos tamanho imagens fotos fotografias pré-visualização vista modo',
    },
    'keyboard.layout': {
      label: 'Disposição do teclado',
      help: 'Etiquetas das teclas na caixa de diálogo “Atalhos de teclado”. Automática: determinada pelas teclas que pressiona. Se o teclado desenhado tiver as etiquetas erradas, escolha aqui a sua disposição.',
      keywords: 'teclado disposição esquema qwerty qwertz teclas etiquetas',
    },
    'keyboard.showMap': {
      label: 'Mostrar o teclado na caixa de diálogo dos atalhos',
      help: 'Um teclado desenhado por cima da lista mostra o que faz cada tecla. Precisa de uma janela com, pelo menos, 1000 × 700 píxeis.',
      keywords: 'teclado desenho mapa teclas atalhos',
    },
    'folderMenu.recentOrder': {
      label: 'Pastas recentes no menu de pastas ▾',
      help: 'Por ordem alfabética (as pastas do mesmo local ficam juntas) ou as mais recentes primeiro.',
      keywords: 'pasta menu recentes histórico ordem ordenar',
    },
    'behavior.deleteToTrash': {
      label: 'Eliminar move para o Lixo',
      help: 'Desativado: Eliminar (F8) elimina permanentemente – sempre com uma pergunta.',
      keywords: 'eliminar apagar excluir lixo lixeira reciclagem permanentemente',
    },
    'behavior.confirmTrash': {
      label: 'Perguntar antes de mover para o Lixo',
      help: 'Eliminar permanentemente pergunta sempre.',
      keywords: 'confirmar pergunta eliminar apagar excluir lixo lixeira reciclagem',
    },
    'behavior.doubleClick': {
      label: 'Duplo clique num ficheiro',
      help: 'As pastas abrem sempre.',
      keywords: 'duplo clique rato mouse abrir ver',
    },
    'behavior.spaceCalcSize': {
      label: 'Espaço calcula o tamanho das pastas',
      help: 'Marcar uma pasta com Espaço também calcula o seu tamanho.',
      keywords: 'espaço marcar pasta tamanho',
    },
    'behavior.propertiesAutoCount': {
      label: 'Contar automaticamente nas Propriedades',
      help: 'As propriedades de uma pasta contam de imediato os seus ficheiros, subpastas e tamanho. Desativado: só depois de “Calcular”.',
      keywords: 'propriedades pasta tamanho contar ficheiros subpastas calcular automático',
    },
    'behavior.rememberFolders': {
      label: 'Memorizar cursor e marcações por pasta',
      help: 'Cada separador memoriza o cursor, as marcações e a posição de deslocamento das suas últimas 50 pastas, também entre arranques (folder-memory.json). Desativar esta opção esquece o que foi guardado.',
      keywords: 'memorizar lembrar cursor marcações seleção pasta arranque memória histórico',
    },
    'behavior.clearMarksOnNavigate': {
      label: 'Limpar as marcações ao mudar de pasta',
      help: 'Entrar numa pasta – um nível acima ou abaixo, voltar/avançar ou um novo caminho – começa sem marcações, também quando regressa. O cursor e a posição de deslocamento continuam a ser memorizados; mudar de separador e reiniciar mantêm as marcações.',
      keywords: 'limpar desmarcar marcações seleção navegar pasta acima abaixo voltar',
    },
    'diskUsage.sizeMode': {
      label: 'Uso do disco: tamanhos',
      help: 'No disco conta os blocos que um ficheiro ocupa (os ficheiros esparsos e na nuvem ocupam pouco); o tamanho é o que o ficheiro indica. Aplica-se a novas análises.',
      keywords: 'uso disco espaço ocupado lógico tamanho blocos',
    },
    'diskUsage.crossFilesystems': {
      label: 'Uso do disco: analisar outras unidades contidas',
      help: 'Desativado: as unidades montadas dentro da pasta analisada são mostradas, mas não analisadas.',
      keywords: 'uso disco montar unidade volume rede sistema ficheiros',
    },
    'diskUsage.chart': {
      label: 'Uso do disco: gráfico',
      help: 'Os anéis mostram os níveis de pastas; os mosaicos mostram melhor os ficheiros grandes em níveis profundos.',
      keywords: 'uso disco gráfico sunburst treemap anéis mosaicos',
    },
    'watch.pollNetwork': {
      label: 'Vigiar unidades de rede por consulta periódica',
      help: 'As unidades de rede não enviam eventos de alteração; a consulta periódica atualiza-as a cada poucos segundos (mais carga).',
      keywords: 'vigiar monitorizar atualizar rede nfs smb polling',
    },
    'shell.enabled': {
      label: 'Barra da shell',
      help: 'A linha de comandos acima dos botões (Shift+F11). Só executa o que escrever e confirmar com Enter.',
      keywords: 'shell linha comandos terminal consola console cmd prompt',
    },
    'shell.loginPath': {
      label: 'Programas da shell de login',
      help: 'Lê o PATH e o idioma da sua shell de login, para que os programas do Homebrew, nvm, pnpm ou cargo sejam encontrados. “Com .zshrc/.bashrc” também lê o ficheiro de arranque interativo, onde muitas ferramentas ampliam o PATH; “Shell de login” lê apenas .zprofile/.bash_profile – nesse caso, defina aí o PATH.',
      keywords: 'path homebrew brew ambiente login perfil zshrc bashrc zprofile',
    },
    'shell.windowsShell': {
      label: 'Shell no Windows',
      help: 'cmd.exe como no Total Commander, ou PowerShell (pwsh, se estiver instalado).',
      keywords: 'windows cmd powershell pwsh',
    },
    'terminal.enabled': {
      label: 'Terminal',
      help: 'O campo do terminal na parte inferior da janela (Mod+J): shells reais com separadores. Só o que escrever aí chega a uma shell. Importar definições nunca altera este interruptor.',
      keywords: 'terminal consola console pty shell zsh bash powershell xterm',
    },
    'terminal.fontSize': {
      label: 'Tamanho da letra do terminal',
      help: 'Em píxeis.',
      keywords: 'terminal letra fonte tamanho',
    },
    'terminal.scrollback': {
      label: 'Linhas de histórico do terminal',
      help: 'Quantas linhas de saída um terminal guarda para recuar e procurar.',
      keywords: 'terminal deslocar histórico linhas memória',
    },
    'download.ytDlpPath': {
      label: 'yt-dlp (Descarregar de URLs)',
      help: 'Caminho completo do programa yt-dlp. Vazio: é procurado no PATH da sua shell de login e nos locais habituais (Homebrew …). A aplicação nunca descarrega nem atualiza o yt-dlp.',
      keywords: 'download descarregar baixar url yt-dlp youtube vídeo áudio programa caminho',
    },
    'download.ffmpegPath': {
      label: 'ffmpeg (Descarregar de URLs)',
      help: 'Caminho completo do ffmpeg (espera-se o ffprobe ao lado). Vazio: é procurado. Necessário para só áudio, contentores mp4/mkv e incorporação.',
      keywords: 'download descarregar baixar ffmpeg ffprobe juntar áudio mp3 programa caminho',
    },
    'download.jsRuntimePath': {
      label: 'Ambiente JavaScript (Descarregar de URLs)',
      help: 'Caminho completo do deno ou do node. Vazio: é procurado (primeiro o deno). O YouTube precisa de um.',
      keywords: 'download descarregar deno node javascript runtime youtube programa caminho',
    },
    'metadata.exiftoolPath': {
      label: 'Programa ExifTool',
      help: 'Caminho completo do programa exiftool. Vazio: é procurado no PATH da sua shell de login e nos locais habituais (Homebrew …). Usado apenas para ler metadados; a aplicação nunca o atualiza.',
      keywords: 'metadados exif exiftool foto fotografia música etiquetas programa caminho',
    },
    'search.recent': {
      label: 'Pesquisas recentes',
      help: 'As últimas 10 pesquisas são conservadas entre arranques.',
      keywords: 'pesquisar procurar buscar histórico recentes',
    },
    'search.templates': {
      label: 'Modelos de pesquisa próprios',
      help: 'Modelos guardados na caixa de diálogo de pesquisa (até 50); elimine-os aí individualmente.',
      keywords: 'pesquisar procurar buscar modelo próprio',
    },
    'selectIf.templates': {
      label: 'Modelos próprios de “Marcar se”',
      help: 'Modelos guardados na caixa de diálogo “Marcar se…” (até 50); elimine-os aí individualmente.',
      keywords: 'marcar selecionar se condição associado sidecar modelo próprio',
    },
    'dialogs.recent': {
      label: 'Últimos valores das caixas de diálogo',
      help: 'Marcar se, Agrupar ficheiros, Limpar pastas, Criar várias pastas e Criar somas de verificação abrem com os valores da última execução.',
      keywords:
        'memorizar lembrar últimos valores diálogo marcar se agrupar limpar pastas criar modelo',
    },
    'palette.index': {
      label: 'Índice de nomes para a paleta',
      help: 'Nomes, tamanhos e datas dos itens dentro das pastas de pesquisa, criado em segundo plano e mantido atualizado – só na memória, nunca no disco, sem conteúdo de ficheiros. Desativado: a paleta procura diretamente nas pastas (mais lento).',
      keywords:
        'paleta índice pesquisar procurar buscar ficheiros arquivos everything abrir rápido',
    },
    'palette.roots': {
      label: 'Pastas de pesquisa',
      help: 'Uma pasta por linha; vazio = a pasta pessoal. As pastas de servidores e de arquivos compactados só são pesquisadas quando constam aqui (diretamente, sem índice).',
      keywords: 'paleta índice raízes pastas pesquisar onde',
    },
    'palette.excludes': {
      label: 'Nomes ignorados',
      help: 'Nomes ou padrões separados por “;” – estes ficheiros e pastas não são indexados nem pesquisados (p. ex. node_modules; .git; *.tmp).',
      keywords: 'paleta índice excluir saltar ignorar node_modules git',
    },
    'palette.maxMemoryMb': {
      label: 'Memória do índice (MB)',
      help: 'Limite superior do índice na memória (cerca de 50 MB por milhão de itens). Quando fica cheio, o resto é pesquisado diretamente.',
      keywords: 'paleta índice memória ram limite tamanho megabytes',
    },
    'palette.includeHidden': {
      label: 'Itens ocultos na paleta',
      help: 'Os ficheiros começados por ponto e as pastas ocultas também são indexados e encontrados.',
      keywords: 'paleta ocultos ponto ficheiros arquivos índice',
    },
    'palette.systemSearch': {
      label: 'Usar a pesquisa do sistema',
      help: 'Consulta também o Spotlight (macOS) ou o plocate/locate (Linux); cada resultado é verificado. Não disponível no Windows.',
      keywords: 'paleta spotlight mdfind locate plocate sistema pesquisa busca',
    },
    'palette.maxHits': {
      label: 'Resultados por consulta',
      help: 'No máximo este número de ficheiros e pastas por consulta (a memória por consulta mantém-se reduzida).',
      keywords: 'paleta resultados limite número',
    },
    'mcp.enabled': {
      label: 'Permitir que agentes de IA trabalhem com esta aplicação (MCP)',
      help: 'Desativado: nada está à escuta. Ativado: um cliente MCP neste computador (Claude Desktop, Claude Code) pode ver os painéis, procurar nas pastas permitidas e propor operações com ficheiros – é-lhe perguntado por cada novo cliente, e nada é alterado sem a sua confirmação nesta janela.',
      keywords: 'mcp model context protocol ia ai agente claude assistente interface socket',
    },
    'mcp.allowContent': {
      label: 'Permitir o conteúdo dos ficheiros',
      help: 'Os agentes podem ler ficheiros de texto (até 256 KiB cada) e procurar dentro dos ficheiros. Desativado: só nomes, tamanhos e datas. Os ficheiros que costumam conter credenciais (.ssh, .env …) nunca são lidos.',
      keywords: 'mcp conteúdo ler texto privacidade',
    },
    'mcp.roots': {
      label: 'Pastas que os agentes podem ver',
      help: 'Uma pasta por linha; vazio = a sua pasta pessoal. Tudo o que está fora é recusado – também através de um link. As pastas desta aplicação (definições, ligações) nunca são visíveis.',
      keywords: 'mcp raízes pastas âmbito permitidas',
    },
    'mcp.clients': {
      label: 'Clientes sempre permitidos',
      help: 'Nomes a que respondeu com “Permitir sempre”, um por linha. Apague uma linha para retirar a permissão: o cliente é desligado e a pergunta sobre ele volta a aparecer.',
      keywords: 'mcp clientes emparelhar sempre revogar',
    },
    'imageOverview.tileSize': {
      label: 'Vista geral de imagens: tamanho dos mosaicos',
      help: 'Largura de um mosaico em píxeis (96–640); também com o controlo deslizante, Mod+= / Mod+- e Mod+roda do rato.',
      keywords: 'vista geral imagens miniaturas mosaicos tamanho fotos fotografias',
    },
    'imageOverview.sort': {
      label: 'Vista geral de imagens: ordem',
      help: 'Ordem das imagens na vista geral de imagens (Mod+Shift+I).',
      keywords: 'vista geral imagens ordenar ordem fotos',
    },
    'imageOverview.tree': {
      label: 'Vista geral de imagens: árvore de pastas',
      help: 'Mostra a pasta e as suas subpastas à esquerda das imagens.',
      keywords: 'vista geral imagens árvore pastas',
    },
    'imageOverview.treeWidth': {
      label: 'Vista geral de imagens: largura da árvore',
      help: 'Em píxeis; também arrastando a sua margem.',
      keywords: 'vista geral imagens árvore largura',
    },
    'imageOverview.largeMode': {
      label: 'Vista geral de imagens: vista grande',
      help: 'Onde um duplo clique mostra uma imagem; F alterna enquanto ela é mostrada.',
      keywords: 'vista geral imagens grande ecrã tela inteiro janela',
    },
  },
  values: {
    auto: 'Automática',
    system: 'Sistema',
    session: 'Restaurar os separadores',
    home: 'Pasta pessoal',
    binary: 'Binário (KB)',
    decimal: 'Decimal (kB)',
    bytes: 'Bytes',
    locale: 'Formato do idioma',
    iso: 'aaaa-mm-dd hh:mm',
    condensed: 'Condensada',
    normal: 'Normal',
    spacious: 'Espaçosa',
    open: 'Abrir com a aplicação predefinida',
    download: 'Descarregar',
    view: 'Ver (F3)',
    cmd: 'cmd.exe',
    powershell: 'PowerShell',
    off: 'Desativado',
    login: 'Shell de login (.zprofile)',
    loginInteractive: 'Shell de login com .zshrc/.bashrc',
    allocated: 'No disco',
    logical: 'Tamanho',
    sunburst: 'Anéis',
    treemap: 'Mosaicos',
    alpha: 'Alfabética',
    recent: 'Mais recentes primeiro',
    window: 'Na janela',
    screen: 'Ecrã inteiro',
    name: 'Nome',
    date: 'Data',
    size: 'Tamanho',
    keycap: 'Tecla',
    underline: 'Letra sublinhada',
    type: 'Tipo',
  } as Readonly<Record<string, string>>,
  on: 'Ativado',
  clearRecent: 'Limpar',
  shellIntro:
    'O histórico da shell é guardado em shell-history.json na pasta da aplicação (100 comandos).',
  mcpIntro:
    'O MCP permite que um agente de IA trabalhe com a aplicação em execução: vê o que você vê e propõe; você confirma. Não há nenhuma ferramenta para a shell, para abrir ficheiros, para palavras-passe nem para ligar a servidores.',
  mcpSetup:
    'Configure o cliente com o comando desta aplicação e o argumento --mcp (docs/mcp.md). Só os programas da sua conta de utilizador neste computador se podem ligar.',
  mcpShowLog: 'Ligações e registo…',
  paletteIntro:
    'A Paleta de comandos (Mod+Shift+P) encontra ações, pastas e ficheiros. O índice existe apenas na memória e desaparece ao fechar a aplicação.',
  indexState: {
    off: 'O índice está desativado.',
    waiting: 'O índice começa dentro de momentos.',
    building: 'O índice está a ser criado…',
    ready: 'O índice está pronto.',
  } as Readonly<Record<string, string>>,
  indexInfo: (entries: number, mb: number, max: number, ms: number) =>
    `${entries.toLocaleString()} ${entries === 1 ? 'item' : 'itens'}, ${mb} de ${max} MB, criado em ${(ms / 1000).toFixed(1)} s`,
  indexFull: 'Limite de memória atingido: nem todos os itens estão no índice.',
  indexProblems: (list: readonly string[]) =>
    `Deixado de fora (não é uma pasta ou um padrão utilizável): ${list.join(', ')}`,
  indexWakesDisks:
    'Criar o índice lê todas as pastas e desperta os discos em repouso. Sem ele, a paleta procura diretamente nas pastas e encontra menos.',
  indexNotWatching:
    'As alterações não são vigiadas (demasiadas pastas) – o índice é renovado de hora a hora.',
  rebuildIndex: 'Criar novamente',
  clearIndex: 'Remover da memória',
  linesPlaceholder: 'Um por linha',
  clearShellHistory: 'Limpar o histórico da shell',
  shellHistoryCleared: 'O histórico da shell foi limpo.',
  recentCount: (n: number) => count(n, 'pesquisa memorizada', 'pesquisas memorizadas'),
  templateCount: (n: number) => count(n, 'modelo próprio', 'modelos próprios'),
  dialogCount: (n: number) =>
    count(n, 'caixa de diálogo memorizada', 'caixas de diálogo memorizadas'),
  keyboardIntro: 'Atalhos por ação; as suas alterações ficam em keymap.json.',
  editShortcuts: 'Editar atalhos…',
  resetShortcuts: 'Repor todos os atalhos',
  overridden: (n: number) => count(n, 'ação alterada', 'ações alteradas'),
  conflicts: (n: number) => (n === 0 ? 'Sem conflitos.' : `${count(n, 'conflito', 'conflitos')}:`),
  toolsIntro:
    'As ferramentas externas são configuradas em tools.json (sem shell, listas de argumentos).',
  editTools: 'Configuração das ferramentas…',
  toolCount: (n: number) => count(n, 'ferramenta', 'ferramentas'),
  customizeIntro:
    'Os botões da barra inferior (buttons.json) e os tipos de ficheiro para ícones e marcação (filetypes.json).',
  editButtons: 'Configuração dos botões…',
  editFileTypes: 'Tipos de ficheiro…',
  editColumns: 'Colunas…',
  buttonSetsChanged: (n: number) =>
    n === 0
      ? 'Botões: predefinidos.'
      : `Botões: ${count(n, 'conjunto alterado', 'conjuntos alterados')}.`,
  fileTypesInfo: (n: number, own: boolean) =>
    `Tipos de ficheiro: ${count(n, 'categoria', 'categorias')}${own ? ' (próprias)' : ' (predefinidas)'}.`,
  dataIntro:
    'Toda a configuração num só ficheiro: definições, atalhos, esquemas de cores, modelos de renomeação, ferramentas, botões, tipos de ficheiro.',
  exportTo: 'Exportar para a pasta',
  export: 'Exportar',
  exported: (path: string) => `Exportado para ${path}`,
  importFrom: 'Importar ficheiro',
  import: 'Importar',
  importParts: 'Importar',
  parts: {
    settings: 'Definições',
    keymap: 'Atalhos',
    themes: 'Esquemas de cores',
    renamePresets: 'Modelos de renomeação',
    tools: 'Ferramentas',
    buttons: 'Botões',
    fileTypes: 'Tipos de ficheiro',
    starter: 'Menu Iniciar',
    fileActions: 'Ações de duplo clique',
    urlDownload: 'Modelos de download',
    connections: 'Ligações a servidores (sem palavras-passe)',
  },
  toolsWarning:
    'As ferramentas, as entradas do menu Iniciar e as ações de duplo clique iniciam programas – importe-as apenas de um ficheiro em que confie.',
  imported: (parts: string) => `Importado: ${parts}.`,
  importedNothing: 'Nada foi importado.',
  skipped: (part: string) => `${part}: em falta ou inválido no ficheiro – ignorado.`,
  failed: (part: string, path: string) => `${part}: não foi possível escrever (${path}).`,
  resetAll: 'Repor todas as definições',
  resetAllConfirm:
    'Repor todas as definições para os valores predefinidos? Os atalhos, os esquemas de cores e as ferramentas mantêm-se.',
  resetAllTitle: 'Repor definições',
  resetAllButton: 'Repor',
  fileHint: 'São sugeridos a pasta do painel ativo e o ficheiro sob o cursor.',
  warnings: {
    language_not_loaded: (name: string | null) =>
      `Não foi possível carregar ${name} – o idioma fica como está. Recarregue a página ou inicie novamente a aplicação.`,
    broken: (path: string | null) =>
      path
        ? `O ficheiro de definições estava danificado; são usadas as predefinições. O ficheiro antigo foi conservado como ${path}.`
        : 'O ficheiro de definições estava danificado; são usadas as predefinições e as alterações não são guardadas nesta sessão.',
    unreadable: (path: string | null) =>
      `Não foi possível ler o ficheiro de definições (${path ?? 'settings.json'}); as alterações não são guardadas nesta sessão.`,
    newer_version: () =>
      'O ficheiro de definições vem de uma versão mais recente; é usado, mas não é substituído.',
    invalid_value: (key: string | null) =>
      `A definição ${key ?? ''} tinha um valor inválido – é usado o valor predefinido.`,
    unknown_dropped: (key: string | null) =>
      `A definição desconhecida ${key ?? ''} foi descartada (demasiado grande).`,
    not_saved: () => 'As definições não são guardadas nesta sessão.',
    other: (code: string) => `Definições: ${code}`,
  },
  saveFailed: (msg: string) => `Não foi possível guardar as definições: ${msg}`,
};
