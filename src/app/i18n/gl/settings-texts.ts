import type { SETTINGS_EN } from '../../features/settings/settings-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const settings: PartialTranslation<typeof SETTINGS_EN> = {
  title: 'Axustes',
  search: 'Buscar nos axustes',
  searchPlaceholder: 'Buscar nos axustes…',
  categories: 'Categorías',
  results: (n: number) => (n === 1 ? 'Atopouse 1 axuste' : `Atopáronse ${n} axustes`),
  noResults: 'Ningún axuste coincide.',
  resetSection: 'Restablecer a sección',
  resetSectionOf: (name: string) => `Restablecer a sección ${name}`,
  close: 'Pechar',
  changed: 'cambiado',
  restart: 'Aplícase no próximo inicio.',
  newTabs: 'Aplícase ás lapelas novas.',
  cat: {
    general: 'Xeral',
    view: 'Vista',
    behavior: 'Comportamento',
    shell: 'Shell',
    palette: 'Paleta e índice',
    mcp: 'MCP (axentes de IA)',
    keyboard: 'Teclado',
    tools: 'Ferramentas',
    customize: 'Botóns e tipos de ficheiro',
    data: 'Datos',
  },
  items: {
    'general.language': {
      label: 'Lingua',
      help: 'Lingua da interface; as datas e os números séguena.',
      keywords: 'idioma locale galego deutsch english français español polski русский',
    },
    'general.startFolder': {
      label: 'Ao iniciar',
      help: 'O que mostran os dous paneis cando se inicia a aplicación.',
      keywords: 'inicio comezo cartafol sesión lapelas persoal',
    },
    'general.checkForUpdates': {
      label: 'Buscar actualizacións automaticamente',
      help: 'Unha vez ao día envía unha petición a GitHub (sen datos persoais) e mostra un aviso cando se publica unha versión máis nova.',
      keywords: 'actualizar actualización versión nova github internet rede',
    },
    'general.diskAccessHint': {
      label: 'Aviso do acceso total ao disco (macOS)',
      help: 'Mostra un aviso mentres macOS siga preguntando por separado por cada cartafol protexido. O aviso leva ao interruptor dos Axustes do Sistema.',
      keywords: 'acceso total disco permiso privacidade macos documentos permitir pregunta',
    },
    'view.sizeFormat': {
      label: 'Tamaños dos ficheiros',
      help: 'Binario (1 KB = 1024 bytes), decimal (1 kB = 1000 bytes) ou bytes exactos.',
      keywords: 'tamaño bytes kb mb unidades',
    },
    'view.dateFormat': {
      label: 'Formato da data',
      help: 'Como na súa lingua, ou ano-mes-día coa hora (como na versión antiga).',
      keywords: 'data hora iso formato',
    },
    'view.density': {
      label: 'Altura das filas',
      help: 'Condensada 24 px, normal 30 px, ampla 34 px (como na versión antiga).',
      keywords: 'densidade compacta condensada fila altura',
    },
    'view.sizeBars': {
      label: 'Barras de tamaño na lista',
      help: 'Unha barra suave detrás de cada tamaño, que medra desde a dereita: a entrada máis grande das mostradas enche a columna e as outras van en proporción. Os cartafoles participan cando se coñece o seu tamaño.',
      keywords: 'tamaño barra barras gráfica proporción maior columna',
    },
    'view.downloadRows': {
      label: 'Mostrar as descargas como o ficheiro que van ser',
      help: 'Mentres «Descargar desde URL» escribe un ficheiro, a lista mostra unha fila co seu futuro nome e o progreso, en cursiva; non se pode marcar nin usar. Desactivado: a lista mostra os ficheiros .part e .ytdl de yt-dlp tal como son.',
      keywords: 'descarga url yt-dlp part ytdl progreso barra chegada provisional',
    },
    'view.folderBrackets': {
      label: 'Cartafoles entre corchetes',
      help: 'Mostra os cartafoles como [Nome] (versión antiga).',
      keywords: 'cartafol corchetes nome',
    },
    'view.hideExtension': {
      label: 'Nomes sen extensión',
      help: 'A extensión segue visible na columna Ext.',
      keywords: 'extensión sufixo nome',
    },
    'view.showHidden': {
      label: 'Mostrar os ficheiros ocultos',
      help: 'Valor predeterminado para as lapelas novas; o interruptor (Ctrl+H / ⌘⇧.) cambia a lapela actual.',
      keywords: 'ocultos ficheiros punto',
    },
    'view.menuBar': {
      label: 'Barra de menús',
      help: 'Windows e Linux; sen ela, a barra de menús aparece mentres a usa (Alt+M).',
      keywords: 'menú barra',
    },
    'view.dialogKeys': {
      label: 'Atallos nos botóns dos diálogos',
      help: 'Tecla: o atallo despois do texto (⌘D, Enter, Esc). Letra subliñada: Alt (⌥ no Mac) + a letra subliñada, escollida do texto na lingua actual; Enter e Esc seguen funcionando e os botóns irreversibles conservan a súa tecla.',
      keywords: 'diálogo botón atallo tecla mnemotécnico subliñar alt',
    },
    'view.columns': {
      label: 'Columnas da lista de ficheiros',
      help: 'Que columnas mostra a lista e en que orde, para os dous paneis e todas as lapelas. Tamén: clic dereito na cabeceira das columnas, menú Ver → Columnas. Os anchos gárdanse por lapela.',
      keywords: 'columnas creación acceso permisos atributos tipo orde ocultar mostrar',
    },
    'view.thumbnailSize': {
      label: 'Vista de miniaturas: tamaño',
      help: 'Largura dunha miniatura en píxeles (64–320) na vista de miniaturas dunha lapela (Ver → Miniaturas).',
      keywords: 'miniaturas mosaico tamaño imaxes fotos vista previa modo',
    },
    'keyboard.layout': {
      label: 'Disposición do teclado',
      help: 'Etiquetas das teclas no diálogo «Atallos de teclado». Automática: dedúcese das teclas que vostede preme. Se o teclado debuxado ten etiquetas incorrectas, escolla aquí a súa disposición.',
      keywords: 'teclado disposición distribución qwerty qwertz teclas etiquetas',
    },
    'keyboard.showMap': {
      label: 'Mostrar o teclado no diálogo de atallos',
      help: 'Un teclado debuxado enriba da lista mostra o que fai cada tecla. Precisa unha xanela de polo menos 1000 × 700 píxeles.',
      keywords: 'teclado debuxo mapa teclas atallos',
    },
    'folderMenu.recentOrder': {
      label: 'Cartafoles recentes no menú de cartafoles ▾',
      help: 'Por orde alfabética (os cartafoles do mesmo lugar quedan xuntos) ou primeiro o máis recente.',
      keywords: 'cartafol menú recentes historial orde ordenar',
    },
    'behavior.deleteToTrash': {
      label: 'Eliminar move á papeleira',
      help: 'Desactivado: Eliminar (F8) elimina definitivamente, sempre cunha pregunta.',
      keywords: 'eliminar borrar papeleira reciclaxe lixo definitivamente',
    },
    'behavior.confirmTrash': {
      label: 'Preguntar antes de mover á papeleira',
      help: 'Ao eliminar definitivamente pregúntase sempre.',
      keywords: 'confirmar pregunta eliminar borrar papeleira',
    },
    'behavior.doubleClick': {
      label: 'Dobre clic nun ficheiro',
      help: 'Os cartafoles ábrense sempre.',
      keywords: 'dobre clic rato abrir ver',
    },
    'behavior.spaceCalcSize': {
      label: 'Espazo calcula o tamaño dos cartafoles',
      help: 'Ao marcar un cartafol con Espazo calcúlase tamén o seu tamaño.',
      keywords: 'espazo marcar cartafol tamaño',
    },
    'behavior.propertiesAutoCount': {
      label: 'Contar automaticamente en Propiedades',
      help: 'As propiedades dun cartafol contan de inmediato os seus ficheiros, os subcartafoles e o tamaño. Desactivado: só despois de «Calcular».',
      keywords: 'propiedades cartafol tamaño contar ficheiros subcartafoles calcular automático',
    },
    'behavior.rememberFolders': {
      label: 'Lembrar o cursor e as marcas por cartafol',
      help: 'Cada lapela lembra o cursor, as marcas e a posición de desprazamento dos seus últimos 50 cartafoles, tamén despois de reiniciar (folder-memory.json). Ao desactivalo esquécese o que se gardou.',
      keywords: 'lembrar cursor marcas selección cartafol reiniciar memoria historial',
    },
    'behavior.clearMarksOnNavigate': {
      label: 'Quitar as marcas ao cambiar de cartafol',
      help: 'Ao entrar nun cartafol (un nivel arriba ou abaixo, atrás/adiante ou unha ruta nova) comézase sen marcas, tamén ao volver. O cursor e a posición de desprazamento séguense lembrando; ao cambiar de lapela e ao reiniciar consérvanse as marcas.',
      keywords: 'quitar desmarcar marcas selección navegar cartafol arriba abaixo atrás',
    },
    'diskUsage.sizeMode': {
      label: 'Uso do disco: tamaños',
      help: 'No disco conta os bloques que ocupa un ficheiro (os ficheiros dispersos e os da nube ocupan pouco); o tamaño é o que indica o ficheiro. Aplícase ás análises novas.',
      keywords: 'uso disco espazo ocupado lóxico tamaño bloques',
    },
    'diskUsage.crossFilesystems': {
      label: 'Uso do disco: analizar outras unidades de dentro',
      help: 'Desactivado: as unidades montadas dentro do cartafol analizado móstranse pero non se analizan.',
      keywords: 'uso disco montar unidade volume rede sistema de ficheiros',
    },
    'diskUsage.chart': {
      label: 'Uso do disco: gráfica',
      help: 'Os aneis mostran os niveis de cartafoles; o mosaico é o que mellor mostra os ficheiros grandes moi ao fondo.',
      keywords: 'uso disco gráfica sunburst treemap aneis mosaico',
    },
    'watch.pollNetwork': {
      label: 'Vixiar as unidades de rede con consultas periódicas',
      help: 'As unidades de rede non avisan dos cambios; as consultas periódicas actualízanas cada poucos segundos (máis carga).',
      keywords: 'vixiar actualizar rede nfs smb consulta periódica',
    },
    'shell.enabled': {
      label: 'Barra do shell',
      help: 'A liña de ordes enriba dos botóns (Shift+F11). Só executa o que vostede escribe e confirma con Enter.',
      keywords: 'shell orde liña terminal consola cmd indicador',
    },
    'shell.loginPath': {
      label: 'Programas do shell de inicio de sesión',
      help: 'Le o PATH e a lingua do seu shell de inicio de sesión para que se atopen os programas de Homebrew, nvm, pnpm ou cargo. «Con .zshrc/.bashrc» le tamén o ficheiro de inicio interactivo, onde moitas ferramentas amplían o PATH; «Shell de inicio de sesión» só le .zprofile/.bash_profile: nese caso defina alí o PATH.',
      keywords: 'path homebrew brew contorno inicio sesión perfil zshrc bashrc zprofile',
    },
    'shell.windowsShell': {
      label: 'Shell en Windows',
      help: 'cmd.exe como en Total Commander, ou PowerShell (pwsh se está instalado).',
      keywords: 'windows cmd powershell pwsh',
    },
    'terminal.enabled': {
      label: 'Terminal',
      help: 'O campo do terminal na parte inferior da xanela (Mod+J): shells de verdade con lapelas. Só chega a un shell o que vostede escribe alí. Unha importación de axustes nunca cambia este interruptor.',
      keywords: 'terminal consola pty shell zsh bash powershell xterm',
    },
    'terminal.fontSize': {
      label: 'Tamaño da letra do terminal',
      help: 'En píxeles.',
      keywords: 'terminal letra fonte tamaño',
    },
    'terminal.scrollback': {
      label: 'Liñas de historial do terminal',
      help: 'Cantas liñas de saída conserva un terminal para desprazarse cara atrás e buscar.',
      keywords: 'terminal desprazamento historial liñas memoria',
    },
    'download.ytDlpPath': {
      label: 'yt-dlp (Descargar desde URL)',
      help: 'Ruta completa do programa yt-dlp. Baleiro: búscase no PATH do seu shell de inicio de sesión e nos lugares habituais (Homebrew …). A aplicación nunca descarga nin actualiza yt-dlp.',
      keywords: 'descarga url yt-dlp youtube vídeo audio programa ruta',
    },
    'download.ffmpegPath': {
      label: 'ffmpeg (Descargar desde URL)',
      help: 'Ruta completa de ffmpeg (ffprobe debe estar a carón). Baleiro: búscase. Precísase para só audio, os contedores mp4/mkv e a incorporación.',
      keywords: 'descarga ffmpeg ffprobe unir audio mp3 programa ruta',
    },
    'download.jsRuntimePath': {
      label: 'Contorno de JavaScript (Descargar desde URL)',
      help: 'Ruta completa de deno ou node. Baleiro: búscase (primeiro deno). YouTube precisa un.',
      keywords: 'descarga deno node javascript contorno youtube programa ruta',
    },
    'metadata.exiftoolPath': {
      label: 'Programa ExifTool',
      help: 'Ruta completa do programa exiftool. Baleiro: búscase no PATH do seu shell de inicio de sesión e nos lugares habituais (Homebrew …). Só se usa para ler metadatos; a aplicación nunca o actualiza.',
      keywords: 'metadatos exif exiftool foto música etiquetas programa ruta',
    },
    'search.recent': {
      label: 'Buscas recentes',
      help: 'As últimas 10 buscas consérvanse ao reiniciar.',
      keywords: 'buscar busca historial recentes',
    },
    'search.templates': {
      label: 'Modelos de busca propios',
      help: 'Modelos gardados no diálogo de busca (ata 50); alí pode eliminalos un por un.',
      keywords: 'buscar busca modelo preaxuste propio',
    },
    'selectIf.templates': {
      label: 'Modelos propios de «Marcar se»',
      help: 'Modelos gardados no diálogo «Marcar se…» (ata 50); alí pode eliminalos un por un.',
      keywords: 'marcar se seleccionar asociado modelo preaxuste propio',
    },
    'dialogs.recent': {
      label: 'Últimas entradas dos diálogos das ferramentas',
      help: 'Marcar se, Agrupar ficheiros, Limpar cartafoles, Crear varios cartafoles e Crear sumas de verificación ábrense cos valores da última vez.',
      keywords: 'lembrar últimos valores diálogo marcar se agrupar limpar cartafoles crear modelo',
    },
    'palette.index': {
      label: 'Índice de nomes para a paleta',
      help: 'Nomes, tamaños e datas das entradas dos cartafoles de busca, creado en segundo plano e mantido ao día; só na memoria, nunca no disco e sen contidos de ficheiros. Desactivado: a paleta busca directamente nos cartafoles (máis lento).',
      keywords: 'paleta índice buscar atopar ficheiros todo abrir rápido',
    },
    'palette.roots': {
      label: 'Cartafoles de busca',
      help: 'Un cartafol por liña; baleiro = o cartafol persoal. Nos cartafoles de servidores e de arquivos comprimidos só se busca se están nesta lista (directamente, sen índice).',
      keywords: 'paleta índice raíces cartafoles buscar onde',
    },
    'palette.excludes': {
      label: 'Nomes omitidos',
      help: 'Nomes ou patróns separados por «;»: eses ficheiros e cartafoles non se indexan nin se busca neles (p. ex. node_modules; .git; *.tmp).',
      keywords: 'paleta índice excluír omitir ignorar node_modules git',
    },
    'palette.maxMemoryMb': {
      label: 'Memoria do índice (MB)',
      help: 'Límite superior do índice na memoria (uns 50 MB por millón de entradas). Cando está cheo, o resto búscase directamente.',
      keywords: 'paleta índice memoria ram límite tamaño megabytes',
    },
    'palette.includeHidden': {
      label: 'Entradas ocultas na paleta',
      help: 'Os ficheiros que comezan por punto e os cartafoles ocultos tamén se indexan e se atopan.',
      keywords: 'paleta ocultos punto ficheiros índice',
    },
    'palette.systemSearch': {
      label: 'Usar a busca do sistema',
      help: 'Pregunta tamén a Spotlight (macOS) ou plocate/locate (Linux); compróbase cada resultado. Non dispoñible en Windows.',
      keywords: 'paleta spotlight mdfind locate plocate sistema busca',
    },
    'palette.maxHits': {
      label: 'Resultados por consulta',
      help: 'Como máximo este número de ficheiros e cartafoles por consulta (a memoria por consulta segue sendo pequena).',
      keywords: 'paleta resultados límite número',
    },
    'mcp.enabled': {
      label: 'Permitir que axentes de IA traballen con esta aplicación (MCP)',
      help: 'Desactivado: nada escoita. Activado: un cliente MCP deste computador (Claude Desktop, Claude Code) pode ver os paneis, buscar nos cartafoles permitidos e propoñer operacións con ficheiros; pregúntase por cada cliente novo e non se cambia nada sen a súa confirmación nesta xanela.',
      keywords: 'mcp model context protocol ia axente claude asistente interface socket',
    },
    'mcp.allowContent': {
      label: 'Permitir os contidos dos ficheiros',
      help: 'Os axentes poden ler ficheiros de texto (ata 256 KiB cada un) e buscar dentro dos ficheiros. Desactivado: só nomes, tamaños e datas. Os ficheiros que adoitan conter credenciais (.ssh, .env …) non se len nunca.',
      keywords: 'mcp contido ler texto privacidade',
    },
    'mcp.roots': {
      label: 'Cartafoles que poden ver os axentes',
      help: 'Un cartafol por liña; baleiro = o seu cartafol persoal. Todo o de fóra rexéitase, tamén a través dunha ligazón. Os cartafoles desta aplicación (axustes, conexións) non son visibles nunca.',
      keywords: 'mcp raíces cartafoles alcance permitidos',
    },
    'mcp.clients': {
      label: 'Clientes que están sempre permitidos',
      help: 'Nomes aos que respondeu «Permitir sempre», un por liña. Elimine unha liña para retirar o permiso: o cliente desconéctase e vólvese preguntar por el.',
      keywords: 'mcp clientes emparellar sempre revogar',
    },
    'imageOverview.tileSize': {
      label: 'Vista xeral de imaxes: tamaño das miniaturas',
      help: 'Largura dunha miniatura en píxeles (96–640); tamén co control deslizante, Mod+= / Mod+- e Mod+roda do rato.',
      keywords: 'vista xeral imaxes miniaturas mosaico tamaño fotos',
    },
    'imageOverview.sort': {
      label: 'Vista xeral de imaxes: orde',
      help: 'Orde das imaxes na vista xeral de imaxes (Mod+Shift+I).',
      keywords: 'vista xeral imaxes ordenar orde fotos',
    },
    'imageOverview.tree': {
      label: 'Vista xeral de imaxes: árbore de cartafoles',
      help: 'Mostra o cartafol e os seus subcartafoles á esquerda das imaxes.',
      keywords: 'vista xeral imaxes árbore cartafoles',
    },
    'imageOverview.treeWidth': {
      label: 'Vista xeral de imaxes: largura da árbore',
      help: 'En píxeles; tamén arrastrando o seu bordo.',
      keywords: 'vista xeral imaxes árbore largura ancho',
    },
    'imageOverview.largeMode': {
      label: 'Vista xeral de imaxes: vista grande',
      help: 'Onde mostra unha imaxe o dobre clic; F cambia mentres se mostra.',
      keywords: 'vista xeral imaxes grande pantalla completa xanela',
    },
  },
  values: {
    auto: 'Automática',
    system: 'Sistema',
    session: 'Restaurar as lapelas',
    home: 'Cartafol persoal',
    binary: 'Binario (KB)',
    decimal: 'Decimal (kB)',
    bytes: 'Bytes',
    locale: 'Formato da lingua',
    iso: 'aaaa-mm-dd hh:mm',
    condensed: 'Condensada',
    normal: 'Normal',
    spacious: 'Ampla',
    open: 'Abrir coa aplicación predeterminada',
    download: 'Descargar',
    view: 'Ver (F3)',
    cmd: 'cmd.exe',
    powershell: 'PowerShell',
    off: 'Desactivado',
    login: 'Shell de inicio de sesión (.zprofile)',
    loginInteractive: 'Shell de inicio de sesión con .zshrc/.bashrc',
    allocated: 'No disco',
    logical: 'Tamaño',
    sunburst: 'Aneis',
    treemap: 'Mosaico',
    alpha: 'Alfabética',
    recent: 'Primeiro o máis recente',
    window: 'Na xanela',
    screen: 'Pantalla completa',
    name: 'Nome',
    date: 'Data',
    size: 'Tamaño',
    keycap: 'Tecla',
    underline: 'Letra subliñada',
    type: 'Tipo',
  } as Readonly<Record<string, string>>,
  on: 'Activado',
  clearRecent: 'Limpar',
  shellIntro:
    'O historial do shell gárdase en shell-history.json, no cartafol da aplicación (100 ordes).',
  mcpIntro:
    'MCP permite que un axente de IA traballe coa aplicación en marcha: ve o que ve vostede e propón; vostede confirma. Non hai ningunha ferramenta para o shell, para abrir ficheiros, para contrasinais nin para conectar a servidores.',
  mcpSetup:
    'Configure o cliente coa orde desta aplicación e o argumento --mcp (docs/mcp.md). Só se poden conectar programas da súa conta de usuario neste computador.',
  mcpShowLog: 'Conexións e rexistro…',
  paletteIntro:
    'A paleta de ordes (Mod+Shift+P) atopa accións, cartafoles e ficheiros. O índice só existe na memoria e desaparece coa aplicación.',
  indexState: {
    off: 'O índice está desactivado.',
    waiting: 'O índice comeza nun momento.',
    building: 'Estase a crear o índice…',
    ready: 'O índice está listo.',
  } as Readonly<Record<string, string>>,
  indexInfo: (entries: number, mb: number, max: number, ms: number) =>
    `${entries.toLocaleString()} ${entries === 1 ? 'entrada' : 'entradas'}, ${mb} de ${max} MB, creado en ${(ms / 1000).toFixed(1)} s`,
  indexFull: 'Alcanzouse o límite de memoria: non todas as entradas están no índice.',
  indexProblems: (list: readonly string[]) =>
    `Non se tivo en conta (non é un cartafol ou patrón utilizable): ${list.join(', ')}`,
  indexWakesDisks:
    'Ao crear o índice lense todos os cartafoles e espértanse os discos en repouso. Sen el, a paleta busca directamente e atopa menos.',
  indexNotWatching: 'Non se vixían os cambios (cartafoles de máis): o índice renóvase cada hora.',
  rebuildIndex: 'Crear de novo',
  clearIndex: 'Retirar da memoria',
  linesPlaceholder: 'Un por liña',
  clearShellHistory: 'Limpar o historial do shell',
  shellHistoryCleared: 'Limpouse o historial do shell.',
  recentCount: (n: number) => (n === 1 ? '1 busca lembrada' : `${n} buscas lembradas`),
  templateCount: (n: number) => (n === 1 ? '1 modelo propio' : `${n} modelos propios`),
  dialogCount: (n: number) => (n === 1 ? '1 diálogo lembrado' : `${n} diálogos lembrados`),
  keyboardIntro: 'Atallos por acción; os seus cambios gárdanse en keymap.json.',
  editShortcuts: 'Editar os atallos…',
  resetShortcuts: 'Restablecer todos os atallos',
  overridden: (n: number) => (n === 1 ? '1 acción cambiada' : `${n} accións cambiadas`),
  conflicts: (n: number) =>
    n === 0 ? 'Sen conflitos.' : n === 1 ? '1 conflito:' : `${n} conflitos:`,
  toolsIntro:
    'As ferramentas externas configúranse en tools.json (sen shell, con listas de argumentos).',
  editTools: 'Configuración das ferramentas…',
  toolCount: (n: number) => (n === 1 ? '1 ferramenta' : `${n} ferramentas`),
  customizeIntro:
    'Os botóns da barra inferior (buttons.json) e os tipos de ficheiro para as iconas e para marcar (filetypes.json).',
  editButtons: 'Configuración dos botóns…',
  editFileTypes: 'Tipos de ficheiro…',
  editColumns: 'Columnas…',
  buttonSetsChanged: (n: number) =>
    n === 0
      ? 'Botóns: os integrados.'
      : n === 1
        ? 'Botóns: 1 conxunto cambiado.'
        : `Botóns: ${n} conxuntos cambiados.`,
  fileTypesInfo: (n: number, own: boolean) =>
    `Tipos de ficheiro: ${n} ${n === 1 ? 'categoría' : 'categorías'}${own ? ' (propias)' : ' (integradas)'}.`,
  dataIntro:
    'Todos os axustes nun ficheiro: axustes, atallos, esquemas de cores, preaxustes de renomeamento, ferramentas, botóns, tipos de ficheiro.',
  exportTo: 'Exportar ao cartafol',
  export: 'Exportar',
  exported: (path: string) => `Exportouse a ${path}`,
  importFrom: 'Importar o ficheiro',
  import: 'Importar',
  importParts: 'Importar',
  parts: {
    settings: 'Axustes',
    keymap: 'Atallos',
    themes: 'Esquemas de cores',
    renamePresets: 'Preaxustes de renomeamento',
    tools: 'Ferramentas',
    buttons: 'Botóns',
    fileTypes: 'Tipos de ficheiro',
    starter: 'Menú de inicio',
    fileActions: 'Accións do dobre clic',
    urlDownload: 'Preaxustes de descarga',
    connections: 'Conexións a servidores (sen contrasinais)',
  },
  toolsWarning:
    'As ferramentas, as entradas do menú de inicio e as accións do dobre clic inician programas: impórteas só dun ficheiro no que confíe.',
  imported: (parts: string) => `Importado: ${parts}.`,
  importedNothing: 'Non se importou nada.',
  skipped: (part: string) => `${part}: falta no ficheiro ou non é válido – omitiuse.`,
  failed: (part: string, path: string) => `${part}: non se puido escribir (${path}).`,
  resetAll: 'Restablecer todos os axustes',
  resetAllConfirm:
    'Restablecer todos os axustes aos valores predeterminados? Os atallos, os esquemas de cores e as ferramentas quedan como están.',
  resetAllTitle: 'Restablecer os axustes',
  resetAllButton: 'Restablecer',
  fileHint: 'Propóñense o cartafol do panel activo e o ficheiro no cursor.',
  warnings: {
    language_not_loaded: (name: string | null) =>
      `Non se puido cargar ${name}: a lingua queda como está. Recargue a páxina ou inicie de novo a aplicación.`,
    broken: (path: string | null) =>
      path
        ? `O ficheiro de axustes estaba danado; úsanse os valores predeterminados. O ficheiro antigo conservouse como ${path}.`
        : 'O ficheiro de axustes estaba danado; úsanse os valores predeterminados e os cambios non se gardan nesta sesión.',
    unreadable: (path: string | null) =>
      `Non se puido ler o ficheiro de axustes (${path ?? 'settings.json'}); os cambios non se gardan nesta sesión.`,
    newer_version: () =>
      'O ficheiro de axustes é dunha versión máis nova; úsase pero non se sobrescribe.',
    invalid_value: (key: string | null) =>
      `O axuste ${key ?? ''} tiña un valor non válido: úsase o predeterminado.`,
    unknown_dropped: (key: string | null) =>
      `Descartouse o axuste descoñecido ${key ?? ''} (grande de máis).`,
    not_saved: () => 'Os axustes non se gardan nesta sesión.',
    other: (code: string) => `Axustes: ${code}`,
  },
  saveFailed: (msg: string) => `Non se puideron gardar os axustes: ${msg}`,
};
