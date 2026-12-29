import type { SETTINGS_EN } from '../../features/settings/settings-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { conflicts as conflictsOf, counted, entries as entriesOf, tools } from './words';

const settingsFound = counted('setting misjub', 'settings misjuba');
const searchesKept = counted('tiftixa miżmuma', 'tiftixiet miżmuma');
const ownTemplates = counted('template tiegħek', 'templates tiegħek');
const dialogsKept = counted('djalogu miżmum', 'djalogi miżmuma');
const changedActions = counted('azzjoni mibdula', 'azzjonijiet mibdula');
const changedSets = counted('sett mibdul', 'settijiet mibdula');
const categoriesOf = counted('kategorija', 'kategoriji');

export const settings: PartialTranslation<typeof SETTINGS_EN> = {
  title: 'Settings',
  search: 'Fittex fis-settings',
  searchPlaceholder: 'Fittex fis-settings…',
  categories: 'Kategoriji',
  results: (n: number) => settingsFound(n),
  noResults: 'L-ebda setting ma jaqbel.',
  resetSection: 'Irrisettja t-taqsima',
  resetSectionOf: (name: string) => `Irrisettja t-taqsima ${name}`,
  close: 'Agħlaq',
  changed: 'mibdul',
  restart: 'Japplika mill-bidu li jmiss.',
  newTabs: 'Japplika għal tabs ġodda.',
  cat: {
    general: 'Ġenerali',
    view: 'Dehra',
    behavior: 'Imġiba',
    shell: 'Shell',
    palette: 'Paletta u indiċi',
    mcp: 'MCP (aġenti tal-IA)',
    keyboard: 'Tastiera',
    tools: 'Għodod',
    customize: 'Buttuni u tipi ta’ fajls',
    data: 'Data',
  },
  items: {
    'general.language': {
      label: 'Lingwa',
      help: 'Il-lingwa tal-interfaċċa tal-utent; id-dati u n-numri jsegwuha.',
      keywords: 'locale lingwa malti deutsch english français español polski русский',
    },
    'general.startFolder': {
      label: 'Fil-bidu',
      help: 'X’juru ż-żewġ pannelli meta tibda l-app.',
      keywords: 'bidu start folder sessjoni session tabs home personali',
    },
    'general.checkForUpdates': {
      label: 'Iċċekkja awtomatikament għal aġġornamenti',
      help: 'Darba kuljum tibgħat talba waħda lil GitHub (mingħajr data personali) u turi avviż meta tiġi ppubblikata verżjoni aktar ġdida.',
      keywords: 'aġġornament aġġornamenti update verżjoni ġdida release github internet netwerk',
    },
    'general.diskAccessHint': {
      label: 'Avviż għal Full Disk Access (macOS)',
      help: 'Juri avviż sakemm macOS għadu jistaqsi separatament għal kull folder protett. L-avviż iwassal għall-buttuna f’System Settings.',
      keywords: 'aċċess sħiħ disk full disk access permess privatezza macos dokumenti ippermetti',
    },
    'view.sizeFormat': {
      label: 'Daqsijiet tal-fajls',
      help: 'Binarju (1 KB = 1024 byte), deċimali (1 kB = 1000 byte) jew bytes eżatti.',
      keywords: 'daqs size bytes kb mb unitajiet',
    },
    'view.dateFormat': {
      label: 'Format tad-data',
      help: 'Bħal fil-lingwa tiegħek, jew sena-xahar-jum bil-ħin (bħal fil-verżjoni l-qadima).',
      keywords: 'data ħin iso format date time',
    },
    'view.density': {
      label: 'Għoli tar-ringieli',
      help: 'Kompatt 24 px, normali 30 px, wiesa’ 34 px (bħal fil-verżjoni l-qadima).',
      keywords: 'densità kompatt wiesa’ ringiela għoli density row height',
    },
    'view.sizeBars': {
      label: 'Strixxi tad-daqs fil-lista',
      help: 'Strixxa ħafifa wara kull daqs, li tikber mil-lemin: l-akbar element muri jimla l-kolonna, l-oħrajn bi proporzjon. Il-folders jipparteċipaw hekk kif ikun magħruf id-daqs tagħhom.',
      keywords: 'daqs strixxa strixxi grafika proporzjon l-akbar kolonna size bar',
    },
    'view.downloadRows': {
      label: 'Uri d-downloads bħala l-fajl li se jsiru',
      help: 'Waqt li “Niżżel minn URLs” qed jikteb fajl, il-lista turi ringiela waħda bl-isem futur tiegħu u l-progress – bil-korsiv, u ma tistax tiġi mmarkata jew użata. Mitfi: il-lista turi l-fajls .part u .ytdl ta’ yt-dlp kif inhuma.',
      keywords: 'niżżel download url yt-dlp part ytdl progress strixxa placeholder',
    },
    'view.folderBrackets': {
      label: 'Folders fil-parentesi',
      help: 'Juri l-folders bħala [Isem] (verżjoni l-qadima).',
      keywords: 'folder parentesi isem brackets',
    },
    'view.hideExtension': {
      label: 'Ismijiet mingħajr estensjoni',
      help: 'L-estensjoni tibqa’ tidher fil-kolonna Est.',
      keywords: 'estensjoni suffiss isem extension',
    },
    'view.showHidden': {
      label: 'Uri l-fajls moħbija',
      help: 'Valur predefinit għal tabs ġodda; ix-shortcut (Ctrl+H / ⌘⇧.) ibiddel it-tab attwali.',
      keywords: 'moħbi moħbija fajls bil-punt hidden dot files',
    },
    'view.menuBar': {
      label: 'Barra tal-menu',
      help: 'Windows u Linux; mingħajrha, il-barra tal-menu tidher biss waqt li tużaha (Alt+M).',
      keywords: 'menu barra bar',
    },
    'view.dialogKeys': {
      label: 'Shortcuts fuq il-buttuni tad-djalogi',
      help: 'Tast: ix-shortcut wara t-tikketta (⌘D, Enter, Esc). Ittra sottolinjata: Alt (⌥ fuq il-Mac) + l-ittra sottolinjata, magħżula mit-tikketta fil-lingwa attwali; Enter u Esc jibqgħu jaħdmu, u l-buttuni li ma jistgħux jitreġġgħu lura jżommu t-tast tagħhom.',
      keywords: 'djalogu buttuna shortcut tast ittra sottolinjata alt dialog key',
    },
    'view.columns': {
      label: 'Kolonni tal-lista tal-fajls',
      help: 'Liema kolonni turi l-lista u f’liema ordni, għaż-żewġ pannelli u għat-tabs kollha. Ukoll: klikk bil-lemin fuq l-intestatura tal-kolonni, menu Dehra → Kolonni. Il-wisgħat jinżammu għal kull tab.',
      keywords: 'kolonni maħluq aċċessat permessi attributi tip ordni aħbi uri columns',
    },
    'view.thumbnailSize': {
      label: 'Dehra tal-minjaturi: daqs tal-madum',
      help: 'Wisa’ ta’ maduma f’pixels (64–320) fid-dehra tal-minjaturi ta’ tab (Dehra → Minjaturi).',
      keywords: 'minjaturi madum daqs immaġnijiet ritratti dehra thumbnails tiles',
    },
    'keyboard.layout': {
      label: 'Tqassim tat-tastiera',
      help: 'It-tikketti tat-tasti fid-djalogu “Shortcuts tat-tastiera”. Awtomatiku: jinstab mit-tasti li tittajpja. Jekk it-tastiera mpinġija għandha tikketti ħżiena, agħżel it-tqassim tiegħek hawn.',
      keywords: 'tastiera tqassim qwerty qwertz tasti tikketti keyboard layout',
    },
    'keyboard.showMap': {
      label: 'Uri t-tastiera fid-djalogu tax-shortcuts',
      help: 'Tastiera mpinġija ’il fuq mil-lista turi x’jagħmel kull tast. Teħtieġ tieqa ta’ mill-inqas 1000 × 700 pixel.',
      keywords: 'tastiera tpinġija mappa tasti shortcuts keyboard map',
    },
    'folderMenu.recentOrder': {
      label: 'Folders riċenti fil-menu tal-folders ▾',
      help: 'Alfabetikament (folders tal-istess post ikunu flimkien) jew l-aktar riċenti l-ewwel.',
      keywords: 'folder menu riċenti storja ordni recent history sort',
    },
    'behavior.deleteToTrash': {
      label: 'Ħassar imexxi fil-landa taż-żibel',
      help: 'Mitfi: Ħassar (F8) iħassar b’mod permanenti – dejjem b’mistoqsija.',
      keywords: 'ħassar landa żibel permanenti delete trash recycle bin',
    },
    'behavior.confirmTrash': {
      label: 'Staqsi qabel ma tmexxi fil-landa taż-żibel',
      help: 'It-tħassir permanenti dejjem jistaqsi.',
      keywords: 'ikkonferma mistoqsija ħassar landa żibel confirm delete trash',
    },
    'behavior.doubleClick': {
      label: 'Klikk doppju fuq fajl',
      help: 'Il-folders dejjem jinfetħu.',
      keywords: 'klikk doppju maws iftaħ ara double click mouse',
    },
    'behavior.spaceCalcSize': {
      label: 'Space jikkalkula d-daqs tal-folders',
      help: 'Meta timmarka folder bi Space jiġi kkalkulat ukoll id-daqs tiegħu.',
      keywords: 'space immarka folder daqs mark size',
    },
    'behavior.propertiesAutoCount': {
      label: 'Għodd awtomatikament fil-Proprjetajiet',
      help: 'Il-proprjetajiet ta’ folder jgħoddu mill-ewwel il-fajls, is-subfolders u d-daqs tiegħu. Mitfi: biss wara “Ikkalkula”.',
      keywords: 'proprjetajiet folder daqs għodd fajls subfolders ikkalkula awtomatiku properties',
    },
    'behavior.rememberFolders': {
      label: 'Ftakar il-kursur u l-marki għal kull folder',
      help: 'Kull tab tiftakar il-kursur, il-marki u l-pożizzjoni tal-iskrolljar tal-aħħar 50 folder tagħha, anke wara li terġa’ tibda (folder-memory.json). Jekk titfi dan, jintesa dak li kien inżamm.',
      keywords: 'ftakar kursur marki għażla folder memorja storja remember restart',
    },
    'behavior.clearMarksOnNavigate': {
      label: 'Neħħi l-marki meta tbiddel il-folder',
      help: 'Meta tidħol f’folder – livell ’il fuq jew ’l isfel, lura/’il quddiem jew mogħdija ġdida – tibda mingħajr marki, anke meta terġa’ lura. Il-kursur u l-pożizzjoni tal-iskrolljar jibqgħu miftakra; meta taqleb it-tab jew terġa’ tibda, il-marki jinżammu.',
      keywords: 'neħħi marki għażla folder naviga fuq isfel lura clear unmark deselect',
    },
    'diskUsage.sizeMode': {
      label: 'Użu tad-disk: daqsijiet',
      help: '“Fuq id-disk” jgħodd il-blokki li jieħu fajl (fajls sparse u tal-cloud jieħdu ftit); id-daqs huwa dak li jirrapporta l-fajl. Japplika għal skennjar ġdid.',
      keywords: 'użu disk spazju allokat loġiku daqs blokki disk usage',
    },
    'diskUsage.crossFilesystems': {
      label: 'Użu tad-disk: skennja drives oħra ta’ taħt',
      help: 'Mitfi: drives immuntati ġewwa l-folder skennjat jintwerew iżda ma jiġux skennjati.',
      keywords: 'użu disk drive volum netwerk sistema tal-fajls mount',
    },
    'diskUsage.chart': {
      label: 'Użu tad-disk: grafika',
      help: 'Iċ-ċrieki juru l-livelli tal-folders, il-madum juri l-aħjar il-fajls kbar li jinsabu fil-fond.',
      keywords: 'użu disk grafika ċrieki madum chart sunburst treemap',
    },
    'watch.pollNetwork': {
      label: 'Issorvelja d-drives tan-netwerk b’polling',
      help: 'Id-drives tan-netwerk ma jibagħtux avviżi ta’ bidla; il-polling jaġġornahom kull ftit sekondi (aktar tagħbija).',
      keywords: 'sorveljanza aġġorna netwerk nfs smb polling watch',
    },
    'shell.enabled': {
      label: 'Barra tax-shell',
      help: 'Il-linja tal-kmand fuq il-buttuni (Shift+F11). Tħaddem biss dak li tittajpja u tikkonferma b’Enter.',
      keywords: 'shell linja kmand terminal console cmd prompt',
    },
    'shell.loginPath': {
      label: 'Programmi mil-login shell',
      help: 'Jaqra l-PATH u l-lingwa mil-login shell tiegħek, biex jinstabu programmi minn Homebrew, nvm, pnpm jew cargo. “B’.zshrc/.bashrc” jaqra wkoll il-fajl tal-bidu interattiv, fejn ħafna għodod iżidu mal-PATH; “Login shell” jaqra biss .zprofile/.bash_profile – f’dak il-każ issettja l-PATH hemmhekk.',
      keywords: 'path homebrew brew ambjent login profil zshrc bashrc zprofile',
    },
    'shell.windowsShell': {
      label: 'Shell fuq Windows',
      help: 'cmd.exe bħal Total Commander, jew PowerShell (pwsh jekk installat).',
      keywords: 'windows cmd powershell pwsh',
    },
    'terminal.enabled': {
      label: 'Terminal',
      help: 'Il-kamp tat-terminal fil-qiegħ tat-tieqa (Mod+J): shells reali bit-tabs. Jasal għand shell biss dak li tittajpja hemm. Importazzjoni tas-settings qatt ma tbiddel din l-għażla.',
      keywords: 'terminal console pty shell zsh bash powershell xterm',
    },
    'terminal.fontSize': {
      label: 'Daqs tal-font tat-terminal',
      help: 'F’pixels.',
      keywords: 'terminal font daqs size',
    },
    'terminal.scrollback': {
      label: 'Linji miżmuma fit-terminal',
      help: 'Kemm iżomm linji ta’ output terminal biex tiskrollja lura u tfittex.',
      keywords: 'terminal scrollback storja linji buffer',
    },
    'download.ytDlpPath': {
      label: 'yt-dlp (Niżżel minn URLs)',
      help: 'Mogħdija sħiħa tal-programm yt-dlp. Vojt: jitfittex fil-PATH tal-login shell tiegħek u fil-postijiet tas-soltu (Homebrew …). L-app qatt ma tniżżel jew taġġorna yt-dlp.',
      keywords: 'niżżel download url yt-dlp youtube vidjow awdjo programm mogħdija',
    },
    'download.ffmpegPath': {
      label: 'ffmpeg (Niżżel minn URLs)',
      help: 'Mogħdija sħiħa ta’ ffmpeg (ffprobe huwa mistenni ħdejh). Vojt: jitfittex. Meħtieġ għal awdjo biss, kontejners mp4/mkv u inkorporazzjoni.',
      keywords: 'niżżel download ffmpeg ffprobe għaqqad awdjo mp3 programm mogħdija',
    },
    'download.jsRuntimePath': {
      label: 'Runtime ta’ JavaScript (Niżżel minn URLs)',
      help: 'Mogħdija sħiħa ta’ deno jew node. Vojt: jitfittex (l-ewwel deno). YouTube jeħtieġ wieħed.',
      keywords: 'niżżel download deno node javascript runtime youtube programm mogħdija',
    },
    'metadata.exiftoolPath': {
      label: 'Programm ExifTool',
      help: 'Mogħdija sħiħa tal-programm exiftool. Vojt: jitfittex fil-PATH tal-login shell tiegħek u fil-postijiet tas-soltu (Homebrew …). Jintuża biss biex tinqara l-metadata; l-app qatt ma taġġornah.',
      keywords: 'metadata exif exiftool ritratt mużika tags programm mogħdija',
    },
    'search.recent': {
      label: 'Tiftixiet riċenti',
      help: 'L-aħħar 10 tiftixiet jinżammu anke wara li terġa’ tibda.',
      keywords: 'fittex tiftix storja riċenti search find history',
    },
    'search.templates': {
      label: 'Templates tat-tiftix tiegħek',
      help: 'Templates issejvjati fid-djalogu tat-tiftix (sa 50); ħassar dawk individwali hemmhekk.',
      keywords: 'fittex tiftix template preset tiegħek search',
    },
    'selectIf.templates': {
      label: 'Templates tiegħek ta’ “Immarka jekk”',
      help: 'Templates issejvjati fid-djalogu “Immarka jekk…” (sa 50); ħassar dawk individwali hemmhekk.',
      keywords: 'immarka jekk imsieħeb template preset tiegħek select if companion',
    },
    'dialogs.recent': {
      label: 'L-aħħar valuri tad-djalogi tal-għodod',
      help: 'Immarka jekk, Iggruppa l-fajls, Naddaf il-folders, Oħloq diversi folders u Oħloq checksums jinfetħu bil-valuri tal-aħħar darba.',
      keywords: 'ftakar aħħar valuri djalogu immarka jekk iggruppa naddaf folders mkdir template',
    },
    'palette.index': {
      label: 'Indiċi tal-ismijiet għall-paletta',
      help: 'Ismijiet, daqsijiet u dati tal-elementi taħt il-folders tat-tiftix, mibni fl-isfond u miżmum aġġornat – fil-memorja biss, qatt fuq id-disk, mingħajr kontenut tal-fajls. Mitfi: il-paletta tfittex direttament fil-folders (aktar bil-mod).',
      keywords: 'paletta indiċi fittex sib fajls everything index quick open',
    },
    'palette.roots': {
      label: 'Folders tat-tiftix',
      help: 'Folder wieħed f’kull linja; vojt = il-folder personali. Folders fuq server u f’arkivji jitfittxu biss meta jkunu elenkati hawn (direttament, mhux indiċjati).',
      keywords: 'paletta indiċi għeruq folders fittex fejn roots',
    },
    'palette.excludes': {
      label: 'Ismijiet maqbuża',
      help: 'Ismijiet jew mudelli separati b’“;” – fajls u folders bħal dawn ma jiġux indiċjati jew imfittxija (eż. node_modules; .git; *.tmp).',
      keywords: 'paletta indiċi eskludi aqbeż injora node_modules git exclude',
    },
    'palette.maxMemoryMb': {
      label: 'Memorja tal-indiċi (MB)',
      help: 'Limitu ta’ fuq tal-indiċi fil-memorja (madwar 50 MB għal kull miljun element). Meta jimtela, il-bqija tiġi mfittxija direttament.',
      keywords: 'paletta indiċi memorja ram limitu daqs megabytes',
    },
    'palette.includeHidden': {
      label: 'Elementi moħbija fil-paletta',
      help: 'Fajls li jibdew b’punt u folders moħbija jiġu indiċjati u jinstabu wkoll.',
      keywords: 'paletta moħbi moħbija punt fajls indiċi hidden',
    },
    'palette.systemSearch': {
      label: 'Uża t-tiftix tas-sistema',
      help: 'Jistaqsi wkoll lil Spotlight (macOS) jew lil plocate/locate (Linux); kull riżultat jiġi ċċekkjat. Mhux disponibbli fuq Windows.',
      keywords: 'paletta spotlight mdfind locate plocate sistema tiftix',
    },
    'palette.maxHits': {
      label: 'Riżultati għal kull tiftixa',
      help: 'L-iktar dan l-għadd ta’ fajls u folders għal kull tiftixa (il-memorja għal kull tiftixa tibqa’ żgħira).',
      keywords: 'paletta riżultati limitu għadd hits',
    },
    'mcp.enabled': {
      label: 'Ħalli aġenti tal-IA jaħdmu ma’ din l-app (MCP)',
      help: 'Mitfi: xejn ma jisma’. Mixgħul: klijent MCP fuq dan il-kompjuter (Claude Desktop, Claude Code) jista’ jara l-pannelli, ifittex fil-folders permessi u jipproponi operazzjonijiet tal-fajls – għal kull klijent ġdid issir mistoqsija, u xejn ma jinbidel mingħajr il-konferma tiegħek f’din it-tieqa.',
      keywords: 'mcp model context protocol ia ai aġent claude assistent interfaċċa socket',
    },
    'mcp.allowContent': {
      label: 'Ippermetti l-kontenut tal-fajls',
      help: 'L-aġenti jistgħu jaqraw fajls tat-test (sa 256 KiB kull wieħed) u jfittxu ġewwa l-fajls. Mitfi: ismijiet, daqsijiet u dati biss. Fajls li s-soltu jkun fihom kredenzjali (.ssh, .env …) qatt ma jinqraw.',
      keywords: 'mcp kontenut aqra test privatezza content',
    },
    'mcp.roots': {
      label: 'Folders li jistgħu jaraw l-aġenti',
      help: 'Folder wieħed f’kull linja; vojt = il-folder personali tiegħek. Kull ma jinsab barra jiġi rrifjutat – anke permezz ta’ link. Il-folders ta’ din l-app (settings, konnessjonijiet) qatt ma jkunu viżibbli.',
      keywords: 'mcp għeruq folders ambitu permess roots',
    },
    'mcp.clients': {
      label: 'Klijenti dejjem permessi',
      help: 'Ismijiet li wieġibthom b’“Ippermetti dejjem”, wieħed f’kull linja. Ħassar linja biex tirtira l-permess: il-klijent jiġi skonnettjat u ssir mistoqsija mill-ġdid.',
      keywords: 'mcp klijenti dejjem ippermetti irtira clients revoke',
    },
    'imageOverview.tileSize': {
      label: 'Ħarsa ġenerali tal-immaġnijiet: daqs tal-madum',
      help: 'Wisa’ ta’ maduma f’pixels (96–640); ukoll bis-slider, Mod+= / Mod+- u Mod+rota tal-maws.',
      keywords: 'ħarsa ġenerali minjaturi madum daqs immaġnijiet ritratti image overview',
    },
    'imageOverview.sort': {
      label: 'Ħarsa ġenerali tal-immaġnijiet: ordni',
      help: 'L-ordni tal-immaġnijiet fil-ħarsa ġenerali (Mod+Shift+I).',
      keywords: 'ħarsa ġenerali immaġnijiet ordni image overview sort',
    },
    'imageOverview.tree': {
      label: 'Ħarsa ġenerali tal-immaġnijiet: siġra tal-folders',
      help: 'Turi l-folder u s-subfolders tiegħu fuq ix-xellug tal-immaġnijiet.',
      keywords: 'ħarsa ġenerali immaġnijiet siġra folders image overview tree',
    },
    'imageOverview.treeWidth': {
      label: 'Ħarsa ġenerali tal-immaġnijiet: wisa’ tas-siġra',
      help: 'F’pixels; ukoll billi tkaxkar it-tarf tagħha.',
      keywords: 'ħarsa ġenerali immaġnijiet siġra wisa’ image overview width',
    },
    'imageOverview.largeMode': {
      label: 'Ħarsa ġenerali tal-immaġnijiet: dehra kbira',
      help: 'Fejn klikk doppju juri immaġni; F taqleb waqt li tkun murija.',
      keywords: 'ħarsa ġenerali immaġnijiet dehra kbira skrin sħiħ tieqa image overview',
    },
  },
  values: {
    auto: 'Awtomatiku',
    system: 'Sistema',
    session: 'Irrestawra t-tabs',
    home: 'Folder personali',
    binary: 'Binarju (KB)',
    decimal: 'Deċimali (kB)',
    bytes: 'Bytes',
    locale: 'Format tal-lingwa',
    iso: 'yyyy-mm-dd hh:mm',
    condensed: 'Kompatt',
    normal: 'Normali',
    spacious: 'Wiesa’',
    open: 'Iftaħ bl-app predefinita',
    download: 'Niżżel',
    view: 'Ara (F3)',
    cmd: 'cmd.exe',
    powershell: 'PowerShell',
    off: 'Mitfi',
    login: 'Login shell (.zprofile)',
    loginInteractive: 'Login shell b’.zshrc/.bashrc',
    allocated: 'Fuq id-disk',
    logical: 'Daqs',
    sunburst: 'Ċrieki',
    treemap: 'Madum',
    alpha: 'Alfabetikament',
    recent: 'L-aktar riċenti l-ewwel',
    window: 'Fit-tieqa',
    screen: 'Skrin sħiħ',
    name: 'Isem',
    date: 'Data',
    size: 'Daqs',
    keycap: 'Tast',
    underline: 'Ittra sottolinjata',
    type: 'Tip',
  } as Readonly<Record<string, string>>,
  on: 'Mixgħul',
  clearRecent: 'Battal',
  shellIntro: 'L-istorja tax-shell tinżamm f’shell-history.json fil-folder tal-app (100 kmand).',
  mcpIntro:
    'MCP iħalli aġent tal-IA jaħdem mal-app miftuħa: jara dak li tara int u jipproponi; int tikkonferma. M’hemm l-ebda għodda għax-shell, biex jinfetħu fajls, għal passwords jew biex issir konnessjoni ma’ servers.',
  mcpSetup:
    'Issettja l-klijent bil-kmand ta’ din l-app u bl-argument --mcp (docs/mcp.md). Jistgħu jikkonnettjaw biss programmi tal-kont tal-utent tiegħek fuq dan il-kompjuter.',
  mcpShowLog: 'Konnessjonijiet u reġistru…',
  paletteIntro:
    'Il-Paletta tal-kmandi (Mod+Shift+P) issib azzjonijiet, folders u fajls. L-indiċi jeżisti biss fil-memorja u jispiċċa meta tingħalaq l-app.',
  indexState: {
    off: 'L-indiċi huwa mitfi.',
    waiting: 'L-indiċi jibda dalwaqt.',
    building: 'L-indiċi qed jinbena…',
    ready: 'L-indiċi huwa lest.',
  } as Readonly<Record<string, string>>,
  indexInfo: (entries: number, mb: number, max: number, ms: number) =>
    `${entriesOf(entries, entries.toLocaleString())}, ${mb} minn ${max} MB, mibni f’${(ms / 1000).toFixed(1)} s`,
  indexFull: 'Intlaħaq il-limitu tal-memorja: mhux kull element jinsab fl-indiċi.',
  indexProblems: (list: readonly string[]) =>
    `Tħallew barra (mhux folder jew mudell li jista’ jintuża): ${list.join(', ')}`,
  indexWakesDisks:
    'Il-bini tal-indiċi jaqra kull folder u jqajjem id-disks li jkunu reqdin. Mingħajru, il-paletta tfittex direttament u ssib inqas.',
  indexNotWatching:
    'Il-bidliet mhumiex sorveljati (wisq folders) – l-indiċi jiġġedded kull siegħa.',
  rebuildIndex: 'Erġa’ ibni',
  clearIndex: 'Neħħi mill-memorja',
  linesPlaceholder: 'Wieħed f’kull linja',
  clearShellHistory: 'Battal l-istorja tax-shell',
  shellHistoryCleared: 'L-istorja tax-shell tbattlet.',
  recentCount: (n: number) => searchesKept(n),
  templateCount: (n: number) => ownTemplates(n),
  dialogCount: (n: number) => dialogsKept(n),
  // keyboard
  keyboardIntro: 'Shortcuts għal kull azzjoni; il-bidliet tiegħek jinżammu f’keymap.json.',
  editShortcuts: 'Editja x-shortcuts…',
  resetShortcuts: 'Irrisettja x-shortcuts kollha',
  overridden: (n: number) => changedActions(n),
  conflicts: (n: number) => (n === 0 ? 'L-ebda kunflitt.' : `${conflictsOf(n)}:`),
  // tools
  toolsIntro:
    'L-għodod esterni huma kkonfigurati f’tools.json (mingħajr shell, listi ta’ argumenti).',
  editTools: 'Konfigurazzjoni tal-għodod…',
  toolCount: (n: number) => tools(n),
  // buttons & file types (design 022)
  customizeIntro:
    'Il-buttuni tal-barra t’isfel (buttons.json) u t-tipi ta’ fajls għall-ikoni u għall-immarkar (filetypes.json).',
  editButtons: 'Konfigurazzjoni tal-buttuni…',
  editFileTypes: 'Tipi ta’ fajls…',
  editColumns: 'Kolonni…',
  buttonSetsChanged: (n: number) =>
    n === 0 ? 'Buttuni: integrati.' : `Buttuni: ${changedSets(n)}.`,
  fileTypesInfo: (n: number, own: boolean) =>
    `Tipi ta’ fajls: ${categoriesOf(n)}${own ? ' (tiegħek)' : ' (integrati)'}.`,
  // data
  dataIntro:
    'Is-settings kollha f’fajl wieħed: settings, shortcuts, skemi tal-kuluri, presets tal-bdil tal-ismijiet, għodod, buttuni, tipi ta’ fajls.',
  exportTo: 'Esporta fil-folder',
  export: 'Esporta',
  exported: (path: string) => `Esportat fi ${path}`,
  importFrom: 'Importa l-fajl',
  import: 'Importa',
  importParts: 'Importa',
  parts: {
    settings: 'Settings',
    keymap: 'Shortcuts',
    themes: 'Skemi tal-kuluri',
    renamePresets: 'Presets tal-bdil tal-ismijiet',
    tools: 'Għodod',
    buttons: 'Buttuni',
    fileTypes: 'Tipi ta’ fajls',
    starter: 'Menu tal-bidu',
    fileActions: 'Azzjonijiet tal-klikk doppju',
    urlDownload: 'Presets tat-tniżżil',
    connections: 'Konnessjonijiet ma’ servers (mingħajr passwords)',
  },
  toolsWarning:
    'L-għodod, l-entrati tal-menu tal-bidu u l-azzjonijiet tal-klikk doppju jħaddmu programmi – importahom biss minn fajl li tafda.',
  imported: (parts: string) => `Importati: ${parts}.`,
  importedNothing: 'Ma ġie importat xejn.',
  skipped: (part: string) => `${part}: nieqes jew mhux validu fil-fajl – maqbuż.`,
  failed: (part: string, path: string) => `${part}: il-kitba ma rnexxietx (${path}).`,
  resetAll: 'Irrisettja s-settings kollha',
  resetAllConfirm:
    'Tirrisettja s-settings kollha għall-valuri predefiniti? Ix-shortcuts, l-iskemi tal-kuluri u l-għodod jibqgħu.',
  resetAllTitle: 'Irrisettja s-settings',
  resetAllButton: 'Irrisettja',
  fileHint: 'Huma ssuġġeriti l-folder tal-pannell attiv u l-fajl taħt il-kursur.',
  // warnings (codes from Rust)
  warnings: {
    language_not_loaded: (name: string | null) =>
      `${name}: il-lingwa ma setgħetx titgħabba – tibqa’ kif inhi. Erġa’ għabbi l-paġna jew erġa’ ibda l-app.`,
    broken: (path: string | null) =>
      path
        ? `Il-fajl tas-settings kellu ħsara; qed jintużaw il-valuri predefiniti. Il-fajl il-qadim inżamm bħala ${path}.`
        : 'Il-fajl tas-settings kellu ħsara; qed jintużaw il-valuri predefiniti u l-bidliet ma jiġux issejvjati f’din is-sessjoni.',
    unreadable: (path: string | null) =>
      `Il-fajl tas-settings ma setax jinqara (${path ?? 'settings.json'}); il-bidliet ma jiġux issejvjati f’din is-sessjoni.`,
    newer_version: () =>
      'Il-fajl tas-settings ġej minn verżjoni aktar ġdida; qed jintuża iżda ma jinkitibx fuqu.',
    invalid_value: (key: string | null) =>
      `Is-setting ${key ?? ''} kellu valur mhux validu – intuża l-valur predefinit.`,
    unknown_dropped: (key: string | null) =>
      `Is-setting mhux magħruf ${key ?? ''} tneħħa (kbir wisq).`,
    not_saved: () => 'Is-settings ma jiġux issejvjati f’din is-sessjoni.',
    other: (code: string) => `Settings: ${code}`,
  },
  saveFailed: (msg: string) => `Is-settings ma setgħux jiġu ssejvjati: ${msg}`,
};
