import type { SETTINGS_EN } from '../../features/settings/settings-texts';
import { localeFor, type PartialTranslation } from '../../core/i18n/i18n';

export const settings: PartialTranslation<typeof SETTINGS_EN> = {
  title: 'Preferències',
  search: 'Cerca a les preferències',
  searchPlaceholder: 'Cerca a les preferències…',
  categories: 'Categories',
  results: (n: number) => (n === 1 ? '1 preferència trobada' : `${n} preferències trobades`),
  noResults: 'No hi ha cap preferència que coincideixi.',
  resetSection: 'Restableix la secció',
  resetSectionOf: (name: string) => `Restableix la secció ${name}`,
  close: 'Tanca',
  changed: 'canviat',
  restart: 'S’aplica la pròxima vegada que s’iniciï.',
  newTabs: 'S’aplica a les pestanyes noves.',
  cat: {
    general: 'General',
    view: 'Visualització',
    behavior: 'Comportament',
    shell: 'Shell',
    palette: 'Paleta i índex',
    mcp: 'MCP (agents d’IA)',
    keyboard: 'Teclat',
    tools: 'Eines',
    customize: 'Botons i tipus de fitxer',
    data: 'Dades',
  },
  items: {
    'general.language': {
      label: 'Llengua',
      help: 'Llengua de la interfície d’usuari; les dates i els nombres la segueixen.',
      keywords: 'idioma llengua locale català deutsch english français español polski русский',
    },
    'general.startFolder': {
      label: 'En iniciar',
      help: 'Què mostren tots dos panells quan s’inicia l’aplicació.',
      keywords: 'inici carpeta sessió pestanyes personal',
    },
    'general.checkForUpdates': {
      label: 'Cerca actualitzacions automàticament',
      help: 'Un cop al dia envia una petició a GitHub (sense dades personals) i mostra un avís quan hi ha publicada una versió més nova.',
      keywords: 'actualització versió nova github internet xarxa',
    },
    'general.diskAccessHint': {
      label: 'Avís sobre l’accés complet al disc (macOS)',
      help: 'Mostra un avís mentre el macOS encara pregunta per separat per cada carpeta protegida. L’avís porta a l’interruptor de Configuració del Sistema.',
      keywords: 'accés total disc permís privacitat macos documents permetre pregunta',
    },
    'view.sizeFormat': {
      label: 'Mides dels fitxers',
      help: 'Binari (1 KB = 1024 bytes), decimal (1 kB = 1000 bytes) o bytes exactes.',
      keywords: 'mida bytes kb mb unitats',
    },
    'view.dateFormat': {
      label: 'Format de la data',
      help: 'Com en la vostra llengua, o any-mes-dia amb l’hora (com a la versió antiga).',
      keywords: 'data hora iso format',
    },
    'view.density': {
      label: 'Alçada de les files',
      help: 'Condensada 24 px, normal 30 px, espaiosa 34 px (com a la versió antiga).',
      keywords: 'densitat compacta condensada alçada files',
    },
    'view.sizeBars': {
      label: 'Barres de mida a la llista',
      help: 'Una barra suau darrere de cada mida, que creix des de la dreta: l’element més gran que es mostra omple la columna i els altres hi van en proporció. Les carpetes hi participen quan se’n coneix la mida.',
      keywords: 'mida barra barres gràfic proporció més gran columna',
    },
    'view.downloadRows': {
      label: 'Mostra les baixades com el fitxer que seran',
      help: 'Mentre «Baixa des d’URL» escriu un fitxer, la llista mostra una sola fila amb el nom futur i el progrés, en cursiva; no es pot marcar ni fer servir. Desactivat: la llista mostra els fitxers .part i .ytdl de yt-dlp tal com són.',
      keywords: 'baixada baixar url yt-dlp part ytdl progrés barra descàrrega',
    },
    'view.folderBrackets': {
      label: 'Carpetes entre claudàtors',
      help: 'Mostra les carpetes com a [Nom] (versió antiga).',
      keywords: 'carpeta claudàtors nom',
    },
    'view.hideExtension': {
      label: 'Noms sense extensió',
      help: 'L’extensió continua visible a la columna Ext.',
      keywords: 'extensió sufix nom',
    },
    'view.showHidden': {
      label: 'Mostra els fitxers ocults',
      help: 'Valor per defecte de les pestanyes noves; la drecera (Ctrl+H / ⌘⇧.) canvia la pestanya actual.',
      keywords: 'ocults amagats punt fitxers',
    },
    'view.menuBar': {
      label: 'Barra de menús',
      help: 'Windows i Linux; si està desactivada, la barra de menús apareix mentre la feu servir (Alt+M).',
      keywords: 'menú barra',
    },
    'view.dialogKeys': {
      label: 'Dreceres als botons dels diàlegs',
      help: 'Tecla: la drecera després de l’etiqueta (⌘D, Enter, Esc). Lletra subratllada: Alt (⌥ al Mac) + la lletra subratllada, triada de l’etiqueta en la llengua actual; Enter i Esc continuen funcionant, i els botons irreversibles conserven la tecla.',
      keywords: 'diàleg botó drecera tecla mnemònic subratllat alt',
    },
    'view.columns': {
      label: 'Columnes de la llista de fitxers',
      help: 'Quines columnes mostra la llista i en quin ordre, per als dos panells i totes les pestanyes. També: clic dret a la capçalera de les columnes, menú Visualitza → Columnes. Les amplades es guarden per pestanya.',
      keywords: 'columnes creació accés permisos atributs tipus ordre amagar mostrar',
    },
    'view.thumbnailSize': {
      label: 'Vista de miniatures: mida',
      help: 'Amplada d’una miniatura en píxels (64–320) a la vista de miniatures d’una pestanya (Visualitza → Miniatures).',
      keywords: 'miniatures mosaic mida imatges fotos previsualització vista mode',
    },
    'keyboard.layout': {
      label: 'Disposició del teclat',
      help: 'Etiquetes de les tecles al diàleg «Dreceres de teclat». Automàtica: es dedueix de les tecles que premeu. Si el teclat dibuixat té etiquetes incorrectes, trieu aquí la vostra disposició.',
      keywords: 'teclat disposició distribució qwerty qwertz tecles etiquetes',
    },
    'keyboard.showMap': {
      label: 'Mostra el teclat al diàleg de dreceres',
      help: 'Un teclat dibuixat damunt de la llista mostra què fa cada tecla. Cal una finestra de com a mínim 1000 × 700 píxels.',
      keywords: 'teclat dibuix mapa tecles dreceres',
    },
    'folderMenu.recentOrder': {
      label: 'Carpetes recents al menú de carpetes ▾',
      help: 'Per ordre alfabètic (les carpetes del mateix lloc queden juntes) o primer les més recents.',
      keywords: 'carpeta menú recents historial ordre ordenar',
    },
    'behavior.deleteToTrash': {
      label: 'En suprimir, mou a la paperera',
      help: 'Desactivat: Suprimeix (F8) suprimeix permanentment, sempre amb una pregunta.',
      keywords: 'suprimir esborrar eliminar paperera permanentment',
    },
    'behavior.confirmTrash': {
      label: 'Pregunta abans de moure a la paperera',
      help: 'La supressió permanent sempre pregunta.',
      keywords: 'confirmar pregunta suprimir esborrar paperera',
    },
    'behavior.doubleClick': {
      label: 'Doble clic en un fitxer',
      help: 'Les carpetes sempre s’obren.',
      keywords: 'doble clic ratolí obrir visualitzar',
    },
    'behavior.spaceCalcSize': {
      label: 'Espai calcula la mida de les carpetes',
      help: 'Marcar una carpeta amb Espai també en calcula la mida.',
      keywords: 'espai marcar carpeta mida',
    },
    'behavior.propertiesAutoCount': {
      label: 'Compta automàticament a Propietats',
      help: 'Les propietats d’una carpeta en compten de seguida els fitxers, les subcarpetes i la mida. Desactivat: només després de «Calcula».',
      keywords: 'propietats carpeta mida comptar fitxers subcarpetes calcular automàtic',
    },
    'behavior.rememberFolders': {
      label: 'Recorda el cursor i les marques de cada carpeta',
      help: 'Cada pestanya recorda el cursor, les marques i la posició de desplaçament de les seves 50 últimes carpetes, també després de reiniciar (folder-memory.json). Si es desactiva, s’oblida el que s’havia guardat.',
      keywords: 'recordar cursor marques selecció carpeta reiniciar memòria historial',
    },
    'behavior.clearMarksOnNavigate': {
      label: 'Esborra les marques en canviar de carpeta',
      help: 'En entrar en una carpeta (un nivell amunt o avall, enrere/endavant o un camí nou) es comença sense marques, també quan hi torneu. El cursor i la posició de desplaçament es continuen recordant; canviar de pestanya i reiniciar conserven les marques.',
      keywords: 'esborrar desmarcar marques selecció navegar carpeta amunt avall enrere',
    },
    'diskUsage.sizeMode': {
      label: 'Ús del disc: mides',
      help: '«Al disc» compta els blocs que ocupa un fitxer (els fitxers dispersos i els del núvol ocupen poc); la mida és la que indica el fitxer. S’aplica a les anàlisis noves.',
      keywords: 'ús disc espai ocupat lògica mida blocs',
    },
    'diskUsage.crossFilesystems': {
      label: 'Ús del disc: analitza altres unitats de dins',
      help: 'Desactivat: les unitats muntades dins de la carpeta analitzada es mostren, però no s’analitzen.',
      keywords: 'ús disc muntatge unitat volum xarxa sistema fitxers',
    },
    'diskUsage.chart': {
      label: 'Ús del disc: gràfic',
      help: 'Els anells mostren els nivells de carpetes; el mosaic mostra millor els fitxers grans que són molt endins.',
      keywords: 'ús disc gràfic anells mosaic treemap',
    },
    'watch.pollNetwork': {
      label: 'Vigila les unitats de xarxa amb consultes periòdiques',
      help: 'Les unitats de xarxa no avisen dels canvis; les consultes periòdiques les actualitzen cada pocs segons (més càrrega).',
      keywords: 'vigilar actualitzar xarxa nfs smb consulta periòdica',
    },
    'shell.enabled': {
      label: 'Barra del shell',
      help: 'La línia d’ordres de sobre dels botons (Shift+F11). Només executa el que escriviu i confirmeu amb Enter.',
      keywords: 'shell línia ordres comandes terminal consola cmd indicador',
    },
    'shell.loginPath': {
      label: 'Programes del shell d’inici de sessió',
      help: 'Llegeix el PATH i la llengua del vostre shell d’inici de sessió, perquè es trobin els programes de Homebrew, nvm, pnpm o cargo. «Amb .zshrc/.bashrc» també llegeix el fitxer d’inici interactiu, on moltes eines amplien el PATH; «Shell d’inici de sessió» només llegeix .zprofile/.bash_profile: llavors definiu-hi el PATH.',
      keywords: 'path homebrew brew entorn inici sessió perfil zshrc bashrc zprofile',
    },
    'shell.windowsShell': {
      label: 'Shell al Windows',
      help: 'cmd.exe com Total Commander, o PowerShell (pwsh si està instal·lat).',
      keywords: 'shell windows cmd powershell pwsh',
    },
    'terminal.enabled': {
      label: 'Terminal',
      help: 'El camp del terminal a la part inferior de la finestra (Mod+J): shells reals amb pestanyes. Només arriba a un shell el que hi escriviu. Una importació de preferències no canvia mai aquest interruptor.',
      keywords: 'terminal consola pty shell zsh bash powershell xterm',
    },
    'terminal.fontSize': {
      label: 'Mida de la lletra del terminal',
      help: 'En píxels.',
      keywords: 'terminal lletra tipografia mida',
    },
    'terminal.scrollback': {
      label: 'Línies d’historial del terminal',
      help: 'Quantes línies de sortida guarda un terminal per a desplaçar-se enrere i cercar.',
      keywords: 'terminal desplaçament historial línies memòria',
    },
    'download.ytDlpPath': {
      label: 'yt-dlp (Baixa des d’URL)',
      help: 'Camí complet del programa yt-dlp. Buit: se cerca al PATH del vostre shell d’inici de sessió i als llocs habituals (Homebrew …). L’aplicació no baixa ni actualitza mai yt-dlp.',
      keywords: 'baixar baixada url yt-dlp youtube vídeo àudio programa camí',
    },
    'download.ffmpegPath': {
      label: 'ffmpeg (Baixa des d’URL)',
      help: 'Camí complet d’ffmpeg (s’espera que ffprobe sigui al costat). Buit: se cerca. Cal per a baixar només l’àudio, per als contenidors mp4/mkv i per a incrustar.',
      keywords: 'baixar ffmpeg ffprobe combinar àudio mp3 programa camí',
    },
    'download.jsRuntimePath': {
      label: 'Entorn d’execució de JavaScript (Baixa des d’URL)',
      help: 'Camí complet de deno o node. Buit: se cerca (primer deno). YouTube en necessita un.',
      keywords: 'baixar deno node javascript entorn execució youtube programa camí',
    },
    'metadata.exiftoolPath': {
      label: 'Programa ExifTool',
      help: 'Camí complet del programa exiftool. Buit: se cerca al PATH del vostre shell d’inici de sessió i als llocs habituals (Homebrew …). Només es fa servir per a llegir metadades; l’aplicació no l’actualitza mai.',
      keywords: 'metadades exif exiftool foto música etiquetes programa camí',
    },
    'search.recent': {
      label: 'Cerques recents',
      help: 'Les 10 últimes cerques es conserven després de reiniciar.',
      keywords: 'cercar trobar historial recents',
    },
    'search.templates': {
      label: 'Plantilles de cerca pròpies',
      help: 'Plantilles desades al diàleg de cerca (fins a 50); allà en podeu suprimir d’individuals.',
      keywords: 'cercar trobar plantilla preajust pròpia',
    },
    'selectIf.templates': {
      label: 'Plantilles pròpies de «Marca si»',
      help: 'Plantilles desades al diàleg «Marca si…» (fins a 50); allà en podeu suprimir d’individuals.',
      keywords: 'marcar seleccionar si acompanyant plantilla preajust pròpia',
    },
    'dialogs.recent': {
      label: 'Últimes dades introduïdes als diàlegs d’eines',
      help: 'Marca si, Agrupa els fitxers, Neteja les carpetes, Crea diverses carpetes i Crea sumes de verificació s’obren amb els valors de l’última execució.',
      keywords: 'recordar últimes dades diàleg marcar agrupar netejar carpetes plantilla',
    },
    'palette.index': {
      label: 'Índex de noms per a la paleta',
      help: 'Noms, mides i dates dels elements de dins de les carpetes de cerca; es construeix en segon pla i es manté al dia, només a la memòria, mai al disc i sense el contingut dels fitxers. Desactivat: la paleta cerca directament a les carpetes (més lent).',
      keywords: 'paleta índex cercar trobar fitxers tot obertura ràpida',
    },
    'palette.roots': {
      label: 'Carpetes de cerca',
      help: 'Una carpeta per línia; buit = la carpeta personal. Les carpetes de servidor i d’arxiu només s’hi cerquen si són en aquesta llista (directament, sense indexar).',
      keywords: 'paleta índex arrels carpetes cercar on',
    },
    'palette.excludes': {
      label: 'Noms que s’ometen',
      help: 'Noms o patrons separats per «;»: aquests fitxers i carpetes no s’indexen ni s’hi cerca (p. ex. node_modules; .git; *.tmp).',
      keywords: 'paleta índex excloure ometre ignorar node_modules git',
    },
    'palette.maxMemoryMb': {
      label: 'Memòria de l’índex (MB)',
      help: 'Límit superior de l’índex a la memòria (uns 50 MB per milió d’elements). Quan és ple, la resta es cerca directament.',
      keywords: 'paleta índex memòria ram límit mida megabytes',
    },
    'palette.includeHidden': {
      label: 'Elements ocults a la paleta',
      help: 'Els fitxers que comencen amb un punt i les carpetes ocultes també s’indexen i es troben.',
      keywords: 'paleta ocults punt fitxers índex',
    },
    'palette.systemSearch': {
      label: 'Fes servir la cerca del sistema',
      help: 'També consulta Spotlight (macOS) o plocate/locate (Linux); cada resultat es comprova. No està disponible al Windows.',
      keywords: 'paleta spotlight mdfind locate plocate sistema cercar',
    },
    'palette.maxHits': {
      label: 'Resultats per consulta',
      help: 'Com a màxim aquest nombre de fitxers i carpetes per consulta (la memòria per consulta es manté petita).',
      keywords: 'paleta resultats límit nombre',
    },
    'mcp.enabled': {
      label: 'Permet que agents d’IA treballin amb aquesta aplicació (MCP)',
      help: 'Desactivat: no hi ha res a l’escolta. Activat: un client MCP d’aquest ordinador (Claude Desktop, Claude Code) pot veure els panells, cercar a les carpetes permeses i proposar operacions amb fitxers; es pregunta per cada client nou i no es canvia res sense la vostra confirmació en aquesta finestra.',
      keywords: 'mcp model context protocol ia agent claude assistent interfície sòcol',
    },
    'mcp.allowContent': {
      label: 'Permet el contingut dels fitxers',
      help: 'Els agents poden llegir fitxers de text (fins a 256 KiB cadascun) i cercar dins dels fitxers. Desactivat: només noms, mides i dates. Els fitxers que solen contenir credencials (.ssh, .env …) no es llegeixen mai.',
      keywords: 'mcp contingut llegir text privacitat',
    },
    'mcp.roots': {
      label: 'Carpetes que els agents poden veure',
      help: 'Una carpeta per línia; buit = la vostra carpeta personal. Tot el que és fora es rebutja, també a través d’un enllaç. Les carpetes d’aquesta aplicació (preferències, connexions) no són mai visibles.',
      keywords: 'mcp arrels carpetes àmbit permeses',
    },
    'mcp.clients': {
      label: 'Clients permesos sempre',
      help: 'Noms als quals heu respost «Permet sempre», un per línia. Suprimiu una línia per a retirar el permís: el client es desconnecta i es torna a preguntar.',
      keywords: 'mcp clients aparellament sempre revocar',
    },
    'imageOverview.tileSize': {
      label: 'Vista general d’imatges: mida de les miniatures',
      help: 'Amplada d’una miniatura en píxels (96–640); també amb el control lliscant, Mod+= / Mod+- i Mod+roda del ratolí.',
      keywords: 'vista general imatges miniatures mida fotos',
    },
    'imageOverview.sort': {
      label: 'Vista general d’imatges: ordre',
      help: 'Ordre de les imatges a la vista general d’imatges (Mod+Shift+I).',
      keywords: 'vista general imatges ordenar ordre fotos',
    },
    'imageOverview.tree': {
      label: 'Vista general d’imatges: arbre de carpetes',
      help: 'Mostra la carpeta i les seves subcarpetes a l’esquerra de les imatges.',
      keywords: 'vista general imatges arbre carpetes',
    },
    'imageOverview.treeWidth': {
      label: 'Vista general d’imatges: amplada de l’arbre',
      help: 'En píxels; també arrossegant-ne la vora.',
      keywords: 'vista general imatges arbre amplada',
    },
    'imageOverview.largeMode': {
      label: 'Vista general d’imatges: vista gran',
      help: 'On mostra una imatge el doble clic; F ho canvia mentre es mostra.',
      keywords: 'vista general imatges gran pantalla completa finestra',
    },
  },
  values: {
    auto: 'Automàtica',
    system: 'Sistema',
    session: 'Restaura les pestanyes',
    home: 'Carpeta personal',
    binary: 'Binari (KB)',
    decimal: 'Decimal (kB)',
    bytes: 'Bytes',
    locale: 'Format de la llengua',
    iso: 'aaaa-mm-dd hh:mm',
    condensed: 'Condensada',
    normal: 'Normal',
    spacious: 'Espaiosa',
    open: 'Obre amb l’aplicació per defecte',
    download: 'Baixa',
    view: 'Visualitza (F3)',
    cmd: 'cmd.exe',
    powershell: 'PowerShell',
    off: 'Desactivat',
    login: 'Shell d’inici de sessió (.zprofile)',
    loginInteractive: 'Shell d’inici de sessió amb .zshrc/.bashrc',
    allocated: 'Al disc',
    logical: 'Mida',
    sunburst: 'Anells',
    treemap: 'Mosaic',
    alpha: 'Alfabètic',
    recent: 'Primer els més recents',
    window: 'A la finestra',
    screen: 'Pantalla completa',
    name: 'Nom',
    date: 'Data',
    size: 'Mida',
    keycap: 'Tecla',
    underline: 'Lletra subratllada',
    type: 'Tipus',
  } as Readonly<Record<string, string>>,
  on: 'Activat',
  clearRecent: 'Esborra',
  shellIntro:
    'L’historial del shell es guarda a shell-history.json, a la carpeta de l’aplicació (100 ordres).',
  mcpIntro:
    'MCP permet que un agent d’IA treballi amb l’aplicació en marxa: veu el que vós veieu i fa propostes; vós confirmeu. No hi ha cap eina per al shell, per a obrir fitxers, per a contrasenyes ni per a connectar amb servidors.',
  mcpSetup:
    'Configureu el client amb l’ordre d’aquesta aplicació i l’argument --mcp (docs/mcp.md). Només s’hi poden connectar programes del vostre compte d’usuari en aquest ordinador.',
  mcpShowLog: 'Connexions i registre…',
  paletteIntro:
    'La paleta d’ordres (Mod+Shift+P) troba accions, carpetes i fitxers. L’índex només viu a la memòria i desapareix amb l’aplicació.',
  indexState: {
    off: 'L’índex està desactivat.',
    waiting: 'L’índex comença d’aquí a un moment.',
    building: 'S’està construint l’índex…',
    ready: 'L’índex està a punt.',
  } as Readonly<Record<string, string>>,
  indexInfo: (entries: number, mb: number, max: number, ms: number) =>
    `${entries.toLocaleString(localeFor('ca'))} ${entries === 1 ? 'element' : 'elements'}, ${mb} de ${max} MB, construït en ${(ms / 1000).toLocaleString(localeFor('ca'), { minimumFractionDigits: 1, maximumFractionDigits: 1 })} s`,
  indexFull: 'S’ha arribat al límit de memòria: no tots els elements són a l’índex.',
  indexProblems: (list: readonly string[]) =>
    `S’ha omès (no és una carpeta o un patró utilitzable): ${list.join(', ')}`,
  indexWakesDisks:
    'Construir l’índex llegeix totes les carpetes i desperta els discos en repòs. Sense l’índex, la paleta cerca directament i troba menys coses.',
  indexNotWatching: 'No es vigilen els canvis (hi ha massa carpetes): l’índex es renova cada hora.',
  rebuildIndex: 'Torna a construir',
  clearIndex: 'Elimina de la memòria',
  linesPlaceholder: 'Un per línia',
  clearShellHistory: 'Esborra l’historial del shell',
  shellHistoryCleared: 'S’ha esborrat l’historial del shell.',
  recentCount: (n: number) => (n === 1 ? '1 cerca recordada' : `${n} cerques recordades`),
  templateCount: (n: number) => (n === 1 ? '1 plantilla pròpia' : `${n} plantilles pròpies`),
  dialogCount: (n: number) => (n === 1 ? '1 diàleg recordat' : `${n} diàlegs recordats`),
  keyboardIntro: 'Dreceres per acció; els vostres canvis es guarden a keymap.json.',
  editShortcuts: 'Edita les dreceres…',
  resetShortcuts: 'Restableix totes les dreceres',
  overridden: (n: number) => (n === 1 ? '1 acció canviada' : `${n} accions canviades`),
  conflicts: (n: number) =>
    n === 0 ? 'Cap conflicte.' : n === 1 ? '1 conflicte:' : `${n} conflictes:`,
  toolsIntro:
    'Les eines externes es configuren a tools.json (sense shell, amb llistes d’arguments).',
  editTools: 'Configuració de les eines…',
  toolCount: (n: number) => (n === 1 ? '1 eina' : `${n} eines`),
  customizeIntro:
    'Els botons de la barra inferior (buttons.json) i els tipus de fitxer per a les icones i les marques (filetypes.json).',
  editButtons: 'Configuració dels botons…',
  editFileTypes: 'Tipus de fitxer…',
  editColumns: 'Columnes…',
  buttonSetsChanged: (n: number) =>
    n === 0
      ? 'Botons: els integrats.'
      : n === 1
        ? 'Botons: 1 conjunt canviat.'
        : `Botons: ${n} conjunts canviats.`,
  fileTypesInfo: (n: number, own: boolean) =>
    `Tipus de fitxer: ${n} ${n === 1 ? 'categoria' : 'categories'}${own ? ' (vostres)' : ' (integrades)'}.`,
  dataIntro:
    'Tota la configuració en un sol fitxer: preferències, dreceres, esquemes de colors, preajustos de canvi de nom, eines, botons i tipus de fitxer.',
  exportTo: 'Exporta a la carpeta',
  export: 'Exporta',
  exported: (path: string) => `S’ha exportat a ${path}`,
  importFrom: 'Importa el fitxer',
  import: 'Importa',
  importParts: 'Importa',
  parts: {
    settings: 'Preferències',
    keymap: 'Dreceres',
    themes: 'Esquemes de colors',
    renamePresets: 'Preajustos de canvi de nom',
    tools: 'Eines',
    buttons: 'Botons',
    fileTypes: 'Tipus de fitxer',
    starter: 'Menú d’inici',
    fileActions: 'Accions del doble clic',
    urlDownload: 'Preajustos de baixada',
    connections: 'Connexions amb servidors (sense contrasenyes)',
  },
  toolsWarning:
    'Les eines, els elements del menú d’inici i les accions del doble clic inicien programes: importeu-los només d’un fitxer de confiança.',
  imported: (parts: string) => `S’ha importat: ${parts}.`,
  importedNothing: 'No s’ha importat res.',
  skipped: (part: string) => `${part}: falta al fitxer o no és vàlid – s’ha omès.`,
  failed: (part: string, path: string) => `${part}: no s’ha pogut escriure (${path}).`,
  resetAll: 'Restableix totes les preferències',
  resetAllConfirm:
    'Voleu restablir els valors per defecte de totes les preferències? Les dreceres, els esquemes de colors i les eines es conserven.',
  resetAllTitle: 'Restableix les preferències',
  resetAllButton: 'Restableix',
  fileHint: 'Se suggereixen la carpeta del panell actiu i el fitxer sota el cursor.',
  warnings: {
    language_not_loaded: (name: string | null) =>
      `No s’ha pogut carregar ${name}: la llengua es queda com està. Recarregueu la pàgina o torneu a iniciar l’aplicació.`,
    broken: (path: string | null) =>
      path
        ? `El fitxer de preferències estava malmès; es fan servir els valors per defecte. El fitxer antic s’ha conservat com a ${path}.`
        : 'El fitxer de preferències estava malmès; es fan servir els valors per defecte i els canvis no es desen en aquesta sessió.',
    unreadable: (path: string | null) =>
      `No s’ha pogut llegir el fitxer de preferències (${path ?? 'settings.json'}); els canvis no es desen en aquesta sessió.`,
    newer_version: () =>
      'El fitxer de preferències és d’una versió més nova; es fa servir, però no se sobreescriu.',
    invalid_value: (key: string | null) =>
      `La preferència ${key ?? ''} tenia un valor no vàlid: es fa servir el valor per defecte.`,
    unknown_dropped: (key: string | null) =>
      `S’ha descartat la preferència desconeguda ${key ?? ''} (massa gran).`,
    not_saved: () => 'Les preferències no es desen en aquesta sessió.',
    other: (code: string) => `Preferències: ${code}`,
  },
  saveFailed: (msg: string) => `No s’han pogut desar les preferències: ${msg}`,
};
