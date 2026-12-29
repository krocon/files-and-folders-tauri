import type { SETTINGS_EN } from '../../features/settings/settings-texts';
import { localeFor, type PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the settings dialog (design 015 E6). */
export const settings: PartialTranslation<typeof SETTINGS_EN> = {
  title: 'Astellungen',
  search: 'An den Astellunge sichen',
  searchPlaceholder: 'An den Astellunge sichen…',
  categories: 'Kategorien',
  results: (n: number) => (n === 1 ? '1 Astellung fonnt' : `${n} Astellunge fonnt`),
  noResults: 'Keng Astellung passt.',
  resetSection: 'Beräich zerécksetzen',
  resetSectionOf: (name: string) => `Beräich „${name}“ zerécksetzen`,
  close: 'Zoumaachen',
  changed: 'geännert',
  restart: 'Gëllt vum nächste Start un.',
  newTabs: 'Gëllt fir nei Tabs.',
  cat: {
    general: 'Allgemeng',
    view: 'Usiicht',
    behavior: 'Verhalen',
    shell: 'Shell',
    palette: 'Palett & Index',
    mcp: 'MCP (KI-Agenten)',
    keyboard: 'Tastatur',
    tools: 'Tools',
    customize: 'Knäpp & Fichierstyppen',
    data: 'Daten',
  },
  items: {
    'general.language': {
      label: 'Sprooch',
      help: 'Sprooch vun der App; Datumen an Zuele riichte sech dono.',
      keywords:
        'sprooch lëtzebuergesch locale language deutsch english français español polski русский',
    },
    'general.startFolder': {
      label: 'Beim Start',
      help: 'Wat béid Säite weisen, wann d’App start.',
      keywords: 'start dossier sessioun tabs home',
    },
    'general.checkForUpdates': {
      label: 'Automatesch no Updates sichen',
      help: 'Eemol am Dag geet eng Ufro u GitHub (keng perséinlech Daten); en Hiweis erschéngt, wann eng méi nei Versioun publizéiert ass.',
      keywords: 'update versioun release nei github internet netzwierk aktualiséieren',
    },
    'general.diskAccessHint': {
      label: 'Hiweis op de vollen Zougrëff op d’Festplack (macOS)',
      help: 'Weist en Hiweis, soulaang macOS nach fir all geschützten Dossier eenzel freet. Den Hiweis féiert bei de Schalter an de Systemastellungen.',
      keywords:
        'vollen zougrëff festplack rechter dateschutz macos dokumenter erlaben froen full disk access',
    },
    'view.sizeFormat': {
      label: 'Gréisst vun de Fichieren',
      help: 'Binär (1 KB = 1024 Bytes), dezimal (1 kB = 1000 Bytes) oder genee Bytes.',
      keywords: 'gréisst bytes kb mb eenheeten',
    },
    'view.dateFormat': {
      label: 'Datumsformat',
      help: 'Wéi an Ärer Sprooch oder Joer-Mount-Dag mat Auerzäit (wéi an der aler Versioun).',
      keywords: 'datum auerzäit iso format',
    },
    'view.density': {
      label: 'Héicht vun den Zeilen',
      help: 'Kompakt 24 px, normal 30 px, grousszügeg 34 px (wéi an der aler Versioun).',
      keywords: 'dicht kompakt eng zeil héicht',
    },
    'view.sizeBars': {
      label: 'Gréisstebalken an der Lëscht',
      help: 'E feine Balken hannert all Gréisst, dee vu riets hier wiisst: dat gréisst gewisent Element fëllt d’Kolonn, déi aner am Verhältnes. Dossieren ziele mat, soubal hir Gréisst bekannt ass.',
      keywords: 'gréisst balken diagramm grafik verhältnes gréissten kolonn',
    },
    'view.downloadRows': {
      label: 'Downloads als dee Fichier weisen, dee si ginn',
      help: 'Während „Vun URLen eroflueden“ e Fichier schreift, weist d’Lëscht eng Zeil mat sengem spéideren Numm an dem Fortschrëtt – kursiv, si kann net markéiert oder benotzt ginn. Aus: d’Lëscht weist d’.part- an .ytdl-Fichiere vun yt-dlp, wéi se sinn.',
      keywords: 'download eroflueden url yt-dlp part ytdl fortschrëtt balken platzhalter',
    },
    'view.folderBrackets': {
      label: 'Dossieren a Klameren',
      help: 'Weist Dossieren als [Numm] (al Versioun).',
      keywords: 'dossier klameren numm',
    },
    'view.hideExtension': {
      label: 'Nimm ouni Extensioun',
      help: 'D’Extensioun bleift an der Kolonn „Ext.“ ze gesinn.',
      keywords: 'extensioun endung numm',
    },
    'view.showHidden': {
      label: 'Verstoppt Fichiere weisen',
      help: 'Standard fir nei Tabs; de Schalter (Ctrl+H / ⌘⇧.) ännert deen aktuellen Tab.',
      keywords: 'verstoppt punkt fichieren hidden',
    },
    'view.menuBar': {
      label: 'Menüleescht',
      help: 'Windows a Linux; wa se aus ass, erschéngt d’Menüleescht, während Dir se benotzt (Alt+M).',
      keywords: 'menü leescht',
    },
    'view.dialogKeys': {
      label: 'Raccourcien op de Knäpp vun den Dialogen',
      help: 'Tast: de Raccourci hannert dem Text (⌘D, Enter, Esc). Ënnerstrachene Buschtaf: Alt (⌥ um Mac) + den ënnerstrachene Buschtaf, dee sech nom Text an der aktueller Sprooch riicht; Enter an Esc fonctionnéiere weider, Knäpp fir Aktiounen, déi net réckgängeg gemaach kënne ginn, behalen hir Tast.',
      keywords: 'dialog knapp raccourci tast mnemonic ënnersträichen alt',
    },
    'view.columns': {
      label: 'Kolonne vun der Fichierslëscht',
      help: 'Wéi eng Kolonnen d’Lëscht weist a wéi enger Reiefolleg, fir béid Säiten an all Tabs. Och: Rietsklick op de Kolonnekapp, Menü Usiicht → Kolonnen. D’Breete gi pro Tab verhalen.',
      keywords: 'kolonnen ugeluecht zougrëff rechter attributer typ reiefolleg verstoppen weisen',
    },
    'view.thumbnailSize': {
      label: 'Miniaturusiicht: Gréisst vun de Kachelen',
      help: 'Breet vun enger Kachel a Pixelen (64–320) an der Miniaturusiicht vun engem Tab (Usiicht → Miniaturusiicht).',
      keywords: 'miniaturen kachelen gréisst biller fotoen virschau usiicht modus',
    },
    'keyboard.layout': {
      label: 'Tastaturlayout',
      help: 'Beschrëftung vun den Tasten am Dialog „Raccourcien“. Automatesch: gëtt un den Tasten erkannt, déi Dir tippt. Wann d’Beschrëftung vun der gezeechenter Tastatur net stëmmt, wielt hei Äre Layout aus.',
      keywords: 'tastatur layout qwertz qwerty tasten beschrëftung',
    },
    'keyboard.showMap': {
      label: 'Tastatur am Dialog mat de Raccourcië weisen',
      help: 'Eng gezeechent Tastatur iwwer der Lëscht weist, wat all Tast mécht. Si brauch eng Fënster vu mindestens 1000 × 700 Pixelen.',
      keywords: 'tastatur zeechnung kaart tasten raccourcien',
    },
    'folderMenu.recentOrder': {
      label: 'Zulescht benotzt Dossieren am Dossiersmenü ▾',
      help: 'Alphabetesch (Dossiere vun der selwechter Plaz stinn zesummen) oder déi lescht fir d’éischt.',
      keywords: 'dossier menü zulescht verlaf reiefolleg sortéieren',
    },
    'behavior.deleteToTrash': {
      label: 'Läsche réckelt an de Pabeierkuerf',
      help: 'Aus: Läschen (F8) läscht definitiv – ëmmer mat enger Fro virdrun.',
      keywords: 'läschen pabeierkuerf poubelle definitiv',
    },
    'behavior.confirmTrash': {
      label: 'Froen, ier eppes an de Pabeierkuerf geréckelt gëtt',
      help: 'Virum definitive Läsche gëtt ëmmer gefrot.',
      keywords: 'confirméieren fro läschen pabeierkuerf',
    },
    'behavior.doubleClick': {
      label: 'Duebelklick op e Fichier',
      help: 'Dossiere ginn ëmmer op.',
      keywords: 'duebelklick maus opmaachen ukucken',
    },
    'behavior.spaceCalcSize': {
      label: 'Espace rechent d’Gréisst vun Dossieren aus',
      help: 'Wann Dir en Dossier mat Espace markéiert, gëtt och seng Gréisst ausgerechent.',
      keywords: 'espace markéieren dossier gréisst',
    },
    'behavior.propertiesAutoCount': {
      label: 'An den Eegenschaften automatesch zielen',
      help: 'D’Eegenschafte vun engem Dossier zielen direkt seng Fichieren, Ënnerdossieren a seng Gréisst. Aus: eréischt no „Ausrechnen“.',
      keywords:
        'eegenschaften dossier gréisst zielen fichieren ënnerdossieren ausrechnen automatesch',
    },
    'behavior.rememberFolders': {
      label: 'Cursor a Markéierunge pro Dossier verhalen',
      help: 'All Tab verhält Cursor, Markéierungen a Scrollpositioun vu senge leschte 50 Dossieren, och no engem Neistart (folder-memory.json). Beim Ausschalte gëtt vergiess, wat verhale gouf.',
      keywords: 'verhalen cursor markéierungen auswiel dossier neistart verlaf',
    },
    'behavior.clearMarksOnNavigate': {
      label: 'Markéierungen ewechhuelen, wann den Dossier wiesselt',
      help: 'Wann een an en Dossier geet – een Niveau erop oder erof, zeréck/no vir oder iwwer en neie Pad –, ass näischt markéiert, och net wann een zeréckkënnt. Cursor a Scrollpositioun gi weider verhalen; beim Wiessele vun engem Tab a beim Neistart bleiwen d’Markéierungen.',
      keywords: 'markéierungen ewechhuelen auswiel navigéieren dossier erop erof zeréck',
    },
    'diskUsage.sizeMode': {
      label: 'Späicherverbrauch: Gréissten',
      help: '„Op der Festplack“ zielt d’Bléck, déi e Fichier brauch (Sparse- a Cloud-Fichiere brauche wéineg); „Gréisst“ ass, wat de Fichier ugëtt. Gëllt fir nei Scannen.',
      keywords: 'späicherverbrauch plaz beluecht logesch gréisst bléck',
    },
    'diskUsage.crossFilesystems': {
      label: 'Späicherverbrauch: aner Lafwierker dodrënner matscannen',
      help: 'Aus: Lafwierker, déi am gescannten Dossier agebonne sinn, gi gewisen, awer net gescannt.',
      keywords: 'späicherverbrauch mount lafwierk volume netzwierk dateisystem',
    },
    'diskUsage.chart': {
      label: 'Späicherverbrauch: Diagramm',
      help: 'Réng weisen d’Niveaue vun den Dossieren, Kachele weisen am beschte grouss Fichieren, déi déif dobanne leien.',
      keywords: 'späicherverbrauch diagramm réng kachelen sunburst treemap',
    },
    'watch.pollNetwork': {
      label: 'Netzlafwierker reegelméisseg nokucken',
      help: 'Netzlafwierker mellen hir Ännerungen net; duerch reegelméissegt Nokucke gi se all puer Sekonnen aktualiséiert (méi Laascht).',
      keywords: 'iwwerwaachen aktualiséieren netzwierk nfs smb polling',
    },
    'shell.enabled': {
      label: 'Shell-Leescht',
      help: 'D’Kommandozeil iwwer de Knäpp (Shift+F11). Si féiert nëmmen aus, wat Dir tippt a mat Enter confirméiert.',
      keywords: 'shell kommandozeil terminal konsole cmd prompt',
    },
    'shell.loginPath': {
      label: 'Programmer aus der Login-Shell',
      help: 'Liest de PATH an d’Sprooch vun Ärer Login-Shell, fir datt Programmer vun Homebrew, nvm, pnpm oder cargo fonnt ginn. „Login-Shell mat .zshrc/.bashrc“ liest och den interaktive Startfichier, an deem vill Tools de PATH erweideren; „Login-Shell“ liest nëmmen .zprofile/.bash_profile – da muss de PATH do gesat ginn.',
      keywords: 'path homebrew brew ëmgéigend login profil zshrc bashrc zprofile',
    },
    'shell.windowsShell': {
      label: 'Shell op Windows',
      help: 'cmd.exe wéi beim Total Commander oder PowerShell (pwsh, wann et installéiert ass).',
      keywords: 'windows cmd powershell pwsh',
    },
    'terminal.enabled': {
      label: 'Terminal',
      help: 'Den Terminal ënnen an der Fënster (Mod+J): richteg Shelle mat Tabs. Nëmmen dat, wat Dir do tippt, kënnt bei eng Shell. En Import vun Astellungen ännert dëse Schalter ni.',
      keywords: 'terminal konsole pty shell zsh bash powershell xterm',
    },
    'terminal.fontSize': {
      label: 'Schrëftgréisst vum Terminal',
      help: 'A Pixelen.',
      keywords: 'terminal schrëft gréisst',
    },
    'terminal.scrollback': {
      label: 'Zeilen, déi den Terminal behält',
      help: 'Wéi vill Zeile vun der Ausgab en Terminal behält, fir zeréckzescrollen an ze sichen.',
      keywords: 'terminal scrollback verlaf zeilen',
    },
    'download.ytDlpPath': {
      label: 'yt-dlp (Vun URLen eroflueden)',
      help: 'Komplette Pad vum Programm yt-dlp. Eidel: e gëtt am PATH vun Ärer Login-Shell an op den übleche Plaze gesicht (Homebrew …). D’App luet yt-dlp ni erof an aktualiséiert en och net.',
      keywords: 'download eroflueden url yt-dlp youtube video audio programm pad',
    },
    'download.ffmpegPath': {
      label: 'ffmpeg (Vun URLen eroflueden)',
      help: 'Komplette Pad vun ffmpeg (ffprobe soll dernieft leien). Eidel: gëtt gesicht. Gëtt gebraucht fir „nëmmen Audio“, fir mp4/mkv a fir d’Abannen.',
      keywords: 'download eroflueden ffmpeg ffprobe audio mp3 programm pad',
    },
    'download.jsRuntimePath': {
      label: 'JavaScript-Runtime (Vun URLen eroflueden)',
      help: 'Komplette Pad vun deno oder node. Eidel: gëtt gesicht (deno fir d’éischt). YouTube brauch eng.',
      keywords: 'download eroflueden deno node javascript runtime youtube programm pad',
    },
    'metadata.exiftoolPath': {
      label: 'ExifTool-Programm',
      help: 'Komplette Pad vum Programm exiftool. Eidel: e gëtt am PATH vun Ärer Login-Shell an op den übleche Plaze gesicht (Homebrew …). Gëtt nëmme benotzt, fir Metadaten ze liesen; d’App aktualiséiert en ni.',
      keywords: 'metadaten exif exiftool foto musek tags programm pad',
    },
    'search.recent': {
      label: 'Lescht Sichen',
      help: 'Déi lescht 10 Siche bleiwen och no engem Neistart.',
      keywords: 'sichen verlaf lescht',
    },
    'search.templates': {
      label: 'Eege Virlage fir d’Sich',
      help: 'Virlagen, déi am Dialog „Fichiere sichen“ gespäichert goufen (bis zu 50); eenzel dovu läscht Dir do.',
      keywords: 'sichen virlag eegen',
    },
    'selectIf.templates': {
      label: 'Eege Virlage fir „Markéiere wann…“',
      help: 'Virlagen, déi am Dialog „Markéiere wann…“ gespäichert goufen (bis zu 50); eenzel dovu läscht Dir do.',
      keywords: 'markéieren wann begleetfichier virlag eegen',
    },
    'dialogs.recent': {
      label: 'Lescht Agaben an den Dialogen',
      help: '„Markéiere wann“, „Fichiere gruppéieren“, „Dossieren opraumen“, „Méi Dossieren op eemol uleeën“ a „Préifzommen erstellen“ gi mat de Wäerter vum leschte Mol op.',
      keywords: 'verhalen lescht agaben dialog markéieren gruppéieren opraumen uleeën virlag',
    },
    'palette.index': {
      label: 'Index vun den Nimm fir d’Palett',
      help: 'Nimm, Gréissten an Datume vun den Elementer ënnert de Sichdossieren, am Hannergrond opgebaut an aktuell gehalen – nëmmen am Aarbechtsspäicher, ni op der Festplack, keng Inhalter vu Fichieren. Aus: d’Palett duerchsicht d’Dossieren direkt (méi lues).',
      keywords: 'palett index sichen fannen fichieren alles séier opmaachen',
    },
    'palette.roots': {
      label: 'Sichdossieren',
      help: 'Een Dossier pro Zeil; eidel = den Home-Dossier. Dossieren op Serveren an an Archive ginn nëmmen duerchsicht, wa se hei stinn (direkt, net iwwer den Index).',
      keywords: 'palett index wuerzelen dossieren sichen wou',
    },
    'palette.excludes': {
      label: 'Iwwersprongen Nimm',
      help: 'Nimm oder Musteren, duerch „;“ getrennt – sou Fichieren an Dossiere kommen net an den Index a ginn net duerchsicht (z. B. node_modules; .git; *.tmp).',
      keywords: 'palett index ausschléissen iwwersprangen ignoréieren node_modules git',
    },
    'palette.maxMemoryMb': {
      label: 'Späicher fir den Index (MB)',
      help: 'Iewescht Grenz fir den Index am Aarbechtsspäicher (ongeféier 50 MB pro Millioun Elementer). Wann e voll ass, gëtt de Rescht direkt duerchsicht.',
      keywords: 'palett index aarbechtsspäicher ram limitt gréisst megabytes',
    },
    'palette.includeHidden': {
      label: 'Verstoppt Elementer an der Palett',
      help: 'Fichieren, déi mat engem Punkt ufänken, a verstoppt Dossiere kommen och an den Index a gi fonnt.',
      keywords: 'palett verstoppt punkt fichieren index',
    },
    'palette.systemSearch': {
      label: 'D’Sich vum System benotzen',
      help: 'Freet och Spotlight (macOS) oder plocate/locate (Linux); all Resultat gëtt kontrolléiert. Op Windows net disponibel.',
      keywords: 'palett spotlight mdfind locate plocate system sich',
    },
    'palette.maxHits': {
      label: 'Treffer pro Sich',
      help: 'Héchstens esou vill Fichieren an Dossiere pro Sich (de Späicher pro Sich bleift kleng).',
      keywords: 'palett treffer limitt resultater zuel',
    },
    'mcp.enabled': {
      label: 'KI-Agente mat dëser App schaffe loossen (MCP)',
      help: 'Aus: näischt lauschtert. Un: e Client op dësem Computer, dee MCP kann (Claude Desktop, Claude Code), gesäit d’Säiten, kann an den erlaabten Dossiere sichen an Operatioune mat Fichiere proposéieren – fir all neie Client gitt Dir gefrot, an näischt gëtt geännert, ouni datt Dir et an dëser Fënster confirméiert.',
      keywords: 'mcp model context protocol ki ai agent claude assistent interface socket',
    },
    'mcp.allowContent': {
      label: 'Inhalter vu Fichieren erlaben',
      help: 'Agenten däerfen Textfichiere liesen (bis zu 256 KiB pro Fichier) an a Fichiere sichen. Aus: nëmmen Nimm, Gréissten an Datumen. Fichieren, an deenen normalerweis Zougangsdate stinn (.ssh, .env …), ginn ni gelies.',
      keywords: 'mcp inhalt liesen text dateschutz',
    },
    'mcp.roots': {
      label: 'Dossieren, déi Agente gesinn däerfen',
      help: 'Een Dossier pro Zeil; eidel = Ären Home-Dossier. Alles dobausse gëtt refuséiert – och iwwer e Link. D’Dossiere vun dëser App (Astellungen, Verbindungen) sinn ni ze gesinn.',
      keywords: 'mcp wuerzelen dossieren beräich erlaabt',
    },
    'mcp.clients': {
      label: 'Clienten, déi ëmmer erlaabt sinn',
      help: 'Nimm, bei deenen Dir „Ëmmer erlaben“ geäntwert hutt, ee pro Zeil. Läscht eng Zeil, fir dat zeréckzehuelen: d’Verbindung mam Client gëtt getrennt, an Dir gitt déi nächst Kéier nees gefrot.',
      keywords: 'mcp clienten ëmmer erlaben zeréckhuelen',
    },
    'imageOverview.tileSize': {
      label: 'Biller-Iwwersiicht: Gréisst vun de Kachelen',
      help: 'Breet vun enger Kachel a Pixelen (96–640); och mam Schieber, mat Mod+= / Mod+- a mat Mod+Mausrad.',
      keywords: 'biller iwwersiicht miniaturen kachelen gréisst fotoen',
    },
    'imageOverview.sort': {
      label: 'Biller-Iwwersiicht: Reiefolleg',
      help: 'Reiefolleg vun de Biller an der Biller-Iwwersiicht (Mod+Shift+I).',
      keywords: 'biller iwwersiicht sortéieren reiefolleg',
    },
    'imageOverview.tree': {
      label: 'Biller-Iwwersiicht: Dossiersbam',
      help: 'Weist den Dossier a seng Ënnerdossiere lénks vun de Biller.',
      keywords: 'biller iwwersiicht bam dossieren',
    },
    'imageOverview.treeWidth': {
      label: 'Biller-Iwwersiicht: Breet vum Dossiersbam',
      help: 'A Pixelen; Dir kënnt och u sengem Rand zéien.',
      keywords: 'biller iwwersiicht bam breet',
    },
    'imageOverview.largeMode': {
      label: 'Biller-Iwwersiicht: grouss Usiicht',
      help: 'Wou en Duebelklick e Bild weist; F schalt ëm, während et gewise gëtt.',
      keywords: 'biller iwwersiicht grouss usiicht ganzen ecran fënster',
    },
  },
  values: {
    auto: 'Automatesch',
    system: 'System',
    session: 'D’Tabs restauréieren',
    home: 'Home-Dossier',
    binary: 'Binär (KB)',
    decimal: 'Dezimal (kB)',
    bytes: 'Bytes',
    locale: 'Format vun der Sprooch',
    iso: 'jjjj-mm-dd hh:mm',
    condensed: 'Kompakt',
    normal: 'Normal',
    spacious: 'Grousszügeg',
    open: 'Mat der Standard-App opmaachen',
    download: 'Eroflueden',
    view: 'Ukucken (F3)',
    cmd: 'cmd.exe',
    powershell: 'PowerShell',
    off: 'Aus',
    login: 'Login-Shell (.zprofile)',
    loginInteractive: 'Login-Shell mat .zshrc/.bashrc',
    allocated: 'Op der Festplack',
    logical: 'Gréisst',
    sunburst: 'Réng',
    treemap: 'Kachelen',
    alpha: 'Alphabetesch',
    recent: 'Déi lescht fir d’éischt',
    window: 'An der Fënster',
    screen: 'Ganzen Ecran',
    name: 'Numm',
    date: 'Datum',
    size: 'Gréisst',
    keycap: 'Tast',
    underline: 'Ënnerstrachene Buschtaf',
    type: 'Typ',
  } as Readonly<Record<string, string>>,
  on: 'Un',
  clearRecent: 'Läschen',
  shellIntro:
    'De Verlaf vun der Shell steet an der shell-history.json am Dossier vun der App (100 Kommandoen).',
  mcpIntro:
    'MCP léisst e KI-Agent mat der App schaffen, während se leeft: e gesäit, wat Dir gesitt, a proposéiert; Dir confirméiert. Et gëtt keen Tool fir d’Shell, fir Fichieren opzemaachen, fir Passwierder oder fir Verbindunge mat Serveren.',
  mcpSetup:
    'Riicht de Client mam Kommando vun dëser App an dem Argument --mcp an (docs/mcp.md). Nëmme Programmer vun Ärem Benotzerkont op dësem Computer kënne sech verbannen.',
  mcpShowLog: 'Verbindungen a Protokoll…',
  paletteIntro:
    'D’Kommandopalett (Mod+Shift+P) fënnt Aktiounen, Dossieren a Fichieren. Den Index ass nëmmen am Aarbechtsspäicher a verschwënnt mat der App.',
  indexState: {
    off: 'Den Index ass aus.',
    waiting: 'Den Index fänkt geschwënn un.',
    building: 'Den Index gëtt opgebaut…',
    ready: 'Den Index ass prett.',
  } as Readonly<Record<string, string>>,
  indexInfo: (entries: number, mb: number, max: number, ms: number) =>
    `${entries.toLocaleString(localeFor('lb'))} ${entries === 1 ? 'Element' : 'Elementer'}, ${mb} vun ${max} MB, an ${(
      ms / 1000
    ).toLocaleString(localeFor('lb'), {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
    })} s opgebaut`,
  indexFull: 'Späicherlimitt erreecht: net all Element ass am Index.',
  indexProblems: (list: readonly string[]) =>
    `Ewechgelooss (keen Dossier oder Muster, dat ee benotze kann): ${list.join(', ')}`,
  indexWakesDisks:
    'Fir den Index opzebauen, gëtt all Dossier gelies, an d’Festplacken, déi schlofen, ginn erwächt. Ouni Index sicht d’Palett direkt a fënnt manner.',
  indexNotWatching:
    'D’Ännerunge ginn net iwwerwaacht (ze vill Dossieren) – den Index gëtt all Stonn erneiert.',
  rebuildIndex: 'Nei opbauen',
  clearIndex: 'Aus dem Aarbechtsspäicher ewechhuelen',
  linesPlaceholder: 'Ee pro Zeil',
  clearShellHistory: 'Verlaf vun der Shell läschen',
  shellHistoryCleared: 'De Verlaf vun der Shell gouf geläscht.',
  recentCount: (n: number) => (n === 1 ? '1 Sich verhalen' : `${n} Siche verhalen`),
  templateCount: (n: number) => (n === 1 ? '1 eege Virlag' : `${n} eege Virlagen`),
  dialogCount: (n: number) => (n === 1 ? '1 Dialog verhalen' : `${n} Dialoge verhalen`),
  // keyboard
  keyboardIntro: 'Raccourcië pro Aktioun; Är Ännerunge stinn an der keymap.json.',
  editShortcuts: 'Raccourcien änneren…',
  resetShortcuts: 'All Raccourcien zerécksetzen',
  overridden: (n: number) => (n === 1 ? '1 Aktioun geännert' : `${n} Aktioune geännert`),
  conflicts: (n: number) =>
    n === 0 ? 'Keng Konflikter.' : n === 1 ? '1 Konflikt:' : `${n} Konflikter:`,
  // tools
  toolsIntro:
    'Extern Tools ginn an der tools.json konfiguréiert (keng Shell, Lëschte vun Argumenter).',
  editTools: 'Tools konfiguréieren…',
  toolCount: (n: number) => (n === 1 ? '1 Tool' : `${n} Tools`),
  // buttons & file types (design 022)
  customizeIntro:
    'D’Knäpp vun der Leescht ënnen (buttons.json) an d’Fichierstyppe fir Symboler a fir d’Markéieren (filetypes.json).',
  editButtons: 'Knäpp konfiguréieren…',
  editFileTypes: 'Fichierstyppen…',
  editColumns: 'Kolonnen…',
  buttonSetsChanged: (n: number) =>
    n === 0 ? 'Knäpp: agebaut.' : n === 1 ? 'Knäpp: 1 Set geännert.' : `Knäpp: ${n} Sets geännert.`,
  fileTypesInfo: (n: number, own: boolean) =>
    `Fichierstyppen: ${n} ${n === 1 ? 'Kategorie' : 'Kategorien'}${own ? ' (Är eegen)' : ' (agebaut)'}.`,
  // data
  dataIntro:
    'Alles an engem Fichier: Astellungen, Raccourcien, Faarfschemaen, Virlage fir d’Ëmbenennen, Tools, Knäpp, Fichierstyppen.',
  exportTo: 'An den Dossier exportéieren',
  export: 'Exportéieren',
  exported: (path: string) => `Exportéiert op ${path}`,
  importFrom: 'Fichier importéieren',
  import: 'Importéieren',
  importParts: 'Importéieren',
  parts: {
    settings: 'Astellungen',
    keymap: 'Raccourcien',
    themes: 'Faarfschemaen',
    renamePresets: 'Virlage fir d’Ëmbenennen',
    tools: 'Tools',
    buttons: 'Knäpp',
    fileTypes: 'Fichierstyppen',
    starter: 'Startmenü',
    fileActions: 'Aktioune beim Duebelklick',
    urlDownload: 'Virlage fir d’Eroflueden',
    connections: 'Verbindunge mat Serveren (ouni Passwierder)',
  },
  toolsWarning:
    'Tools, Elementer vum Startmenü an Aktioune beim Duebelklick starte Programmer – importéiert se nëmmen aus engem Fichier, deem Dir vertraut.',
  imported: (parts: string) => `Importéiert: ${parts}.`,
  importedNothing: 'Näischt gouf importéiert.',
  skipped: (part: string) => `${part}: feelt am Fichier oder ass net valabel – iwwersprongen.`,
  failed: (part: string, path: string) => `${part}: konnt net geschriwwe ginn (${path}).`,
  resetAll: 'All Astellungen zerécksetzen',
  resetAllConfirm:
    'All Astellungen op de Standard zerécksetzen? Raccourcien, Faarfschemaen an Tools bleiwen.',
  resetAllTitle: 'Astellungen zerécksetzen',
  resetAllButton: 'Zerécksetzen',
  fileHint: 'Den Dossier vun der aktiver Säit an de Fichier ënnert dem Cursor gi virgeschloen.',
  // warnings (codes from Rust)
  warnings: {
    language_not_loaded: (name: string | null) =>
      `${name} konnt net geluede ginn – d’Sprooch bleift, wéi se ass. Lued d’Websäit nei oder start d’App nach eng Kéier.`,
    broken: (path: string | null) =>
      path
        ? `De Fichier mat den Astellunge war beschiedegt; de Standard gëtt benotzt. Den ale Fichier gouf als ${path} behalen.`
        : 'De Fichier mat den Astellunge war beschiedegt; de Standard gëtt benotzt, an d’Ännerunge ginn an dëser Sessioun net gespäichert.',
    unreadable: (path: string | null) =>
      `De Fichier mat den Astellunge konnt net gelies ginn (${path ?? 'settings.json'}); d’Ännerunge ginn an dëser Sessioun net gespäichert.`,
    newer_version: () =>
      'De Fichier mat den Astellunge kënnt aus enger méi neier Versioun; e gëtt benotzt, awer net iwwerschriwwen.',
    invalid_value: (key: string | null) =>
      `D’Astellung ${key ?? ''} hat kee valabele Wäert – de Standard gëtt benotzt.`,
    unknown_dropped: (key: string | null) =>
      `Déi onbekannt Astellung ${key ?? ''} gouf verworf (ze grouss).`,
    not_saved: () => 'D’Astellunge ginn an dëser Sessioun net gespäichert.',
    other: (code: string) => `Astellungen: ${code}`,
  },
  saveFailed: (msg: string) => `D’Astellunge konnten net gespäichert ginn: ${msg}`,
};
