import type { SETTINGS_EN } from '../../features/settings/settings-texts';
import { localeFor, type PartialTranslation } from '../../core/i18n/i18n';

export const settings: PartialTranslation<typeof SETTINGS_EN> = {
  title: 'Impostazioni',
  search: 'Cerca nelle impostazioni',
  searchPlaceholder: 'Cerca nelle impostazioni…',
  categories: 'Categorie',
  results: (n: number) => (n === 1 ? '1 impostazione trovata' : `${n} impostazioni trovate`),
  noResults: 'Nessuna impostazione corrisponde.',
  resetSection: 'Ripristina sezione',
  resetSectionOf: (name: string) => `Ripristina sezione ${name}`,
  close: 'Chiudi',
  changed: 'modificata',
  restart: 'Ha effetto dal prossimo avvio.',
  newTabs: 'Ha effetto sulle nuove schede.',
  cat: {
    general: 'Generali',
    view: 'Vista',
    behavior: 'Comportamento',
    shell: 'Shell',
    palette: 'Riquadro comandi e indice',
    mcp: 'MCP (agenti IA)',
    keyboard: 'Tastiera',
    tools: 'Strumenti',
    customize: 'Pulsanti e tipi di file',
    data: 'Dati',
  },
  items: {
    'general.language': {
      label: 'Lingua',
      help: 'Lingua dell’interfaccia utente; date e numeri si adeguano.',
      keywords: 'locale lingua italiano deutsch english français español polski русский',
    },
    'general.startFolder': {
      label: 'All’avvio',
      help: 'Cosa mostrano i due pannelli all’avvio dell’app.',
      keywords: 'avvio start cartella sessione schede home',
    },
    'general.checkForUpdates': {
      label: 'Verifica automaticamente gli aggiornamenti',
      help: 'Una volta al giorno invia una richiesta a GitHub (nessun dato personale) e mostra un avviso quando è stata pubblicata una versione più recente.',
      keywords: 'aggiornamento aggiornamenti update versione nuova release github internet rete',
    },
    'general.diskAccessHint': {
      label: 'Avviso per l’accesso completo al disco (macOS)',
      help: 'Mostra un avviso finché macOS chiede ancora conferma separatamente per ogni cartella protetta. L’avviso porta all’interruttore in Impostazioni di Sistema.',
      keywords:
        'accesso completo disco autorizzazione permesso privacy macos documenti consenti full disk access',
    },
    'view.sizeFormat': {
      label: 'Dimensioni dei file',
      help: 'Binario (1 KB = 1024 byte), decimale (1 kB = 1000 byte) o byte esatti.',
      keywords: 'dimensione byte kb mb unità',
    },
    'view.dateFormat': {
      label: 'Formato della data',
      help: 'Come nella tua lingua, oppure anno-mese-giorno con l’ora (come nella vecchia versione).',
      keywords: 'data ora iso formato',
    },
    'view.density': {
      label: 'Altezza delle righe',
      help: 'Compatta 24 px, normale 30 px, ampia 34 px (come nella vecchia versione).',
      keywords: 'densità compatta ampia riga altezza',
    },
    'view.sizeBars': {
      label: 'Barre delle dimensioni nell’elenco',
      help: 'Una barra tenue dietro ogni dimensione, che cresce da destra: l’elemento più grande mostrato riempie la colonna, gli altri in proporzione. Le cartelle partecipano quando la loro dimensione è nota.',
      keywords: 'dimensione barra barre grafico proporzione più grande colonna',
    },
    'view.downloadRows': {
      label: 'Mostra i download come il file che diventeranno',
      help: 'Mentre «Scarica da URL» scrive un file, l’elenco mostra una riga con il suo nome futuro e l’avanzamento – in corsivo, non può essere selezionata né usata. Disattivato: l’elenco mostra i file .part e .ytdl di yt-dlp così come sono.',
      keywords: 'download scarica url yt-dlp part ytdl avanzamento barra in arrivo segnaposto',
    },
    'view.folderBrackets': {
      label: 'Cartelle tra parentesi',
      help: 'Mostra le cartelle come [Nome] (vecchia versione).',
      keywords: 'cartella parentesi quadre nome',
    },
    'view.hideExtension': {
      label: 'Nomi senza estensione',
      help: 'L’estensione resta visibile nella colonna Est.',
      keywords: 'estensione suffisso nome',
    },
    'view.showHidden': {
      label: 'Mostra file nascosti',
      help: 'Valore predefinito per le nuove schede; il comando (Ctrl+H / ⌘⇧.) cambia la scheda attuale.',
      keywords: 'nascosti file punto dot',
    },
    'view.menuBar': {
      label: 'Barra dei menu',
      help: 'Windows e Linux; se disattivata, la barra dei menu compare solo mentre la usi (Alt+M).',
      keywords: 'menu barra',
    },
    'view.dialogKeys': {
      label: 'Scorciatoie sui pulsanti delle finestre di dialogo',
      help: 'Tasto: la scorciatoia dopo l’etichetta (⌘D, Invio, Esc). Lettera sottolineata: Alt (⌥ sul Mac) + la lettera sottolineata, scelta dall’etichetta nella lingua attuale; Invio ed Esc continuano a funzionare, i pulsanti irreversibili mantengono il loro tasto.',
      keywords: 'finestra dialogo pulsante scorciatoia tasto lettera sottolineata alt mnemonic',
    },
    'view.columns': {
      label: 'Colonne dell’elenco file',
      help: 'Quali colonne mostra l’elenco e in quale ordine, per entrambi i pannelli e tutte le schede. Anche: clic destro sull’intestazione di colonna, menu Vista → Colonne. Le larghezze vengono conservate per ogni scheda.',
      keywords: 'colonne creazione accesso permessi attributi tipo ordine nascondi mostra',
    },
    'view.thumbnailSize': {
      label: 'Vista miniature: dimensione dei riquadri',
      help: 'Larghezza di un riquadro in pixel (64–320) nella vista miniature di una scheda (Vista → Vista miniature).',
      keywords: 'miniature riquadri dimensione immagini foto anteprima vista',
    },
    'keyboard.layout': {
      label: 'Layout della tastiera',
      help: 'Etichette dei tasti nella finestra «Scorciatoie da tastiera». Automatico: riconosciuto dai tasti che premi. Se la tastiera disegnata ha etichette sbagliate, scegli qui il tuo layout.',
      keywords: 'tastiera layout disposizione qwerty qwertz tasti etichette',
    },
    'keyboard.showMap': {
      label: 'Mostra la tastiera nella finestra delle scorciatoie',
      help: 'Una tastiera disegnata sopra l’elenco mostra che cosa fa ogni tasto. Serve una finestra di almeno 1000 × 700 pixel.',
      keywords: 'tastiera disegno mappa tasti scorciatoie',
    },
    'folderMenu.recentOrder': {
      label: 'Cartelle recenti nel menu cartelle ▾',
      help: 'In ordine alfabetico (le cartelle dello stesso posto stanno insieme) o prima le più recenti.',
      keywords: 'cartella menu recenti cronologia ordine ordina',
    },
    'behavior.deleteToTrash': {
      label: '«Elimina» sposta nel Cestino',
      help: 'Disattivato: «Elimina» (F8) elimina definitivamente – sempre dopo una richiesta di conferma.',
      keywords: 'elimina eliminare cancella cestino definitivamente',
    },
    'behavior.confirmTrash': {
      label: 'Chiedi prima di spostare nel Cestino',
      help: 'L’eliminazione definitiva chiede sempre conferma.',
      keywords: 'conferma domanda elimina cestino',
    },
    'behavior.doubleClick': {
      label: 'Doppio clic su un file',
      help: 'Le cartelle si aprono sempre.',
      keywords: 'doppio clic mouse apri visualizza',
    },
    'behavior.spaceCalcSize': {
      label: 'Spazio calcola le dimensioni delle cartelle',
      help: 'Selezionando una cartella con Spazio viene calcolata anche la sua dimensione.',
      keywords: 'spazio seleziona cartella dimensione',
    },
    'behavior.propertiesAutoCount': {
      label: 'Conta automaticamente nelle Proprietà',
      help: 'Le proprietà di una cartella contano subito i suoi file, le sottocartelle e la dimensione. Disattivato: solo dopo «Calcola».',
      keywords: 'proprietà cartella dimensione conta file sottocartelle calcola automatico',
    },
    'behavior.rememberFolders': {
      label: 'Ricorda cursore e selezione per ogni cartella',
      help: 'Ogni scheda ricorda cursore, selezione e posizione di scorrimento delle sue ultime 50 cartelle, anche dopo un riavvio (folder-memory.json). Disattivando l’opzione, ciò che era stato conservato viene dimenticato.',
      keywords: 'ricorda cursore selezione cartella riavvio memoria cronologia',
    },
    'behavior.clearMarksOnNavigate': {
      label: 'Azzera la selezione al cambio di cartella',
      help: 'Entrando in una cartella – su o giù di un livello, indietro/avanti o un nuovo percorso – si parte senza selezione, anche quando si torna. Cursore e posizione di scorrimento vengono comunque ricordati; il cambio di scheda e il riavvio conservano la selezione.',
      keywords: 'azzera deseleziona selezione naviga cartella su giù indietro',
    },
    'diskUsage.sizeMode': {
      label: 'Utilizzo disco: dimensioni',
      help: '«Su disco» conta i blocchi occupati da un file (i file sparsi e quelli nel cloud occupano poco); la dimensione è quella dichiarata dal file. Vale per le nuove scansioni.',
      keywords: 'utilizzo disco spazio occupato logica dimensione blocchi',
    },
    'diskUsage.crossFilesystems': {
      label: 'Utilizzo disco: analizza altre unità sottostanti',
      help: 'Disattivato: le unità montate all’interno della cartella analizzata vengono mostrate ma non analizzate.',
      keywords: 'utilizzo disco mount montate unità volume rete file system',
    },
    'diskUsage.chart': {
      label: 'Utilizzo disco: grafico',
      help: 'Gli anelli mostrano i livelli delle cartelle, i riquadri evidenziano meglio i file grandi in profondità.',
      keywords: 'utilizzo disco grafico sunburst treemap anelli riquadri',
    },
    'watch.pollNetwork': {
      label: 'Controlla le unità di rete con il polling',
      help: 'Le unità di rete non inviano eventi di modifica; il polling le aggiorna ogni pochi secondi (più carico).',
      keywords: 'controlla aggiorna rete nfs smb polling',
    },
    'shell.enabled': {
      label: 'Barra della shell',
      help: 'La riga di comando sopra i pulsanti (Shift+F11). Esegue solo ciò che digiti e confermi con Invio.',
      keywords: 'shell riga di comando terminale console cmd prompt',
    },
    'shell.loginPath': {
      label: 'Programmi dalla shell di login',
      help: 'Legge PATH e lingua dalla tua shell di login, così vengono trovati i programmi di Homebrew, nvm, pnpm o cargo. «Con .zshrc/.bashrc» legge anche il file di avvio interattivo, in cui molti strumenti estendono il PATH; «Shell di login» legge solo .zprofile/.bash_profile – in tal caso imposta lì il PATH.',
      keywords: 'path homebrew brew ambiente login profile zshrc bashrc zprofile',
    },
    'shell.windowsShell': {
      label: 'Shell su Windows',
      help: 'cmd.exe come in Total Commander, oppure PowerShell (pwsh se installato).',
      keywords: 'windows cmd powershell pwsh',
    },
    'terminal.enabled': {
      label: 'Terminale',
      help: 'L’area del terminale in fondo alla finestra (Mod+J): vere shell con schede. Solo ciò che digiti lì arriva a una shell. L’importazione delle impostazioni non cambia mai questo interruttore.',
      keywords: 'terminale console pty shell zsh bash powershell xterm',
    },
    'terminal.fontSize': {
      label: 'Dimensione del carattere del terminale',
      help: 'In pixel.',
      keywords: 'terminale carattere font dimensione',
    },
    'terminal.scrollback': {
      label: 'Righe di scorrimento del terminale',
      help: 'Quante righe di output conserva un terminale per scorrere all’indietro e cercare.',
      keywords: 'terminale scorrimento cronologia righe buffer scrollback',
    },
    'download.ytDlpPath': {
      label: 'yt-dlp (Scarica da URL)',
      help: 'Percorso completo del programma yt-dlp. Vuoto: viene cercato nel PATH della tua shell di login e nelle posizioni consuete (Homebrew …). L’app non scarica né aggiorna mai yt-dlp.',
      keywords: 'download scarica url yt-dlp youtube video audio programma percorso',
    },
    'download.ffmpegPath': {
      label: 'ffmpeg (Scarica da URL)',
      help: 'Percorso completo di ffmpeg (ffprobe deve trovarsi accanto). Vuoto: viene cercato. Necessario per il solo audio, i contenitori mp4/mkv e l’incorporamento.',
      keywords: 'download scarica ffmpeg ffprobe unire audio mp3 programma percorso',
    },
    'download.jsRuntimePath': {
      label: 'Runtime JavaScript (Scarica da URL)',
      help: 'Percorso completo di deno o node. Vuoto: viene cercato (prima deno). YouTube ne richiede uno.',
      keywords: 'download scarica deno node javascript runtime youtube programma percorso',
    },
    'metadata.exiftoolPath': {
      label: 'Programma ExifTool',
      help: 'Percorso completo del programma exiftool. Vuoto: viene cercato nel PATH della tua shell di login e nelle posizioni consuete (Homebrew …). Serve solo a leggere i metadati; l’app non lo aggiorna mai.',
      keywords: 'metadati exif exiftool foto musica tag programma percorso',
    },
    'search.recent': {
      label: 'Ricerche recenti',
      help: 'Le ultime 10 ricerche vengono conservate anche dopo un riavvio.',
      keywords: 'cerca trova ricerca cronologia recenti',
    },
    'search.templates': {
      label: 'Modelli di ricerca personali',
      help: 'Modelli salvati nella finestra di ricerca (fino a 50); lì puoi eliminarli singolarmente.',
      keywords: 'cerca trova ricerca modello preimpostazione personali',
    },
    'selectIf.templates': {
      label: 'Modelli personali di «Seleziona se»',
      help: 'Modelli salvati nella finestra «Seleziona se…» (fino a 50); lì puoi eliminarli singolarmente.',
      keywords: 'seleziona se file associato sidecar modello preimpostazione personali',
    },
    'dialogs.recent': {
      label: 'Ultimi valori delle finestre degli strumenti',
      help: 'Seleziona se, Raggruppa file, Ripulisci cartelle, Crea più cartelle e Crea checksum si aprono con i valori dell’ultima esecuzione.',
      keywords:
        'ricorda ultimi valori finestra dialogo seleziona se raggruppa ripulisci cartelle mkdir modello',
    },
    'palette.index': {
      label: 'Indice dei nomi per il riquadro comandi',
      help: 'Nomi, dimensioni e date degli elementi nelle cartelle di ricerca, creato in background e tenuto aggiornato – solo in memoria, mai su disco, senza contenuti dei file. Disattivato: il riquadro comandi cerca direttamente nelle cartelle (più lento).',
      keywords: 'riquadro comandi palette indice cerca trova file apri rapidamente',
    },
    'palette.roots': {
      label: 'Cartelle di ricerca',
      help: 'Una cartella per riga; vuoto = la cartella home. Le cartelle su server e negli archivi vengono cercate solo se elencate qui (direttamente, senza indice).',
      keywords: 'riquadro comandi palette indice radici cartelle cerca dove',
    },
    'palette.excludes': {
      label: 'Nomi saltati',
      help: 'Nomi o criteri separati da «;» – questi file e cartelle non vengono indicizzati né cercati (ad es. node_modules; .git; *.tmp).',
      keywords: 'riquadro comandi palette indice escludi salta ignora node_modules git',
    },
    'palette.maxMemoryMb': {
      label: 'Memoria dell’indice (MB)',
      help: 'Limite massimo dell’indice in memoria (circa 50 MB per milione di elementi). Quando è pieno, il resto viene cercato direttamente.',
      keywords: 'riquadro comandi palette indice memoria ram limite dimensione megabyte',
    },
    'palette.includeHidden': {
      label: 'Elementi nascosti nel riquadro comandi',
      help: 'Vengono indicizzati e trovati anche i file che iniziano con un punto e le cartelle nascoste.',
      keywords: 'riquadro comandi palette nascosti file punto dot indice',
    },
    'palette.systemSearch': {
      label: 'Usa la ricerca di sistema',
      help: 'Interroga anche Spotlight (macOS) o plocate/locate (Linux); ogni risultato viene verificato. Non disponibile su Windows.',
      keywords: 'riquadro comandi palette spotlight mdfind locate plocate ricerca sistema',
    },
    'palette.maxHits': {
      label: 'Risultati per ricerca',
      help: 'Al massimo questo numero di file e cartelle per ricerca (la memoria per ricerca resta contenuta).',
      keywords: 'riquadro comandi palette risultati limite numero',
    },
    'mcp.enabled': {
      label: 'Consenti agli agenti IA di lavorare con questa app (MCP)',
      help: 'Disattivato: nulla è in ascolto. Attivato: un client MCP su questo computer (Claude Desktop, Claude Code) può vedere i pannelli, cercare nelle cartelle consentite e proporre operazioni sui file – per ogni nuovo client viene chiesta conferma, e nulla viene modificato senza la tua conferma in questa finestra.',
      keywords: 'mcp model context protocol ia ai agente claude assistente interfaccia socket',
    },
    'mcp.allowContent': {
      label: 'Consenti i contenuti dei file',
      help: 'Gli agenti possono leggere file di testo (fino a 256 KiB ciascuno) e cercare all’interno dei file. Disattivato: solo nomi, dimensioni e date. I file che di solito contengono credenziali (.ssh, .env …) non vengono mai letti.',
      keywords: 'mcp contenuto leggere testo privacy',
    },
    'mcp.roots': {
      label: 'Cartelle visibili agli agenti',
      help: 'Una cartella per riga; vuoto = la tua cartella home. Tutto ciò che è al di fuori viene rifiutato – anche tramite un collegamento. Le cartelle di questa app (impostazioni, connessioni) non sono mai visibili.',
      keywords: 'mcp radici cartelle ambito consentite',
    },
    'mcp.clients': {
      label: 'Client sempre consentiti',
      help: 'Nomi per cui hai risposto «Consenti sempre», uno per riga. Elimina una riga per revocare l’autorizzazione: il client viene disconnesso e la conferma viene chiesta di nuovo.',
      keywords: 'mcp client abbinamento sempre revoca',
    },
    'imageOverview.tileSize': {
      label: 'Panoramica immagini: dimensione dei riquadri',
      help: 'Larghezza di un riquadro in pixel (96–640); anche con il regolatore, Mod+= / Mod+- e Mod+rotellina del mouse.',
      keywords: 'panoramica immagini miniature riquadri dimensione foto',
    },
    'imageOverview.sort': {
      label: 'Panoramica immagini: ordine',
      help: 'Ordine delle immagini nella panoramica immagini (Mod+Shift+I).',
      keywords: 'panoramica immagini ordina ordine foto',
    },
    'imageOverview.tree': {
      label: 'Panoramica immagini: albero delle cartelle',
      help: 'Mostra la cartella e le sue sottocartelle a sinistra delle immagini.',
      keywords: 'panoramica immagini albero cartelle',
    },
    'imageOverview.treeWidth': {
      label: 'Panoramica immagini: larghezza dell’albero',
      help: 'In pixel; anche trascinandone il bordo.',
      keywords: 'panoramica immagini albero larghezza',
    },
    'imageOverview.largeMode': {
      label: 'Panoramica immagini: vista grande',
      help: 'Dove un doppio clic mostra un’immagine; F cambia modalità mentre è visualizzata.',
      keywords: 'panoramica immagini vista grande schermo intero finestra',
    },
  },
  values: {
    auto: 'Automatico',
    system: 'Sistema',
    session: 'Ripristina le schede',
    home: 'Cartella home',
    binary: 'Binario (KB)',
    decimal: 'Decimale (kB)',
    bytes: 'Byte',
    locale: 'Formato della lingua',
    iso: 'aaaa-mm-gg hh:mm',
    condensed: 'Compatta',
    normal: 'Normale',
    spacious: 'Ampia',
    open: 'Apri con l’app predefinita',
    download: 'Scarica',
    view: 'Visualizza (F3)',
    cmd: 'cmd.exe',
    powershell: 'PowerShell',
    off: 'Disattivato',
    login: 'Shell di login (.zprofile)',
    loginInteractive: 'Shell di login con .zshrc/.bashrc',
    allocated: 'Su disco',
    logical: 'Dimensione',
    sunburst: 'Anelli',
    treemap: 'Riquadri',
    alpha: 'Alfabetico',
    recent: 'Prima le più recenti',
    window: 'Nella finestra',
    screen: 'Schermo intero',
    name: 'Nome',
    date: 'Data',
    size: 'Dimensione',
    keycap: 'Tasto',
    underline: 'Lettera sottolineata',
    type: 'Tipo',
  } as Readonly<Record<string, string>>,
  on: 'Attivato',
  clearRecent: 'Svuota',
  shellIntro:
    'La cronologia della shell viene conservata in shell-history.json nella cartella dell’app (100 comandi).',
  mcpIntro:
    'MCP permette a un agente IA di lavorare con l’app in esecuzione: vede ciò che vedi tu e propone; tu confermi. Non ci sono strumenti per la shell, per aprire file, per le password o per connettersi a server.',
  mcpSetup:
    'Configura il client con il comando di questa app e l’argomento --mcp (docs/mcp.md). Possono connettersi solo programmi del tuo account utente su questo computer.',
  mcpShowLog: 'Connessioni e registro…',
  paletteIntro:
    'Il riquadro comandi (Mod+Shift+P) trova azioni, cartelle e file. L’indice esiste solo in memoria e scompare con la chiusura dell’app.',
  indexState: {
    off: 'L’indice è disattivato.',
    waiting: 'L’indice si avvia tra un momento.',
    building: 'Creazione dell’indice in corso…',
    ready: 'L’indice è pronto.',
  } as Readonly<Record<string, string>>,
  indexInfo: (entries: number, mb: number, max: number, ms: number) =>
    `${entries.toLocaleString(localeFor('it'))} elementi, ${mb} di ${max} MB, creato in ${(ms / 1000).toLocaleString(localeFor('it'), { minimumFractionDigits: 1, maximumFractionDigits: 1 })} s`,
  indexFull: 'Limite di memoria raggiunto: non tutti gli elementi sono nell’indice.',
  indexProblems: (list: readonly string[]) =>
    `Tralasciati (cartella o criterio non utilizzabile): ${list.join(', ')}`,
  indexWakesDisks:
    'La creazione dell’indice legge ogni cartella e riattiva i dischi in sospensione. Senza indice il riquadro comandi cerca in tempo reale e trova meno.',
  indexNotWatching:
    'Le modifiche non vengono controllate (troppe cartelle) – l’indice viene rinnovato ogni ora.',
  rebuildIndex: 'Crea di nuovo',
  clearIndex: 'Rimuovi dalla memoria',
  linesPlaceholder: 'Uno per riga',
  clearShellHistory: 'Svuota cronologia della shell',
  shellHistoryCleared: 'La cronologia della shell è stata svuotata.',
  recentCount: (n: number) => (n === 1 ? '1 ricerca memorizzata' : `${n} ricerche memorizzate`),
  templateCount: (n: number) => (n === 1 ? '1 modello personale' : `${n} modelli personali`),
  dialogCount: (n: number) => (n === 1 ? '1 finestra memorizzata' : `${n} finestre memorizzate`),
  // keyboard
  keyboardIntro: 'Scorciatoie per ogni azione; le modifiche vengono conservate in keymap.json.',
  editShortcuts: 'Modifica scorciatoie…',
  resetShortcuts: 'Ripristina tutte le scorciatoie',
  overridden: (n: number) => (n === 1 ? '1 azione modificata' : `${n} azioni modificate`),
  conflicts: (n: number) =>
    n === 0 ? 'Nessun conflitto.' : n === 1 ? '1 conflitto:' : `${n} conflitti:`,
  // tools
  toolsIntro:
    'Gli strumenti esterni si configurano in tools.json (nessuna shell, elenchi di argomenti).',
  editTools: 'Configurazione strumenti…',
  toolCount: (n: number) => (n === 1 ? '1 strumento' : `${n} strumenti`),
  // buttons & file types (design 022)
  customizeIntro:
    'I pulsanti della barra in basso (buttons.json) e i tipi di file per icone e selezione (filetypes.json).',
  editButtons: 'Configurazione pulsanti…',
  editFileTypes: 'Tipi di file…',
  editColumns: 'Colonne…',
  buttonSetsChanged: (n: number) =>
    n === 0
      ? 'Pulsanti: predefiniti.'
      : n === 1
        ? 'Pulsanti: 1 set modificato.'
        : `Pulsanti: ${n} set modificati.`,
  fileTypesInfo: (n: number, own: boolean) =>
    `Tipi di file: ${n} ${n === 1 ? 'categoria' : 'categorie'}${own ? ' (tue)' : ' (predefinite)'}.`,
  // data
  dataIntro:
    'Tutto in un solo file: impostazioni, scorciatoie, temi, preimpostazioni di rinomina, strumenti, pulsanti, tipi di file.',
  exportTo: 'Esporta nella cartella',
  export: 'Esporta',
  exported: (path: string) => `Esportato in ${path}`,
  importFrom: 'Importa file',
  import: 'Importa',
  importParts: 'Importa',
  parts: {
    settings: 'Impostazioni',
    keymap: 'Scorciatoie',
    themes: 'Temi',
    renamePresets: 'Preimpostazioni di rinomina',
    tools: 'Strumenti',
    buttons: 'Pulsanti',
    fileTypes: 'Tipi di file',
    starter: 'Menu Avvio',
    fileActions: 'Azioni al doppio clic',
    urlDownload: 'Preimpostazioni di download',
    connections: 'Connessioni a server (senza password)',
  },
  toolsWarning:
    'Strumenti, voci del menu Avvio e azioni al doppio clic avviano programmi – importali solo da un file di cui ti fidi.',
  imported: (parts: string) => `Importati: ${parts}.`,
  importedNothing: 'Non è stato importato nulla.',
  skipped: (part: string) => `${part}: manca nel file o non è valido – saltato.`,
  failed: (part: string, path: string) => `${part}: scrittura non riuscita (${path}).`,
  resetAll: 'Ripristina tutte le impostazioni',
  resetAllConfirm:
    'Ripristinare tutte le impostazioni ai valori predefiniti? Scorciatoie, temi e strumenti restano.',
  resetAllTitle: 'Ripristina impostazioni',
  resetAllButton: 'Ripristina',
  fileHint: 'Vengono suggeriti la cartella del pannello attivo e il file sotto il cursore.',
  // warnings (codes from Rust)
  warnings: {
    language_not_loaded: (name: string | null) =>
      `Non è stato possibile caricare ${name} – la lingua resta invariata. Ricarica la pagina o riavvia l’app.`,
    broken: (path: string | null) =>
      path
        ? `Il file delle impostazioni era danneggiato; vengono usati i valori predefiniti. Il vecchio file è stato conservato come ${path}.`
        : 'Il file delle impostazioni era danneggiato; vengono usati i valori predefiniti e le modifiche non vengono salvate in questa sessione.',
    unreadable: (path: string | null) =>
      `Non è stato possibile leggere il file delle impostazioni (${path ?? 'settings.json'}); le modifiche non vengono salvate in questa sessione.`,
    newer_version: () =>
      'Il file delle impostazioni proviene da una versione più recente; viene usato ma non sovrascritto.',
    invalid_value: (key: string | null) =>
      `L’impostazione ${key ?? ''} aveva un valore non valido – viene usato quello predefinito.`,
    unknown_dropped: (key: string | null) =>
      `L’impostazione sconosciuta ${key ?? ''} è stata scartata (troppo grande).`,
    not_saved: () => 'Le impostazioni non vengono salvate in questa sessione.',
    other: (code: string) => `Impostazioni: ${code}`,
  },
  saveFailed: (msg: string) => `Impossibile salvare le impostazioni: ${msg}`,
};
